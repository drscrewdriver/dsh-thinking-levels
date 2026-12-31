# dsh-thinking-levels

**为 [DeepSeek Harness (dsh)](https://github.com/deepseek-ai/deepseek-harness) 提供按轮次的思考档位（`reasoning_effort`）控制：在会话模型选择器中可选 `Auto`（mask）——由插件按工具调用历史自动在 `low` / `high` / `max` 间调度后提交 API；也可手动固定 `off` / `on` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max`，让廉价工具轮次保持廉价，同时绝不让重任务缺少推理。**

> **可选传输依赖。** 自 4.4.x 起，可选的「第三方接管」开关驱动 `dsh-llm-openai-completions` 传输（三种线协议：openai-completions / openai-responses / anthropic），并声明为**可选 peer**——与其他插件依赖的 LLM 传输同层级。不装它时，自定义网关的兼容修复仍走官方 `llm-pi-ai` compat 面。详见 [CHANGELOG](./CHANGELOG.md)。

- [English README](./README.md)
- [中文 README](./README.zh.md)
- [日本語 README](./README.ja.md)
- [한국어 README](./README.ko.md)
- [README en français](./README.fr.md)
- [Deutsche README](./README.de.md)
- [README in italiano](./README.it.md)
- [README на русском](./README.ru.md)
- [README en español](./README.es.md)
- [README em português](./README.pt.md)
- [安装指南](./INSTALL.zh.md)
- [English installation guide](./INSTALL.md)
- [日本語インストールガイド](./INSTALL.ja.md)
- [한국어 설치 안내](./INSTALL.ko.md)
- [Guide d'installation en français](./INSTALL.fr.md)
- [Installationsanleitung auf Deutsch](./INSTALL.de.md)
- [Guida all'installazione in italiano](./INSTALL.it.md)
- [Руководство по установке на русском](./INSTALL.ru.md)
- [Guía de instalación en español](./INSTALL.es.md)
- [Guia de instalação em português](./INSTALL.pt.md)
- [版本更新日志](./CHANGELOG.md)
- [日本語 changelog](./CHANGELOG.ja.md)
- [한국어 changelog](./CHANGELOG.ko.md)
- [Changelog en français](./CHANGELOG.fr.md)
- [Changelog auf Deutsch](./CHANGELOG.de.md)
- [Changelog in italiano](./CHANGELOG.it.md)
- [Список изменений на русском](./CHANGELOG.ru.md)
- [Changelog en español](./CHANGELOG.es.md)
- [Changelog em português](./CHANGELOG.pt.md)

> **语言支持：** 本插件通过 `LocaleRuntime.addLanguage` 在运行时把 `ja`/`ko`/`fr`/`de`/`it`/`ru`/`es`/`pt` 注册为可选语言（能力探测；宿主不支持该 API 时退回 `zh`/`en`，但字典仍全部安装）。无需 fork DSH。

> **版本兼容：** 本版本把 DSH 宿主声明为**一条有界区间** —— `>=0.1.0-rc.8 <0.5.0-0`，并在每处写点写同一个串（`package.json` 的 `engines.dsh`、`dsh.plugin.json`、以及每个 `@deepseek-ai/dsh-*` peer）。上限带 `-0` 是有意为之：在 `includePrerelease` 下裸 `<0.5.0` 仍会放进 `0.5.0-rc.*`，等于悄悄声明支持下一条未验证宿主线。本版适配目标区间覆盖 0.3.0-rc.4 至 0.4.1-alpha.1；4.17.28 起关联服务键统一用点号写法（0.4.x 由 Cordis 归一化为冒号），同包可在 0.3.x 与 0.4.x 预发布宿主安装。自 0.1.7-rc.1 边界起，DSH 移除了命令式设置注册（`settings.register` / `installSettingsSection`）与客户端 `settingsScope` 服务及每插件卡片槽位，运行时调整的配置字段在 schemastery schema 中标 `.volatile()`，设置表单由宿主按 schema 自动生成（无注册调用、无客户端设置卡片），插件按请求读取实时值（由 `loader/volatile-update` 驱动）——4.0.x 面向 0.2.0-rc 区段的同一声明式表面；0.1.7-rc.1 至 <0.2.0 的宿主请使用 3.x 线（3.4.3，npm dist-tag `dsh-0.1.7`），0.1.2–0.1.6 宿主请继续使用插件 3.0.2。

> **版本范围约定：** 每条兼容线都把宿主钉在本线自己的区段内。面向 0.1.x 宿主的线遵循 `>=0.1.x-rc.1 <0.1.(x+1)-0`（3.1.x：`>=0.1.7-rc.1 <0.1.8-0`；3.0.x：`>=0.1.5-alpha.1 <0.1.6-0`；2.0.x：`>=0.1.2-alpha.1 <0.1.3-0`；1.0.0-beta：`>=0.1.0-rc.8 <0.1.2-alpha.1`）；面向 0.2.x 区段的线遵循 `>=0.2.0-rc.1 <0.2.1-0`（4.0.x：`>=0.2.0-rc.1 <0.2.1-0`）。任何线都不声明开放的上限，兼容性解析器因此绝不会把插件线匹配到它并未适配的更新宿主区段。0.4.0–0.6.0 完全没有声明 dsh peer 依赖，属于无兼容性标注版本——不要安装。**自 4.4.x 起，4.x 线改用单一有界区间 `>=0.1.0-rc.8 <0.3.0-0`**（engines 与每个 dsh peer 同串），不再逐 rc 点名；上面的区间公式仅描述历史上的分区段线。

在多步工具链任务中，模型在**每一次工具调用前**都会重新思考——而这个思考过程占据了绝大部分墙钟时间（一个 50 步的 agent 任务可能在工具之间花费数分钟思考）。`dsh-thinking-levels` 接入 dsh 每一步都会重新解析的 `agent/request` waterfall（以 `prepend` 置于最外层，避免被会话模型选择覆盖），向下一次模型请求注入思考档位。

## 档位

| 档位 | 含义 | 位置 |
|---|---|---|
| `off` | 关闭思考（仅手动选择，自动调度永不选用） | 模型选择器 / 默认档位 |
| `on` | 开启思考（仅 toggle 型模型）：只发 `enable_thinking`，不发 think effort | 模型选择器 / 默认档位 |
| `minimal` | 最低档（极轻任务） | 模型选择器 / 默认档位 |
| `low` | 手动低档，对应简单对话任务（廉价轮次保持廉价） | 模型选择器 / 默认档位 |
| `medium` | 中档 | 模型选择器 / 默认档位 |
| `high` | 官方默认档位 | 模型选择器 / 默认档位 |
| `xhigh` | 特高档 | 模型选择器 / 默认档位 |
| `max` | 重任务 | 模型选择器 / 默认档位 |
| `auto` | **mask**：按最近的工具调用历史逐轮调度，提交 API 前解析为具体档位 | 模型选择器（由插件注入元数据）/ 默认档位 |

线缆档位事实（对照官方 DeepSeek 文档与 dsh `llm-deepseek` 适配器核实）：deepseek-v4-flash / v4-pro 上 `low` 1:1 生效，`medium` / `xhigh` 折叠到 `high`。适配器只接受 `off | low | high | max`，其他值抛 `UNSUPPORTED_REASONING_EFFORT`——`auto` 是插件的 mask 层，永不直接发送给 API，注入前必然解析为具体线缆档位。`on` **不是** effort 档位：它只由 toggle 型模型（Qwen3.6 类）广告，且只把 `enable_thinking` 置 true——不发送 `reasoning_effort`；effort 能力模型永不广告 `on`，所以手动选 `on` 会被剥离。

## 自定义传输字段映射

对 `llm-pi-ai` 手工声明的模型，可以把每个档位映射为你网关真正接受的值（借鉴 dsh-thinking-effort）：勾选档位并填写线上值，例如 `high` → `ultra`。映射存为该模型的 `reasoningEfforts` 表——Composer 选中 `High` 时，网关实际收到 `ultra`。`off` 留空表示不发送。

> 该映射的可视化编辑器原先搭载在插件设置卡片上，DSH 0.1.7 迁移已将其移除（对应槽位不复存在）。请改为通过官方「模型」设置面编辑 `reasoningEfforts` 表——host 侧的检测与注入本就实时读取该配置。

- 官方预设：`Off / High / Max`（官方 DeepSeek 风格）
- 通用预设：`Off / Low / Medium / High`

## 思考强度滑块（逐模型行）

模型面板里的逐行思考强度下拉框已改造为**分段滑块**：点击模型行的档位 chip（显示当前生效档位或「提供方默认」），该行下方展开全宽滑动条。分段数随模型广告的档位自适应——toggle 型只有两档、官方 `off/low/high/max`、网关自定义线上值均可；目录带 `auto` mask 时 **auto 恒在最左**，其后依次 off/on 与强度递增档，未知线上值排最末。

选择器头的档位 chip（4.4.0 起）显示的是**用户意图**而非调度器的解析值：意图为 `auto` 时主标签保持 **Auto**，本步实际发出的档位降为次级标注（如 `→ low`）。注意：关闭模型界面接管时，官方选择器的 chip 仍显示本步解析值（宿主投影语义，插件不可代改）。

交互对齐 dsh-reasoning-effort 已批准的视觉基线：滑钮拖动时连续跟手、**松手吸附**提交（每次手势只写一次路由）；普通滑钮全主题纯白；两端刻度处滑钮完整可见；键盘 ←/→/Home/End 逐档移动。原「提供方默认」重置保留为滑块行的 ↺ 按钮。

默认 `sliderThumb: auto` 时按模型家族自动匹配：DeepSeek 行（官方路由，或 id/名称含 deepseek 的网关模型）滑钮为**鲸鱼娘奔跑立绘**（8 帧侧面奔跑 strip，乒乓循环：静止 720ms/单向，拖动中 420ms/单向，`prefers-reduced-motion` 下冻结），GLM 行显示 GLM 的 16 帧精灵条，Kimi 行显示 Kimi 的精灵条，OpenAI / Claude / Gemini / Grok / Qwen / MiniMax 同理；无法识别的模型回落方块滑块。

**每个模型的滑块类型独立（4.17.26）**：展开某一行模型面板的思考强度编辑行后，滑块下方多出一行「滑块」选择器，可给该 `provider/model` 单独指定 `auto`（默认，自动匹配）、`block` 或 10 个 runner 之一，写入独立的 `sliderThumbByModel` 映射；改一个模型不影响其它模型，未单独设置的模型继续走 `sliderThumb`（默认 `auto`）。DeepSeek 家族的行在该选择器旁额外提供**原版 ⇄ 冬装**两态分段按钮（`deepseek` ⇄ `deepseek-winter`，即 8 帧鲸鱼娘与 16 帧冬日鲸鱼娘），点一下即写入该行的覆盖值；GLM / Kimi 等其它家族的行没有这两个按钮。把某行改回「默认（自动匹配）」会删除该行的覆盖项。

## 滑条外观（4.17.2–4.17.18）

滑块外观三条轴相互正交，任意组合都合法（4 主题 × 4 特效 × 12 滑块 = 192 种）；4.17.14–4.17.18 又追加了一层可选调色：三档色带、刻度三态、模型按钮彩环、粒子形状与一键恢复配色默认。默认组合保持 4.17.1 的 DeepSeek 观感：`radiation` + `none` + `auto`，调色字段全空且刻度/彩环/形状均为中性默认。所有字段都存进配置（volatile 热更新），在插件详情页独立的「滑条外观」抽屉里实时预览、点选即生效，无需刷新页面。

```yaml
config:
  sliderTheme: radiation   # radiation | mosaic | neon | harness
  sliderEffect: none       # none | stardust | nova | aurora
  sliderNeonContent: bubbles  # 霓虹胶囊内层内容（单选）：bubbles | stars | dots | none（默认 bubbles）
  sliderThumb: auto        # 全局默认滑块：auto | block | deepseek | deepseek-winter | openai | claude | gemini | grok | kimi | glm | qwen | minimax
  sliderThumbByModel: {}   # 逐模型覆盖：{ "provider/model": <滑块 id> }；缺省/auto 走自动匹配
  sliderColorStart: ''     # ''=跟随主题；否则 #rrggbb
  sliderColorMid: ''       # ''=跟随主题；否则 #rrggbb
  sliderColorMax: ''       # ''=跟随主题；否则 #rrggbb
  sliderTicks: lit         # lit | same | hidden
  sliderModelRing: false   # true 时模型触发按钮带彩环（取当前插值色）
  sliderParticleShape: circle  # circle | diamond | star4 | custom
  sliderParticleSymbol: '✦'    # 形状为 custom 时绘制的单个非空白字形
```

默认 `radiation` + `none` + `auto`、三段颜色为空字符串、`lit`、`false`、`circle`、`'✦'`、霓虹内容 `bubbles`、逐模型覆盖 `{}`；未知枚举、非法 hex 或非布尔彩环开关会被 schema 拒绝，旧快照缺失/未知字段逐字段回落默认。

- **轨道主题**（`sliderTheme`）：`radiation` 辐射（原样迁移，像素级不变）、`mosaic` 粒子墙（点亮格 + 激光点阵）、`neon` 霓虹胶囊（平涂胶囊 + 满档软擦除 + 任一时刻只画一种动态内元素：上升光泽气泡、漂移闪烁四角星或流动白点）、`harness` 深海光链（节点光链 + 满档甩浪）。主题只换轨道绘制，不改 stops 数量/顺序/提交语义。
- **常驻动效**：默认 `radiation` + `none` 的输入区滑条静止时只画单帧，拖动时才动；主题可以自带常驻动效——显式选择 `neon` 后胶囊内被选中的那一种内元素会持续上浮/漂移（气泡、星星或流动白点），选 `none` 时退回静止单帧；设置页的预览舞台始终播放动效用于展示。
- **霓虹内容**（`sliderNeonContent`，单选）：霓虹胶囊内部四选一——`bubbles`（默认）上升的半透明光泽气泡（球体 + 亮边 + 左上高光）、`stars` 漂移闪烁的四角星（形状仍可被 `sliderParticleShape` 换成菱形/四角星/自定义字形）、`dots` 流动白点（仿 `dsh-codex-effort-slider` 的星空横穿：最多 22 颗 3px 白点带柔和光晕，从右向左穿过胶囊的已填充区；只在轨道上段渐显——1/3 及以下无白点，Low 稀疏几颗，High 约一半，Max 22 颗全开；档位越高越亮越大，速度从约 0.55× 到 High 的 1×、Max 的 2×；reduced-motion 冻结在 t=0），或 `none`（干净胶囊，不启动内层环境 rAF）。任何时刻只绘制选中那一种，不再叠加。仅 `sliderTheme: neon` 生效，外观抽屉只在该主题下显示四枚单选 radio。滑条根节点 `data-content-fx` 为单值（`bubbles` / `stars` / `dots` / `none`）。旧配置 `sliderContentFx: [...]` 仍可读：新字段缺省时按 `bubbles > stars > dots` 取第一个选中项（旧默认 `['bubbles','stars']` → `bubbles`），空数组或没有识别项 → `none`，两者都缺失 → `bubbles`；新字段存在时优先。独立的 `sliderEffect`（星尘/星爆/极光）仍作为外层特效叠加。
- **特效**（`sliderEffect`）：`none` 无特效（不渲染特效层、不启动额外 rAF）、`stardust` 常驻星尘、`nova` 星爆（只在「非顶档 → 顶档」触发一次，已在顶档打开不触发）、`aurora` 极光（常驻星尘上叠一次满档星爆）。主题与特效共用一条 rAF；`prefers-reduced-motion: reduce` 下只画静态帧。
- **滑块**（`sliderThumb` 全局默认 + `sliderThumbByModel` 逐模型覆盖）：`sliderThumb` 的 `auto` 自动匹配模型家族（9 个家族 runner：deepseek / openai / claude / gemini / grok / kimi / glm / qwen / minimax，provider 别名同样生效，如 `anthropic`→claude、`z.ai`→glm、`dashscope`→qwen、`minimax-cn`→minimax；未知模型回落方块滑块）、`block` 方块滑块（纯几何方块，也是未知家族的回落）、或显式钉住 10 个 runner 之一。`sliderThumbByModel` 以 `provider/model` 为键（与能力覆盖同一约定）给单个模型行指定 `auto` / `block` / 任一 runner；有效值按「该模型覆盖 → 全局 `sliderThumb` → 家族匹配」解析，所以全局钉死后某行覆盖为 `auto` 仍会回自动匹配。逐模型选择在模型面板该行的思考强度编辑行里用「滑块」下拉完成（`auto` 表示删除该行覆盖）；DeepSeek 家族行另有原版 `deepseek`（8 帧鲸鱼娘）⇄ 冬装 `deepseek-winter`（16 帧冬装）两态按钮。其余 runner 为 16 帧精灵条，每张内联 data URL ≤ 45 KB。外观抽屉里的 12 个滑块选项（自动匹配 / 方块滑块 / 10 个 runner）是**默认滑块**，只影响未单独设置或覆盖为 `auto` 的模型行。
- **三档调色**（`sliderColorStart` / `sliderColorMid` / `sliderColorMax`）：每段可为空（默认，跟随当前主题内置代表色）或小写 `#rrggbb`。任一段自定义后，未设的段借用当前主题的代表色，合成连续三段色带（起始 → 中段 → 最高档，RGB 分段线性插值）；解析出的当前色随拇指所在档位变化（`paletteColorAt(palette, fraction)`），拖动时四个轨道主题（radiation 填充/高光/粒子、mosaic 点亮格、neon 胶囊/气泡/星星、harness 节点光链/波峰）以及 stardust / nova / aurora 特效都会跟着变色；三段全空时保留各主题原有硬编码绘制，默认观感不变。
- **Off 档文字保留宿主原色**：当前档位为 Off 时，该档位文字沿用宿主 `--dsw-alias-label-tertiary` / `--dsw-alias-label-primary`，不套调色；其余档位文字、轨道、滑块与粒子使用解析出的 `--dsh-tl-color-current`。
- **刻度三态**（`sliderTicks`）：`lit`（默认）已过刻度高亮白 + 柔光；`same` 已过刻度与未过刻度同色；`hidden` 不渲染刻度节点。
- **模型按钮彩环**（`sliderModelRing`，默认 `false`）：开启后模型触发按钮带一圈彩环（颜色取当前档位在三段色带里的插值；未自定义时取当前主题代表色），根节点 `data-model-ring="on"`；关闭时按钮保持原样。
- **粒子形状**（`sliderParticleShape`）：`circle`（默认）/ `diamond` / `star4` / `custom`（用 `sliderParticleSymbol` 的首个字形，默认 `✦`）。形状同时作用于特效层（stardust / nova / aurora）与主题粒子（mosaic 点亮格、neon 星星层（气泡与流动白点保持圆形）、radiation 与 harness 光点）。
- **恢复配色默认**：只把 7 个调色字段写回默认（三色清空、`lit`、`false`、`circle`、`'✦'`）；「恢复默认」则把完整 11 字段外观（含 `sliderNeonContent: 'bubbles'`）写回默认，不触碰逐模型覆盖。批量写经过串行化，避免并发丢失字段。
- **预览舞台**：「滑条外观」组顶部是实时预览，固定示例档位 `Off / Low / High / Max`（初始 `High`）；在舞台上拖动只改本地预览值，**不写宿主配置**；「重播」重新挂载滑块以重播入场特效；「恢复默认」把 11 个外观字段写回默认。
- **设置卡**：4 张主题卡 + 4 个特效 chip（无特效 / 星尘 / 星爆 / 极光）+ 仅霓虹主题可见的四枚内容单选（气泡 / 星星 / 流动白点 / 无）+ 默认滑块区（标题「默认滑块」并提示逐模型选择在模型面板的思考强度编辑行；12 个选项：自动匹配 / 方块滑块 / 10 个显式 runner），其后是「配色与刻度」组：三段颜色行（取色器 + `#rrggbb` 文本框 + 「跟随主题」清除）、刻度三态、彩环开关、四种粒子形状 + 单字符输入、恢复配色默认；只读 scope 下全部禁用。`src/client/appearance-card.tsx` 经 `writeTl` / 串行化 `writeTlMany` 走乐观叠加 + 宿主持久化，快照更新后滑条与预览即时回显（无需刷新）。新增文案键 10 语齐备。
- **开发资产**：`python tools/effort-runners.py` 生成 `src/client/effort-slider/runners/*.ts`（每帧 PNG → 内联 data URL），生成脚本与产物同仓。

![滑条外观设置卡：实时预览舞台 + 轨道主题 / 特效 / 滑块选择](assets/slider-appearance.png)

![滑条外观默认组合](assets/slider-appearance-default.png)

![配色与刻度组：自定义三段色带让实时预览随档位变色](assets/slider-appearance-palette.png)

![恢复配色默认把颜色、刻度、彩环与粒子七个字段复位](assets/slider-appearance-palette-reset.png)

runner 立绘素材来自社区二创 [HanaAyane/dsh-reasoning-effort](https://github.com/HanaAyane/dsh-reasoning-effort)（MIT）。`tools/effort-runners.py` 将九个家族条重调色生成内联 16 帧 PNG 模块（每张 ≤ 45 KB）；DeepSeek 条复用 8 帧鲸鱼娘素材。

三段配色、Off 档文字保留宿主原色、刻度三态、模型按钮彩环与粒子形状/自定义字形的功能思路参考了 [Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider)（MIT）；本插件为独立实现，只改自身渲染层。

## 模型界面接管（4.4.0 起）

新增设置项「模型界面接管」（`takeoverUi`，缺省关闭）：关闭时不替换官方模型弹窗——搜索、分组、加载都由宿主原生选择器负责，`auto` 档位照常经服务端广告出现；官方模型的上下文编辑在设置卡内完成。开启时恢复本插件的 ModelPanel 接管（逐行上下文/档位编辑 + 弹窗搜索）。切换即时生效，无需重载。

「显示上下文圆环」（`contextRing`，缺省开启）控制模型选择器右侧的本插件上下文占用圆环：关闭后不再渲染该圆环，只保留宿主内置的上下文指示；仅「模型界面接管」开启时生效。窄栏下根容器现在会换行、触发器可收缩，圆环不再压住 Send 按钮（issue #16）。

接管开启后，模型弹窗**底部固定一行**「智能体团队协作」开关（在滚动模型列表之外）。它与官方 `agent-team` 那一行等效：状态取自会话的 `agentTeam` 投影，拨动调用宿主的 `agentTeams.setEnabled`；团队已经真正用过模型时，关闭会先要一次确认；调用失败把宿主返回的消息内联显示，不会乐观翻转。仅根会话出现该行（子会话整行不渲染）；宿主没有 `agent-team` 行（拿不到 `agentTeam` 投影）时整行隐藏，弹窗与此前完全一致。

同一固定页脚里、团队协作行之下还有**子智能体限制行**：左右两等分数字格，左「最大递归深度」、右「子智能体并行数量上限」，各显示当前生效值。点任一格在下方展开滑条（互斥，再点收起）：深度 0–5、并行 1–16（设置页仍可填更大值）。拖动只改本地草稿，松手或释放范围键才提交一次带修订栅栏的写入；失败走面板 toast 并回滚到权威快照；存量越界值原样显示、展开只钳制滑条不写回。宿主未服务 `subagent` 命名空间时整行隐藏。

立绘为社区鲸鱼娘二创，来源 [HanaAyane/dsh-reasoning-effort](https://github.com/HanaAyane/dsh-reasoning-effort)（`assets/chibi-runner-strip.png`）；用 `python tools/whale-mascot.py` 可重新生成内联素材。

## 模型能力守卫（v0.5.0）

插件**绝不向未声明推理能力的模型发送 `reasoning_effort`**。自定义 openai-completions 路由（如未配置 `reasoningEfforts` 的本地 Qwen3.6）通过 `ctx.llm.resolveModelInfo` 被判定为非推理模型，任何档位（继承的或调度产生的）都会被**剥离**而不是下发——dsh 的逐请求 `UNSUPPORTED_REASONING_EFFORT` 拒绝因此不会触发。不支持的字段绝不打进 API。

版本行为：

| dsh 版本 | `low` 处理 |
|---|---|
| rc.6（老） | 非原生：仅当配置 `models` 覆盖确认该档位时选择器才显示；注入展示（选择器 + 请求校验放行）后原样透传 |
| rc.7+（新） | 原生：插件既不重写也不重复注入；手动选 `low` 原样透传 |

auto 调度对支持的模型仍可选出 `low`——由上面的能力守卫负责让它远离不能接收它的模型。

## 模型选择器 Auto

会话界面模型选择器（模型旁）现在提供 **Auto** 档位（由插件注入模型目录元数据，位于线缆档位之后）：

| 模型选择器选择 | 行为 |
|---|---|
| **Auto** | 插件按工具调用历史 + 升降档开关调度，解析成 `low` / `high` / `max` 后提交 API |
| `off` / `on` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max` | **尊重手动选择**，插件不介入（toggle 型模型上 `on` 保持 `on`，绝不升为 effort；effort 能力模型剥离它） |
| 未选择 | 使用插件的默认档位（见下） |

## 自动调度

中枢为 `high`（官方默认）。`auto` 只在 `low` / `high` / `max` 之间调度；永不选 `off`。

| 最近的工具调用 | 档位 |
|---|---|
| 无（全新提示，纯对话） | `low` |
| ≥75% 简单工具、小载荷、允许降档 | `low` |
| 混合 / 重工具 | `high` |
| 超大载荷、允许升级 | `max` |

调度策略与 [dsh-tool-turbo](https://github.com/drscrewdriver/dsh-tool-turbo) 同源（同一套简单工具白名单 / 载荷阈值 / 75% 比例规则）。

**采样来源（4.4.7+）**：调度器把 `tool/call` 事件折入 Session 投影（`tlAutoSchedule`），因此在 0.1.2-rc.1 起的宿主上都能看到真实工具历史；4.4.7 之前读的 `session.events` 只在 0.1.0-rc.8 上产出过样本。会话内的显式选档由 `model/selection` 事件折入，宿主回灌的档位不会被误判为手动选择。已知限制：宿主 `0.1.0-rc.8` 的投影注册面没有 `stateOf`（旧平面契约），该线继续走旧的数组读法 —— 调度照常，回灌修正不生效。

## 安装

完整流程（profile 确认、升级、迁移、验证、排查）见 [INSTALL.zh.md](./INSTALL.zh.md)。快速开始：

```bash
# 1. 从 npm 把插件装进某个 profile（以 web 为例，任意 profile 均可）
#    （web profile 是 pnpm workspace root，必须带 -w）
dsh plugin --profile web add dsh-thinking-levels -w
#    GitHub 安装备选：
#    dsh plugin --profile web add https://github.com/drscrewdriver/dsh-thinking-levels.git -w
#    本地路径备选（无需网络）：
#    dsh plugin --profile web add /dsh-thinking-levels 的绝对路径/

# 2. 重启 dsh web（运行中的实例不会热加载新的 bundle 层）
dsh web
```

> 注意：dsh 运行环境使用 pnpm 11，新发布的版本会受 `minimumReleaseAge` 冷却期约束；如安装报
> `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION`，在 `~/.dsh/profiles/web/pnpm-workspace.yaml` 的
> `minimumReleaseAgeExclude` 中加入对应版本即可。

手动 `link:` 注册（`dsh plugin add` 的备选方式）：

```bash
#    ~/.dsh/profiles/web/package.json dependencies 增加：
#      "dsh-thinking-levels": "link:<dsh-thinking-levels 的绝对路径>"
#    ~/.dsh/profiles/web/cordis.patch.yml：
#      - insert:
#          - id: thinking-levels
#            name: dsh-thinking-levels
cd ~/.dsh/profiles/web && pnpm install && dsh web
```

## 配置

两个配置面共用同一套 schema：

- **装配层** — profile 组合中插件行的 `config:`（如 `cordis.yml`）：
  ```yaml
  config:
    level: auto            # off | on | minimal | low | medium | high | xhigh | max | auto —— 会话未显式选择时的默认档位
    allowDowngrade: true   # 允许调度器降到 `high` 以下
    allowUpgrade: false    # 禁止调度器升到 `max`
  ```
- **运行时** — 插件的 `.volatile()` 配置字段（`enabled`、`level`、`allowDowngrade`、`allowUpgrade`）：DSH 0.1.7 按声明的 schema 自动生成「插件」设置表单，提交的改动以实时配置引用送达插件（`loader/volatile-update`），对下一次模型请求生效，无需重启。（`models` 仍是配置级字段：请在 profile 组合中编辑。）

按模型的 `models` 覆盖（键为 `provider/model`）用于确认自动检测结果，配置者拥有最终决定权：

```yaml
config:
  level: auto
  models:
    llm-pi-ai/Qwen3.6-35B-A3B:   # 非 effort 思考模型（思考开关 + budget）
      vision: false
      thinking: true
      efforts: false             # 永不发送 reasoning_effort（请求时剥离）
    llm-pi-ai/Qwen3.8-27B:       # effort 模型（rc.6 时代适配器没有 low）
      efforts: [low, high]       # 确认 low → 选择器展示 + 透传
```

> 对 Qwen 思考开关 + budget，请配置 **llm-pi-ai** 路由：
> `compat.thinkingFormat: qwen`（→ 线缆 `enable_thinking` + `thinking_budget`，经
> `thinkingBudgets`），或 `qwen-chat-template`（→ `chat_template_kwargs.enable_thinking`）
> 用于 Qwen3.8-27B 这类 effort 模型。

默认值：`{ enabled: true, level: 'auto', allowDowngrade: true, allowUpgrade: false, models: {} }`。

> 语义说明：模型选择器选择优先于插件默认档位。选 `auto`（mask）→ 插件调度；选线缆档位 → 直接生效；未选择 → 使用插件的 `level` 默认档位。`allowDowngrade` / `allowUpgrade` 只约束 `auto` 调度。

## 第三方传输层接管（三协议）

设置卡的「第三方接管」开关把一条路由加进 `dsh-llm-openai-completions` 传输层的
`providers` 名单。**传输层的名字是历史遗留**——自 4.4.x 线起它已接管三种线缆协议：
`openai-completions`、`openai-responses` 与 `anthropic`。路由被接管后，其模型请求短路
走该传输层（多模态真发 + 模态门禁 + 提示词注入），pi-ai 不再参与。

逐档线上值编辑器（`reasoningEfforts`）自 4.4.4 起**协议中立**：宿主把该表折成 pi-ai 的
`thinkingLevelMap`，三种协议都读（Anthropic thinking budget、Responses reasoning effort、
completions `reasoning_effort` 字符串）。两个 completions 专属 compat 开关（`支持 think
effort` / `思考格式`）**只在 `openai-completions` 路由上渲染**——其他协议下写入会被宿主
整体拒收，故 DOM 中不出现。

> **toggle 折叠陷阱（4.4.5 已修复）。** 思考模型选择器被折成 Off/On 是 `openai-completions`
> 专属行为：当一条路由被接管**且**模型带 `reasoningEfforts` 表**但**没有
> `compat.supportsReasoningEffort: true` 时触发。该折叠的存在理由是 pi-ai 拒收七固定档之外的
> `reasoning_effort` 字符串——一个 completions 线缆层面的问题。Responses/Anthropic 路由的档位
> 走原生映射（thinking budget / reasoning-effort 枚举），且 `supportsReasoningEffort` 根本无法写入，
> 故 4.4.4 及之前把这类路由接管后会误将多档表折成 Off/On。自 4.4.5 起折叠额外要求路由 `api` 为
> `openai-completions`（或缺省），被接管的 Responses/Anthropic 路由端到端保留完整档位集。

## 采样参数（4.14.0 起）

模型行展开后，除了档位与上下文窗口，还有一格「采样参数」：六个输入框
`temperature` / `top_p` / `top_k` / `min_p` / `repetition_penalty` / `presence_penalty`。
它把整行写入 `dsh-llm-openai-completions` 的 `sampling` 表（键为 `provider/model`），
**只对被接管的路由生效**——采样参数是在传输层自己的 dispatch 里注入的。

为什么需要它：宿主主对话路径**从不发** `temperature`，自定义网关于是回落到自己的默认值
（vLLM 是 1.0）。某些量化端点（NVFP4 + 投机解码）在 `temperature > 0` 时输出会坍缩成几个
字符，而界面上原本没有任何地方能改这个值。

三条使用规则：

- **`0` 是合法值**。空输入框 = 不发送；填 `0` = 真的发 `0`（贪心解码）。两者不同。
- **清空最后一格会删掉该模型的条目**，于是它回到 provider 级兜底值（占位符里显示的就是它）。
- 未开启「第三方接管」时这一格是禁用的，并写明原因。

重复惩罚（`repetition_penalty` 1–2、`presence_penalty` 0–2）是传输层退化守卫的
**基线/下限**：`1.0` / `0.0` = 关闭；配置值会在每个请求中发送；守卫只会在基线之上
向上抬、绝不拉低；两键仅在 `openai-completions` 面发送。清空某一格只会删掉那个键，
清空最后一格才会删掉整行。改其他采样参数时两个惩罚键会被保留；下面的预设只替换
`temperature` / `minP`，不会清掉已配置的防复读下限。

两个预设（来自实测，详见传输层 README 的 `sampling` 章节）：

| 预设 | 值 | 用途 |
|---|---|---|
| 贪心 | `temperature: 0` | 唯一被反复验证稳定的档位；牺牲随机性 |
| 保留随机性 | `temperature: 0.7` + `minP: 0.05` | 绕开坏采样路径又保留随机性 |

**反例**：`top_p`（哪怕 0.01）与 `top_k: 20` 在该端点上**救不了**坍缩，不要以为多配几个约束就好了。
`topK` 在 `openai-responses` 协议、`minP` 在 `openai-responses` / `anthropic-messages` 上、
`repetition_penalty` / `presence_penalty` 在两个非 completions 面上会被传输层按协议静默
丢弃——那是能力差异，不是写入失败。

## 官方 compat 面：短路工具退役（0.7.0-beta.1）

自定义网关（vLLM / LM Studio / 自建 OpenAI 兼容代理）**声明思考功能后**，本插件自动把修复写入 **dsh 官方 `llm-pi-ai` compat 面**（dsh ≥ **v0.1.0-rc.8** 引入，commit `884f7b9c41`）——若仅为 developer 角色 400 修复，[dsh-llm-openai-completions](https://github.com/drscrewdriver/dsh-llm-openai-completions) 已不再需要、应保持卸载；只有当你明确要用它的三协议接管（见上节）时才安装：

- 扫描 `llm-pi-ai.providers`，识别「自定义网关 **且** 任一模型（含 `modelOverrides`）声明 `reasoningEfforts` 表」的路由，自动写入：
  - 路由级 `compat.supportsDeveloperRole: false`——系统提示词按 `system` 角色发送，修复 vLLM / SGLang 的 `Unexpected message role` 400；
  - toggle 型思考模型（思考表存在、行级无 `supportsReasoningEffort`）自动补模型级 `compat.thinkingFormat: 'qwen-chat-template'`——pi-ai 发 `chat_template_kwargs.enable_thinking`（裸 vLLM 忽略顶层 `enable_thinking`）；
- 写入走官方设置通道（读 → 纯变换 → 整段 `settings.update('llm-pi-ai', …)`），dsh 的 schema 在**写入处**校验：低于 rc.8 的 dsh 会拒绝并日志告警，绝不静默错配；任何层级的显式值（true/false、已声明格式）永不覆盖；
- 触发时机：插件启动、`llm/adapters-updated`、`llm-pi-ai` 的 settings 变化——无需手动改配置；
- 响应侧的内联 `<think>` 拆分是**网关职责**：裸 vLLM 请加 `--reasoning-parser qwen3`（pi-ai 只解析 `reasoning_content` / `reasoning` / `reasoning_text`）。

# 依赖说明

插件 host 侧**不**值依赖 `@deepseek-ai/dsh-settings`——DSH 0.1.7 起不再有任何设置注册：设置表单由宿主按插件声明的 schemastery schema（`.volatile()` 字段）生成，客户端通过 dsh 运行时提供的 `configForms` 服务协作。无需在 profile 中手动安装官方包。`dependencies` 仅 `@deepseek-ai/schemastery`（随包自动安装）。

## 开发

```bash
npm run lint        # eslint（typescript-eslint flat config）
npm run typecheck   # tsc --noEmit
npm test            # vitest — 65 个测试
```

测试覆盖：档位策略（手动透传含扩展档位、`on` 钳制、auto 调度、档位校验、简单工具边界）、模型能力守卫（`reasoningEffortSupported`、`resolveEffortInjection` 剥离/透传）、会话事件解析（守卫、窗口截断、畸形记录）、配置 schema（默认值同步、越界拒绝、`models` 覆盖）、官方 compat 同步（识别、显式值尊重、身份幂等、写入处 schema 校验）。

## 许可

MIT

## 计价目录与账单（4.3.0+）

账单逐笔在折入时刻按内置目录（src/price-catalog.ts）计价：29 个模型条目 × 地区。DeepSeek V4.1-Flash / V4-Flash / V4-Pro 采用官方峰谷双行（北京工作日 09:00-12:00、14:00-18:00 为峰；套用 2026 国务院节假日/调休修正表，补班周末按工作日计）；智谱 / Kimi / 通义千问 / 豆包 / MiniMax / 文心 为平价人民币档。每条目录含三价目位（每百万 token：非缓存输入 / 缓存命中输入 / 输出）并带复核日期与来源标注；币种随条目原样显示（¥ / $，不做汇率折算）。海外（USD）条目在核实通道到位前刻意留空。

目录外模型走 defaultPricing 设置（cn / global / custom / off，缺省 off）：「off」时账单弹层显示"未计价"，token 计数照常——不再拿单一型号价静默估算。

语义说明：改价/改策略只影响其后新记的账；升级后首次打开旧会话时，其累计账目会按当前目录一次性重折。

## 档位库 / 一键同步 / 按模型压缩（4.8.0–4.13.0）

- **可选语言（4.8.0）**：经 `LocaleRuntime.addLanguage` 让八种界面语言真正可选，能力探测 + 单条降级。
- **主流模型档位库（4.9.0）**：内置 9 族（OpenAI / Claude / Gemini 4 / Gemini 3 / DeepSeek / Grok / Qwen / GLM-Kimi-MiniMax），记录每族可用档位、线网拼写、厂商默认档、能否关闭思考；模型行显示只读族徽标。每条带来源 URL + 取数日期，未核实族只显族名不给建议。
- **一键同步（4.10.0）**：设置卡「模型档位」分区逐模型预览（族/现状/将写入/跳过原因），经既有 `llm-pi-ai` 面写回 `reasoningEfforts`。默认只填未声明者，覆盖需显式勾选，官方 `llm-deepseek` 路由不写。
- **Auto 失败信号 + 向下夹（4.11.0）**：同参工具连续失败或本轮 error 时 auto 不低于 `high`（可升 `max`）；不支持的调度档位向下夹到不高于目标的最高支持档。
- **子 agent 档位（4.12.0）**：委派子 agent 可持独立档位，按 `agent.options.subagentDepth` 能力探测；`inherit`（默认）在无该字段的宿主上保持 4.12 前行为。
- **按模型压缩阈值（4.13.0）**：宿主 `dsh-compaction-basic` 暴露 `modelPolicies` 时，设置卡提供逐模型触发/保留比例。只写被编辑的模型，不动 `auto` 总开关与全局比值，绝不调 `compactRegion()`。
