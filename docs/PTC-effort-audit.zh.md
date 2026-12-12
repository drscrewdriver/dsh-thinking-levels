# PTC 模式下 `auto` 恒为 high：根因、负载识别与策略调整

> 状态：分析稿（未改 `src/`）。配套脚本 `tools/ptc-effort-audit.mjs` 已可直接跑真实日志。
> 数据面：本机 `~/.dsh/sessions` 全部 408 份会话日志，其中 75 份带 PTC 活动，8,809 个 PTC 步。

## 1. 根因（已用代码与日志双向证实）

PTC 模式下模型只看得到 `run_code` 一个工具，内层工具调用由执行器代发。插件读工具的路径有三处断点：

| 断点 | 位置 | 事实 |
|---|---|---|
| 采样器只认 `tool/call` | `src/session-events.ts` `isToolCallEvent` | PTC 内层调用写的是 `tool/ptc-dispatch` / `tool/ptc-dispatch-start`（自 dsh 0.2.2-alpha.2 起），**完全不在采样范围内** |
| `run_code` 不在廉价工具表 | `src/thinking-level.ts` `SIMPLE_TOOL_RE` | `run_code` 不匹配任何 token（`code` 只命中 `code_*`/`code`），`simpleRatio` 恒为 0 |
| `run_code` 参数即程序源码 | `argsSize` = `arguments` 字符串长度 | p50 750 B、p90 2,537 B，常年 ≥ `HEAVY_ARGS`(800) |

于是 `scheduleEffort()` 永远走到 `return 'high'`（`allowUpgrade` 打开时大程序还可能被抬到 `max`）。

日志层复核（75 份 PTC 会话）：

- 实际发出的 level：`high` 7,966 / `xhigh` 739 / `low` 99 / 无 5 → **99% 的 PTC 步 ≥ high**；只有 3/75 份会话内部出现过 level 切换。
- 插件自己的 `scheduler-write` 标记在这批会话里出现 968 次，**全部是 high，一次 low 都没有** —— 不是"用户手动选了 high"，是 `auto` 只会解出 high。
- 同期 88% 的 PTC 步（7,717 步）内层调用**全部是廉价确定性工具且无报错**。

## 2. 可用的负载信号（不被调度器使用的那些）

| 信号 | 事件 | 覆盖 | 用途 |
|---|---|---|---|
| 内层调用名/参数/isError | `tool/ptc-dispatch` | 100% PTC 步 | 工作量与失败面 |
| 程序源码体积、循环/分支/await 数 | `tool/call`（`run_code` 的 arguments） | 100% | 规划负载（写程序的难度） |
| 内层结果体积 | `tool/ptc-dispatch`.content | 100% | 阅读负载 |
| 思考 token | `assistant/message`.usage.reasoningTokens | 21% | 直接成本（仅部分路由上报） |
| 思考文本长度 | `assistant/message`.content 的 `reasoning` 块 | 74% | 跨路由可用的成本代理 |
| 实际发出的 level | `request/header`.config.reasoningEffort | 100% | 对照基线 |

**做得到 / 做不到**：

- 做得到：以"一次模型请求 = 一个 `run_code` 程序"为粒度，给每步打**负载签名**（动作数、工具种类、参数/结果体量、程序控制流、失败数、上下文 token），并与"实际发出的 level + 真实思考量"对齐比较。
- 做不到：per-tool-call 的思考归因。思考发生在写程序那次请求上，不在内层调用上；内层 27 次调用也只是同一个思考预算的产物。任何"这个工具调用思考了多少"的说法都只能是程序级分摊。

## 3. 过度供 effort 的识别方法（含一个反直觉的实测结论）

思路是**同签名配对**：把 (provider, model, 负载签名) 相同的步放在一起，比较不同 level 下的思考量。

实测（原生模式，单动作、廉价、无报错，完全同签名，单位=思考文本字符，p50）：

| 路由 | low | high/xhigh | 变化 |
|---|---|---|---|
| deepseek-own | 633 | 639 | +1% |
| trae | 1.2k | 1.2k | 0% |
| qoder | 562 | 450 | −20% |
| opencode-go | 591 | 734 | +24% |
| next-38 | 369 | 455 | +23% |
| workbuddy-global | 259 | 374 | +44% |

结论：**"恒 high 是否真的浪费"取决于路由是否真按 `reasoning_effort` 调节思考预算**。

- 对 `deepseek-own` / `trae` / `qoder` 这类路由，high 与 low 在同等工作量下的思考量几乎相同 → 过供的是**延迟与失败面**（不是 token）；此时降 level 的收益主要是 TTFB/墙钟。
- 对 `opencode-go` / `workbuddy-global` / `next-38`，high 在琐碎步上就把思考量抬高 20~44% → 这是**真实的 token 级过供**。

因此过供判定必须分两层，不能在插件里拍一个全局阈值：

1. **路由标定层**（离线，按 provider/model）：用同签名配对算出 `Δ(low→high)` 的思考量倍数。倍数≈1 → 该路由的 level 只是上限而非预算；倍数>1 → 高 level 会主动膨胀。
2. **步级判定层**（在线或无侵入离线）：`信号 = 廉价签名 + 无失败 + 思考量处于同签名 low 组 p25 以下` → 该步的 high 上限根本没被用到（cap 未 binding），属于"可降未降"；反之思考量显著高于 low 组 p75 才说明 high 在起作用的候选。

注意：`reasoningTokens` 只有 21% 的步有，别把它当唯一账本；`reasoning` 文本长度覆盖 74%，且与 token 的比值中位数约 4 字符/token（本机数据 1,833 个双料样本），可做换算。

## 4. 策略调整（三档，按风险递增）

### P1 最小改动：让采样器看见 PTC（容器透明）

- `toolSampleOf` 增补 `tool/ptc-dispatch`（**settle 事件**才有 `isError`，start 事件只用于计时）。
- `run_code` 视为**容器**，不进 `samples`；其内层 settle 记录各进一条 sample；程序一个内层调用都没发（编译失败/超时）时，把 `run_code` 自身作为一条重样本压入，保证失败步不会掉到 low。
- `failureSignalOf` 同源增补 `tool/ptc-dispatch`（`isError` / `error`），让"同参数重复失败"在 PTC 里也生效。

效果（影子仿真，8,809 步）：当前调度 100% high；P1 会给出 **93% low**。太激进 —— PTC 的程序规划负载被完全忽略了（32% 的程序含循环、62% 含分支，源码 p90 2.5 kB）。

### P2 推荐：容器透明 + 程序形态护栏

在 P1 之上加三条（都在 `scheduleEffort` 的输入侧，不改既有阈值语义）：

1. **回合内首个请求恒 high**（与现有"会话首个请求=hub"同理：第一个程序决定整轮计划）。
2. **程序形态护栏**：上一步的 `run_code` 源码 > 600 B，或含循环/分支/`await` 数超过阈值 → 视为规划负载，保持 high。
3. **升级即时**：上一步任意内层调用失败、或出现同参数重复失败 → 直接回 high（重复≥2 且 `allowUpgrade` 时到 max），与 N4 语义一致。

效果：high 69% / low 31%，落到 low 的 2,772 步思考量 p50 329（全量 536），收益集中在真正的琐碎步。

### P3 可观测与自校准（让"过供"可被持续测量）

- 投影 `tlAutoSchedule` 增记每步 `{level, 负载签名, thinkingChars/reasoningTokens, durationMs}`，UI 的 effort tab 才能回答"auto 在 PTC 里做了什么"（现在只有 run 级别的 level 轨迹）。
- 出 `tools/ptc-effort-audit.mjs`（本次已交付）：按路由输出同签名对照、过供候选、以及 P1/P2 的影子仿真结果。
- 可选 A/B：对同签名步在会话内交替 level（显式 opt-in），拿真实反事实；不做反事实就只能做同签名配对，结论强度差一档。

## 5. 落地位置（若要改 src）

| 文件 | 改动 |
|---|---|
| `src/session-events.ts` | `isToolCallEvent` → 另加 `isPtcDispatchEvent`；`toolSampleOf` 返回 `{name,argsSize}`；`failureSignalOf` 增补 ptc dispatch 的 `isError`；新增 `CONTAINER_TOOLS = new Set(['run_code'])` |
| `src/auto-schedule-projection.ts` | `applyAutoSchedule` 的 `type === 'tool/call'` 分支拆出容器逻辑；新增 `tool/ptc-dispatch` 分支；若新增状态字段则 `stateVersion` 6→7 |
| `src/thinking-level.ts` | `simpleRatio` 分母排除容器样本；`scheduleEffort` 增加程序形态与"回合首请求"守卫（入参扩展 `programShape` / `firstRequestOfTurn`） |
| `src/index.ts` / `src/strict-step-schedule.ts` | 不改：两条调度线（≤0.2.1 的 `agent/request` 与 0.2.2+ 的 `agent/pre-step`）共用同一份 `samples` 与 `decideEffort` |

兼容性：`tool/ptc-dispatch` 自 dsh 0.2.2-alpha.2 才存在；旧宿主不会产生该事件 → 改动天然惰性，无需版本判断。老缓存投影 `stateVersion` 升级后按既有规则重放。

## 6. 已知风险

- **窗口语义**：`TOOL_SAMPLE_WINDOW = 8`，单程序内层调用最多 27 次；窗口会吃掉早期调用。建议按"程序 = 聚合样本"处理：任一内层非廉价/重参数/失败 → 整个程序记为一条重样本，否则记一条轻样本（等价于最坏情况聚合），避免长程序被廉价尾巴冲淡。
- **`low` 在 PTC 的语义未验证**：写程序比选单个工具更容易因 low 而返工。P2 的"回合首请求 high"是保守护栏，但仍应在打开 `allowDowngrade` 的会话上看一轮错误率/返工率再放宽。
- **思考文本长度不是 token**：路由间长度分布不同，跨路由比较无效；只能同路由配对。
