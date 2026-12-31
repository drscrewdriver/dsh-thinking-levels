# Changelog

## 4.17.28 (2026-12-31)

**跨版本适配修复：DSH 0.3.0-rc.4 ↔ 0.4.1-alpha.1（单构建）**

- fix(remote): 恢复点号关联服务键 `remote.session` / `remote.agentTeams`（4.17.27 的冒号写法在 0.3.0-rc.4 上永不触发延迟注入，`ModelPanel` 从未注册、模型界面接管开关失效）；0.4.x 的 Cordis 会把点号归一化为冒号（对照 `@deepseek-ai/cordis@4.3.1-alpha.1` 的 `normalizeServiceName`），同一份代码两端可用。
- fix(remote): seat 延迟注入补 `remote.subagents`，与 ui-model-selection 的 `directoryFor()` 可续跑子代理模型切换路径对齐。
- fix(compaction): `globalRatios` 不再把未暴露的宿主阈值硬编码为 0.9；新建 `modelPolicies` 项只写用户显式填写的字段，缺省继承宿主全局阈值（0.3.x 为 0.8 / 0.4.x 为 0.9），未知组合交由宿主校验。
- chore(compat): 7 个 `@deepseek-ai/dsh-*` peer 枚举补齐 0.3.0-rc.3/4/5、0.4.0-rc.2、0.4.1-alpha.1，并补兼容矩阵单测；pnpm-lock 同步。
- docs: README 兼容区间改为 `>=0.1.0-rc.8 <0.5.0-0`。
- 静态验证：typecheck 0、lint 0、vitest 45 files 735 tests 全过、bdd:check 63/63、test:shadow 63、build 0。

## 4.17.27 (2026-12-27)

**正式版**：与 `4.17.27-rc.1` 同构建转正（代码一致，经 rc 通道验证）。

**DSH 0.4.0 适配（rc 预发布，不动 `latest`/next）**

- `src/client/index.ts`：延迟注入依赖键 `remote.session` → `remote:session`、`remote.agentTeams` → `remote:agentTeams`（含注释）；`scope['remote']` 容器读取方式不变。
- `src/client/compaction-policy.ts`：`globalRatios` 缺省回退 0.8 → 0.9，对齐 rc.1 `compaction-basic` 宿主默认（活值优先）；`tests/compaction-policy.spec.ts` 增 `globalRatios` 两例，`tests/settings-seat.spec.ts` 增 canonical 键断言并更新桩。
- `engines.dsh` 与 `@deepseek-ai/dsh-*` peer 同步到 `<0.5.0-0` 并追加 0.4.0 枚举；BDD 影子镜像重生成。
- 验证：`npm test` 723/723（44 files）；rc 通道发布。

## 4.17.26 (2026-12-21)

**每个模型的滑块类型独立 + 霓虹胶囊内容物单选**

- feat(effort-slider): 逐模型滑块覆盖 `sliderThumbByModel`（`{ "provider/model": thumbId }`）——`resolveThumb(mode, model, overrides)` 按「该行覆盖 → 全局 `sliderThumb` → 家族自动匹配」解析；未覆盖的模型默认仍按家族自动匹配（DeepSeek→`deepseek`、GLM→`glm`、Kimi→`kimi` …，未知→`block`），全局钉死后单模型 `auto` 仍回自动匹配；新增 `thumbOverrideKey`、`normalizeThumbOverrides`、`isDeepseekModel`、`DEEPSEEK_THUMB_STATES`。
- feat(model-panel): 每行思考强度编辑行的滑块下方新增逐模型「滑块」选择器（`src/client/model-thumb-picker.tsx`：`auto`/`block`/10 个 runner，写入整张 `sliderThumbByModel` 映射，`auto` 删除该行 key；乐观生效，宿主拒绝时回滚并用现有 toast 报 `saveFailed`）；DeepSeek 家族行额外显示**原版 ⇄ 冬装**两态按钮（`deepseek` ⇄ `deepseek-winter`），GLM/Kimi 等其它行不显示；只读/不可写时全部禁用。
- feat(config): `Config` 新增 volatile `sliderThumbByModel`（`z.dict(thumb)`，默认 `{}`）、`sliderNeonContent`（枚举 `bubbles|stars|dots|none`，无 schema default）；`LegacyConfig` 同名无 volatile；`DEFAULT_CONFIG`/`LiveConfig`/`resolveLiveConfig` 同步；旧 `sliderContentFx` 数组保留为过期迁移字段（schema 默认仍是 `['bubbles','stars']` 以把缺省旧配置迁到 `bubbles`）。
- feat(effort-slider): 霓虹胶囊内容物改为单选 `sliderNeonContent`（`bubbles` 默认 / `stars` / `dots` / `none`）；`drawNeon` 每次只调用一个 painter，`none` 清空后不画且霓虹空闲退回 `data-motion=static`；`data-content-fx` 为单值；旧数组传给 `drawNeon`/`normalizeAppearance` 按 `bubbles > stars > dots` 迁移（`[]`/无识别项→`none`），新字段优先；`sliderEffect` 外层特效与 `sliderParticleShape` 语义不变。
- feat(appearance-card): 霓虹内容区改为 4 枚 `role=radio`（气泡/星星/流动白点/无），点击写 `sliderNeonContent`；「恢复默认」写回 `bubbles`；全局滑块区更名「默认滑块」并加提示（未单独设置的模型用此默认值，逐模型在模型面板设置）；10 语同步新增 `appearance.contentFx.none`、`appearance.thumbs.hint`、`model.thumb.label`、`model.thumb.auto` 并改写 `appearance.contentFx.hint`/`appearance.thumbs`。
- docs: `README.md` / `README.zh.md` 更新逐模型滑块、DeepSeek 两态、霓虹单选与旧配置迁移说明。
- 测试：`tests/slider-appearance.spec.ts`（单选归一化/迁移/覆盖 map）、`tests/config.spec.ts`（两代 schema/默认/volatile/非法值）、`tests/effort-slider-appearance.spec.tsx`（逐模型覆盖解析、只画一种内容、旧数组迁移、`data-content-fx` 单值）、`tests/appearance-card.spec.tsx`（4 单选/写值/只读/重置/旧快照）、`tests/model-thumb-picker.spec.tsx`（选项顺序/回调/两态/禁用）、`tests/model-panel.spec.tsx`（逐模型选择写整张 map、两态、全局钉死+auto、只读、失败回滚）。
- 验证：typecheck 0、lint 0、vitest 44 文件 720 例全过、bdd:check 63/63、test:shadow 63、build 0（`lib/client.js` 1,104,190 B）、check:version ok 4.17.26。
- 按 `next` 通道发布：`next`=4.17.26，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.25 (2026-12-20)

**霓虹胶囊内容特效新增「流动白点」层（对齐 dsh-codex-effort-slider 的 High / Max 星尘横穿）**

- feat(effort-slider): `themes/neon.tsx` 新增 `drawNeonDots`（`NEON_FLOW_DOT_COUNT=22`、`neonFlowEnergy`、`neonFlowSpeed`、`neonFlowDotCount`）：3px 白色圆点带柔光光晕，自右向左横穿胶囊的已填充区；能量按参考实现的位置斜率从 1/3 开始渐入（1/3 及以下为 0），Low 稀疏、High 约一半（14/22）、Max 22 颗全开；亮度/尺寸随档位上升，速度按 `min(2, max(0.55, 3×position−1))` 从 High 的 1× 提到 Max 的 2×，i%3 的点带微闪；位置为时间的纯函数，拖动不重排；reduced-motion 冻结为 t=0 静态帧。
- feat(appearance): `SLIDER_CONTENT_FX` 扩为 `['bubbles','stars','dots']`；`dots` 默认可选不选中（默认仍是 4.17.23 的 `['bubbles','stars']`），可与气泡/星星任意叠加，空数组得到干净胶囊；`drawNeon` 依次绘制 dots（底层）→ bubbles → stars；仅 `sliderTheme: neon` 时生效，`data-content-fx` 反映活动层。`sliderParticleShape` 只换星星/特效形状，气泡与流动白点保持圆形；host 配置 schema 自动接受新枚举值。
- feat(card): 霓虹内容区由两枚变三枚可叠加 checkbox（气泡 / 星星 / 流动白点），10 语新增 `appearance.contentFx.dots` 文案（中文「流动白点」/英文 Flowing dots 等）；`readonly` 禁用；恢复默认仍写回 `['bubbles','stars']`。
- docs: `README.md` / `README.zh.md` 增补流动白点层的能量区间、数量、速度、与 `sliderParticleShape` 的边界说明；BDD 镜像重新生成（neon/locales/slider-appearance 3 份更新，62 总镜像）。
- 测试：`tests/effort-slider-appearance.spec.tsx` 新增 drawNeonDots 用例（能量 0/0.25/0.625/1、数量 0/6/14/22、速度 0.55/1.25/2、仅已填充区可见、Max 更亮、time 右→左移动、reduced-motion 冻结、组合叠加 data-content-fx=bubbles stars dots）；`tests/slider-appearance.spec.ts`、`tests/config.spec.ts`、`tests/appearance-card.spec.tsx` 覆盖新枚举/归类/三枚 checkbox 写值/只读。
- 验证：typecheck 0、lint 0、vitest 43 文件 697 例全过、bdd:check 62/62、test:shadow 62、build 0（`lib/client.js` 1,093,332 B）、check:version ok 4.17.25。
- 按 `next` 通道发布：`next`=4.17.25，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.24 (2026-12-20)

**霓虹胶囊内容特效可选叠加（气泡 / 星星）**

- feat(effort-slider): 霓虹胶囊内部两层改为可独立选择、可叠加的内容特效 `sliderContentFx`（`bubbles` 气泡 / `stars` 星星，默认 `['bubbles','stars']` 与 4.17.23 观感一致）；`drawNeon` 只绘制被选中的层，空数组得到干净胶囊；`EffortSlider` 根节点新增 `data-content-fx`（`bubbles stars`/`stars`/`bubbles`/`none`），全部取消时霓虹内层不再启动环境 rAF（`data-motion=static`）；`sliderEffect` 外层特效轴保持不变、可与内层叠加；气泡保持圆形、星星仍受 `sliderParticleShape` 影响；reduced-motion 继续冻结单帧；`sliderContentFx` 进入快照归一化与旧配置默认回落。
- feat(config): `sliderContentFx` 加入 host 配置 6 处联动（`Config` volatile 数组、`LegacyConfig` 普通数组、`DEFAULT_CONFIG`、`LiveConfig`、`resolveLiveConfig`）；非法元素被 schema 拒绝。
- feat(card): 外观抽屉仅在霓虹主题下显示两枚多选 checkbox（气泡 / 星星），可只选一层、两层叠加或全部关闭；`readonly` 禁用；「恢复默认」写回 11 字段（新增 `sliderContentFx`）；10 语新增 `appearance.contentFx.title/hint/bubbles/stars`。
- 测试：`tests/slider-appearance.spec.ts`、`tests/config.spec.ts`、`tests/appearance-card.spec.tsx`、`tests/effort-slider-appearance.spec.tsx` 覆盖归一化、默认回落、schema、界面勾选写值、只读、reset 11 字段、`drawNeon` 分层过滤、`data-content-fx`、空数组静默；全套 vitest 43 文件 696 例全过，bdd:check 62/62，test:shadow 62。
- 验证：typecheck 0、lint 0、vitest 43 文件 696 例、bdd:check 62/62、test:shadow 62、build 0（`lib/client.js` 1,089,057 B）、check:version ok（4.17.24）。
- 按 `next` 通道发布：`next`=4.17.24，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.23 (2026-12-20)

**霓虹胶囊内元素拆分为气泡层 + 星星层（独立绘制、各自动态）**

- feat(effort-slider): `themes/neon.tsx` 将霓虹胶囊内部拆成两个独立绘制层：`drawNeonBubbles` 只画上升光泽气泡（半透明体 + 亮边描边 + 高光点，慢速上浮并左右摇摆）；`drawNeonStars` 只画闪烁四角星（慢速漂移 + 呼吸脉冲）；`drawNeon` 清屏后依次组合两层。移除原先杂乱的像素星尘层，`circle` 在星星层映射为经典四角星，`diamond`/`custom` 可分别切换菱形与自定义字形，气泡始终保持圆形；档位越高两层元素越多越亮，顶档追加元素；`reducedMotion` 冻结在 t=0，`neon` 主题保留 `ambient: true`，选霓虹胶囊后输入区静止时也会持续动态播放气泡与星星。
- docs: `README.md` / `README.zh.md` 更新霓虹胶囊两层说明与粒子形状作用范围；BDD 镜像 `neon.feature` 重新生成（62 镜像）。
- 测试：`tests/effort-slider-appearance.spec.tsx` 拆层断言（气泡层无多边形/星星层无圆弧、组合层无像素方块、数量随档位与顶档增长、动态帧与 reduced-motion 冻结）；`tests/effort-slider-look.spec.tsx` 更新为气泡恒圆 + 星星层 circle→四角星、diamond、star4、custom 字形。
- 验证：typecheck 0、lint 0、vitest 43 文件 690 例全过、bdd:check 62/62、test:shadow 62、build 0（`lib/client.js` 1.08 MB）、check:version ok（4.17.23）。
- 按 `next` 通道发布：`next`=4.17.23，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.22 (2026-12-20)

**思考档位设置面板修复：独立外观抽屉去重 · 默认收起**

- fix(card): `SliderAppearanceCard` 新增 `embedded` 模式；作为独立「滑条外观」抽屉渲染时省略内部重复的标题、说明、上边距与分隔线，只保留抽屉头一份标题说明；抽屉默认收起，点击标题展开，设置页主卡保持紧凑。
- 测试：`tests/appearance-card.spec.tsx` 更新为默认收起、点击展开/收起、`embedded` 内边距为 0 与 `FamilySettingsSection` 同级抽屉断言；全套门禁 typecheck 0、lint 0、vitest 43 文件 690 例全过、bdd:check 62/62、test:shadow 62、build 0。
- 按 `next` 通道发布：`next`=4.17.22，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.21 (2026-12-20)

**滑条外观：霓虹胶囊动态气泡 · 漂移四角星**

- feat(effort-slider): `neon` 主题新增常驻上升气泡与漂移四角星，档位越高越活跃；气泡与星点经 `ambient` 动画门控，在设置页预览舞台与拖动时播放，输入区静止时仍只画单帧，`prefers-reduced-motion` 冻结。
- 测试：`tests/effort-slider-appearance.spec.tsx` 与 `tests/effort-slider-look.spec.tsx` 补齐气泡/星点绘制、粒子形状与 reduced-motion 断言；全套 vitest 43 文件 690 例全过。
- 按 `next` 通道发布：`next`=4.17.21，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动。

## 4.17.20 (2026-12-20)

**输入区 effort 档位切换乐观更新**

- fix(model-panel): `chooseEffort` 改为乐观更新：选中档位立即驱动滑块与 chip 更新并保持控件可用，不再等待 `directory.select` 返回；写入失败按序号回滚并弹出失败提示，切会话重置本地意图。
- 测试：`tests/model-panel.spec.tsx` 新增选中即变、无白屏等待、失败回滚断言；全套 vitest 43 文件 690 例全过。
- 按 `next` 通道发布：`next`=4.17.20，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动。

## 4.17.19 (2026-12-20)

**滑条外观修复：输入区不自动轮播 · effort 编辑器加宽与标签错层 · 外观独立抽屉**

- fix(effort-slider): 输入区 EffortSlider 静止态不再自转。rAF 仅在 `ambient` 预览舞台或拖动中运行（nova 触发后只续播到 burst 结束），静止时绘制单帧并带 `data-motion="static"`；runner 雪碧图、满档呼吸等 CSS 动画改由 `.dsh-tl-zone[data-motion="live"]` 作用域门控，`prefers-reduced-motion` 仍完全冻结。
- fix(model-panel): 模型弹层宽度 320px → 360px；effort 编辑器改为两行（标题 + ↺ 复位在上、滑条占满整行在下），轨道明显加长；刻度标签上下错层（偶数位在下行、奇数位在上行，`ZONE_H` 74→88、`TRACK_B` 16→30、`labelBottom()`）。
- feat(card): 「滑条外观」从主设置卡拆为独立抽屉 `SliderAppearanceDrawer`（`data-appearance-drawer`，`aria-expanded` 折叠/展开），自订阅 `tlScope`、自带乐观叠加与串行恢复写入；`FamilySettingsSection` 将主卡与外观抽屉作为同级卡片渲染；`setWithRetry` 抽到 `settings-write.ts` 共用；主卡不再包含外观控件。
- 测试：新增 `tests/settings-write.spec.ts`（首写成功不重试；锁冲突最多重试一次，抛错/连续拒绝返回 ok=false）；`tests/appearance-card.spec.tsx` 改接独立抽屉并新增折叠展开、主卡不再内嵌、FamilySettingsSection 同级渲染断言；`tests/effort-slider-effects.spec.tsx` 断言静止零 rAF、ambient 一次、显式特效静止也不调度、`data-motion`、`data-label-stop` 错层 bottom 与 88px 高度。
- 验证：typecheck 0、lint 0、vitest 43 文件 689 例全过（0 skip / 0 fail）、bdd:check 62/62、test:shadow 62、build 0（`lib/client.js` 1,079,591 B）、check:version ok（4.17.19）。
- 按 `next` 通道发布：`next`=4.17.19，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.17 (2026-12-19)

**滑条外观三维组合 · RS-16 设置卡「配色与刻度」+ 恢复配色默认 + 10 语 · 正式版（`next` 通道）**

- 汇总 rc：`src/client/appearance-card.tsx` 在主题/特效/滑块选择器之后新增「配色与刻度」分组（`data-appearance-palette`）：三段颜色行（起始色/中段色/最高档颜色：`<input type=color data-color-picker>` + `#rrggbb` 文本框 `data-color-text`（合法 hex 规整小写即写，非法草稿保留至失焦回退）+ 每行「跟随主题」按钮 `data-color-clear` 写 `''`）；刻度三态 radio（已过点高亮白 `lit` / 已过点同色 `same` / 隐藏刻度 `hidden`，`data-tick-option`）；「模型按钮彩环」`role=switch` 开关 `data-model-ring-toggle` 写 `sliderModelRing`；粒子形状 4 radio（圆点/菱形/四角星/自定义符号，`data-particle-shape-option`）+ 自定义字形输入 `data-particle-symbol`（默认 `✦`，取首个非空白字形）；「恢复配色默认」`data-palette-reset` 只写回 `DEFAULT_PALETTE` 七个字段；既有「恢复默认」写 `DEFAULT_APPEARANCE` 全部十字段；`readonly` 禁用全部 19 个配色控件且强制触发不写值。
- `src/client/preview.tsx` 接收 `appearance` 并下发给 `EffortSlider`：预览舞台即时反映三段配色（`data-palette=custom` 与内联 `--dsh-tl-color-start/mid/max/current`）、刻度三态（`data-ticks`）与粒子形状（`data-particle-shape`），拖动预览只改本地值不写宿主。`src/client/card.tsx` 的 `viewValue`/`pendingTl`/`writeTl` 字段联合追加 7 个配色字段；`src/client/locales.ts` 10 语各新增 19 个 `appearance.palette*/ticks/ring/shapes/symbol` 键（共 190 条）。
- 修复（rc.1，取代 rc.0）：恢复配色默认 / 恢复默认改为经 `writeMany`/`writeTlMany` 先一次性乐观覆盖界面，再按字段串行 `await setWithRetry` 落盘宿主，避免并发 `scope.set` 乐观锁冲突丢掉末尾 `sliderParticleShape`（rc.0 farm 实测主重置后宿主仍为 `diamond`；rc.1 实测恢复全部 10 字段）。
- 测试：`tests/appearance-card.spec.tsx` 扩至 24 例（默认组渲染、三段颜色 picker/hex/非法草稿/清除、刻度/彩环/形状/自定义字形写值、恢复配色默认仅 7 字段、恢复默认 10 字段、只读 19 控件、预览完整外观 data-* 与内联色、`ThinkingLevelsCard` 接线乐观更新、`writeMany` 批量载荷、恢复默认串行落定 10 字段）；`tests/locale-packs.spec.ts` 新增 10 语 19 键非空与本地化断言；整套 vitest 42 文件 685 例全过（0 skip / 0 fail）；BDD 镜像 60 个。
- 门禁：build 0（`lib/client.js` 1,073,718 B）、typecheck 0、lint 0、vitest 42 文件 685 例、bdd:check 60/60、test:shadow 60、check:version ok（4.17.17）。
- rc 发布：`f151972 chore(release): 4.17.17-rc.1` / tag `v4.17.17-rc.1`；npm rc shasum `23870230aa149b19a1624de67b80b3fda30e44ea`、tgz 1,468,799 B；registry `rc=4.17.17-rc.1`、`next=4.17.16`、`latest=4.17.1`；GitHub prerelease `v4.17.17-rc.1`（rc.0 `99d87bf`/tag `v4.17.17-rc.0` 已被取代）。
- farm 冒烟（0.3.0-rc.2，`takeoverUi:true`，rc.1 tgz，截图 `rs16-set-card-*.png` / `rs16-persisted-card-*.png`）：打开插件详情「思考档位」设置卡见「配色与刻度」组，初态三段颜色空+取色器占位 `#4a84ff/#8e6bff/#ffb347`、刻度 `lit` 选中、彩环 `switch:false`、形状 `circle` 选中、符号 `✦`；取色器设 `#ff3366`、hex 文本输入 `#22CC88` 规整为 `#22cc88`、取色器设 `#ffaa00` 后预览 `data-palette=custom`、内联变量 `start=#ff3366 mid=#22cc88 max=#ffaa00 current=#6cc15b`、已过刻度与 High 档文字同变 `rgb(108,193,91)`，`cordis.patch.yml` 落盘三色；刻度切 `same` → 预览 `data-ticks=same`、已过刻度白 `rgb(255,255,255)` opacity `.65`（与未过同色）；切 `hidden` → `data-ticks=hidden`、刻度节点数 2→0；切回 `lit` → 已过刻度 `rgb(108,193,91)` opacity `1`；彩环开关点开 `aria-checked=true` 且配置 `sliderModelRing: true`；粒子形状选 `diamond` → 预览 `data-particle-shape=diamond`；选 `custom` 并输入 `★` → 预览 `custom`、输入框 `★`、配置 `sliderParticleShape: custom` + `sliderParticleSymbol: ★`；拖动预览到 Max（rect y 463–537 内 x 786.7→1283.48）→ 预览值 `high→max`、`aria-valuenow=3/Max`、`current` 随档位变 `#ffaa00`、High 标签色变 `rgb(255,170,0)`，拖前拖后 `cordis.patch.yml` 逐字节不变（`cfgUnchangedByPreviewDrag=true`）；点「恢复配色默认」→ 预览回 `data-palette=theme`、刻度 `lit`、形状 `circle`、文本清空，宿主配置七字段全部回默认（三色 `""`、`sliderTicks: lit`、`sliderModelRing: false`、`sliderParticleShape: circle`、`sliderParticleSymbol: ✦`）；再设 `sliderColorStart: "#3366ff"`、`sliderTicks: hidden`、`sliderModelRing: true`、`sliderParticleShape: diamond` 后重启 farm → persisted 阶段读回同样四值、预览 `data-palette=custom`/`data-ticks=hidden`（刻度节点 0）/`data-particle-shape=diamond`/内联色 `start=#3366ff`；点「恢复默认」→ 预览与宿主 10 字段全部复位（`sliderTheme: radiation`、`sliderEffect: none`、`sliderThumb: auto`、三色 `""`、`sliderTicks: lit`、`sliderModelRing: false`、`sliderParticleShape: circle`、`sliderParticleSymbol: ✦`）；两阶段控制台除宿主连接预热 warning 外无插件异常/错误。冒烟后 `farm stop`、cell 配置还原 `takeoverUi:false/contextRing:true`、`farm remove` rc.1 → `farm add` 4.17.1 tgz 恢复基线（实际安装 4.17.1）。
- 按 `next` 通道发布：`next`=4.17.17，`latest` 保持 4.17.1，`rc`=4.17.17-rc.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.17-rc.1 (2026-12-19)

**滑条外观三维组合 · RS-16 设置卡「配色与刻度」（修复：恢复默认批量写入串行化）**

- fix(card): 「恢复配色默认」与「恢复默认」改为经 `writeMany`/`writeTlMany` 先一次性写入乐观叠加层（界面即时复位），再按字段串行 `await setWithRetry` 落盘宿主，避免并发 `scope.set` 乐观锁冲突丢掉末尾字段（farm rc.0 实测主重置后 `cordis.patch.yml` 的 `sliderParticleShape` 仍残留 `diamond`，其余 9 字段已复位）。独立调用方不传 `writeMany` 时仍走原 `write` 循环。
- 回归测试：`tests/appearance-card.spec.tsx` 新增 2 例（`writeMany` 一次性收到 7/10 字段完整载荷；`ThinkingLevelsCard` 恢复默认只先发首字段、随微任务逐个串行落定十字段且乐观预览立即复位）；整套 vitest 42 文件 685 例全过，bdd:check 60/60。
- 验证：typecheck 0、lint 0、vitest 42 文件 685 例、bdd:check 60/60、test:shadow 60、build 0（`lib/client.js` 1,073,723 B）、check:version ok（4.17.17-rc.1）。
- 本 rc 仅发布到 npm `rc` 标签，取代存在批量重置竞态的 4.17.17-rc.0；正式版随后发布到 `next`，`latest` 保持 4.17.1。
## 4.17.17-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-16 设置卡「配色与刻度」+ 恢复配色默认 + 10 语（rc 预发布，`rc` 通道；已被 rc.1 取代）**

- feat(card): `src/client/appearance-card.tsx` 在主题/特效/滑块选择器之后新增「配色与刻度」分组：起始色/中段色/最高档颜色三行（取色器 + `#rrggbb` 文本框 + 「跟随主题」清除写 `''`）；刻度三态 radio（已过点高亮白/已过点同色/隐藏刻度）；「模型按钮彩环」`role=switch`；粒子形状 4 选项与自定义字形输入（默认 `✦`）；「恢复配色默认」只写回 `DEFAULT_PALETTE` 七个字段；既有「恢复默认」写 `DEFAULT_APPEARANCE` 全部十字段；`readonly` 禁用全部配色控件。
- `src/client/preview.tsx` 接收 `appearance` 并下发给 `EffortSlider`：预览舞台即时反映三段配色（`data-palette=custom` 与内联 `--dsh-tl-color-*`）、刻度三态（`data-ticks`）与粒子形状（`data-particle-shape`），拖动预览仍只改本地值不写宿主；`src/client/card.tsx` 字段联合追加 7 个配色字段；`src/client/locales.ts` 10 语各新增 19 个键（共 190 条）。
- 测试：`tests/appearance-card.spec.tsx` 扩至 24 例、`tests/locale-packs.spec.ts` 新增 10 语 19 键断言；整套 vitest 42 文件 683 例全过、BDD 镜像 60 个。验证：build 0（`lib/client.js` 1,072,548 B）、typecheck 0、lint 0、bdd:check 60/60、check:version ok（4.17.17-rc.0）。
- 已知问题（rc.1 修复）：恢复默认同时并发写 10 个字段时，`sliderParticleShape` 的宿主落盘丢失；rc.1 改为串行写入。
## 4.17.16 (2026-12-19)

**滑条外观三维组合 · RS-15 刻度三态 + 模型按钮彩环 + 粒子形状 · 正式版（`next` 通道）**

- 汇总 rc：刻度三态落 DOM（根 `data-ticks=lit|same|hidden`，刻度节点 `dsh-tl-tick` + `data-tick-lit`，harness 节点随三态点亮/同暗/隐藏）；新增 `particles.ts`（`circle` 默认原路径 / `diamond` / `star4` / `custom` 以 `fillText` 绘制 `sliderParticleSymbol` 首字形，空则 `✦`），根 `data-particle-shape`，作用于 stardust/nova/aurora 与 mosaic 点亮格、neon 星尘、harness 满档波峰飞溅光点；`model-panel.tsx` 在 `sliderModelRing=true` 时给触发按钮加 `data-model-ring="on"` 与当前档位 current 色彩环，默认 `off` 无彩环。
- 测试：新增 `tests/effort-slider-look.spec.tsx` 10 例 + `tests/model-panel.spec.tsx` 增 3 例（24 例）；整套 vitest 42 文件 674 例全过（0 skip / 0 fail），BDD 镜像 60 个（新增 `bdd/src/client/effort-slider/particles.feature`）。
- rc 发布：`00aa23d chore(release): 4.17.16-rc.0` / tag `v4.17.16-rc.0`；npm rc shasum `2fc85904b7606d50c9d7b6736527fc12a78202c4`、tgz 1,454,288 B；registry `rc=4.17.16-rc.0`、`next=4.17.15`、`latest=4.17.1`；GitHub prerelease v4.17.16-rc.0。
- farm 冒烟（0.3.0-rc.2，`takeoverUi:true`，`sliderTheme:mosaic` + 自定义三色 `#12d1a0/#4a84ff/#c04bff`，4 组配置）：①`lit/circle/ring:true` → `data-ticks=lit`、`data-particle-shape=circle`、3 个 `.dsh-tl-tick`（已过点 lit=1 bg `rgb(46,171,208)` + glow，未过点 bg `rgba(234,244,255,0.36)`），`[data-model-ring]` attr=on、computed shadow `rgb(18,209,160) 0 0 0 2px, rgb(18,209,160) 0 0 10px`（拖到 Auto 后与滑条 current `#12d1a0` 一致），canvas litPx 906→717；②`same/diamond/ring:false` → 3 刻度全部 bg `rgba(234,244,255,0.36)`/shadow none，ring attr=off shadow none，`data-particle-shape=diamond`，canvas litPx 962；③`hidden/star4` → `data-ticks=hidden`、`[data-tick]` 0 个、ring off，`data-particle-shape=star4`，litPx 966；④`lit/custom ✦` → `data-particle-shape=custom`、3 刻度、ring off，litPx 798。各臂 console 空、allEvents 8（过滤 willReadFrequently）；截图 `shots/rs15-*.png`（含别名 `rs15-ticks-{lit,same,hidden}.png`、`rs15-ring-{on,off}.png`、`rs15-shape-{circle,diamond,star4,custom}.png`）。
- 验证：typecheck 0、lint 0、vitest 42 文件 674 例、bdd:check 60/60、test:shadow 60、build 0（`lib/client.js` 1,050,963 B）、check:version ok（4.17.16）；冒烟后已还原 farm cell 至 4.17.1 基线。
- 按 `next` 通道发布：`next`=4.17.16，`latest` 保持 4.17.1，`rc`=4.17.16-rc.0，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.16-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-15 刻度三态 + 模型按钮彩环 + 粒子形状（rc 预发布，`rc` 通道）**

- feat(effort-slider): 刻度三态落 DOM：根 `data-ticks=lit|same|hidden`；主题刻度节点统一 `dsh-tl-tick` + `data-tick-lit`，`lit`（默认）已过点高亮白/主题原色，`same` 已过点与未过点同色，`hidden` 不渲染刻度节点（harness 节点同样随 `same` 全部未点亮、随 `hidden` 消失）。
- 新增 `particles.ts`：`circle`（默认保留原绘制路径）/`diamond`/`star4`/`custom`（`fillText` 绘制 `sliderParticleSymbol` 首字形，空则 `✦`）；根 `data-particle-shape`；stardust/nova/aurora 星点与 mosaic 点亮格、neon 星尘、harness 满档波峰飞溅光点均按所选形状绘制。
- `model-panel.tsx`：`sliderModelRing=true` 时模型触发按钮 `data-model-ring="on"` 并绘彩环（`box-shadow` 取当前档位 current 色；空自定义色回退当前主题代表色），默认 `off` 无彩环。
- 测试：新增 `tests/effort-slider-look.spec.tsx` 10 例 + `tests/model-panel.spec.tsx` 增 3 例（24 例）；整套 vitest 42 文件 674 例全过；BDD 镜像 60 个（新增 `bdd/src/client/effort-slider/particles.feature`）。
- 验证：typecheck 0、lint 0、vitest 42 文件 674 例、bdd:check 60/60、test:shadow 60、build 0、check:version ok（4.17.16-rc.0）。
- 本 rc 仅发布到 npm `rc` 标签；正式版随后发布到 `next`，`latest` 保持 4.17.1。


## 4.17.14 (2026-12-19)

**滑条外观三维组合 · RS-13 调色模型 + 7 个宿主 volatile 字段 · 正式版（`next` 通道）**

- 汇总 rc：`src/slider-appearance.ts` 的 `SliderAppearance` 由 3 字段扩为 10 字段（三段配色 `sliderColorStart/Mid/Max`、`sliderTicks`、`sliderModelRing`、`sliderParticleShape`、`sliderParticleSymbol`），新增 `SLIDER_TICKS`、`SLIDER_PARTICLE_SHAPES`、`DEFAULT_PALETTE`、`resolveSliderPalette`、`paletteColorAt` 及逐字段归一；`src/index.ts` 6 处联动追加 7 个宿主配置字段（Config 为 volatile，Legacy 为普通字段）。默认值 `''/''/''/lit/false/circle/'✦'` 不改变现有外观；渲染接线留 RS-14/RS-15。
- 测试：`tests/slider-appearance.spec.ts` 14 例 + `tests/config.spec.ts` 22 例覆盖 10 字段默认/归一/非法回落、192 组合仍全合法、三段配色解析与插值、volatile 引用与 legacy 非 volatile；整套 vitest 40 文件 651 例全过、BDD 镜像 58。
- farm 冒烟（0.3.0-rc.2 + 4.17.14-rc.0 tgz 1,444,618 B，shasum `e5f5ccc8907964a368dd644e8679165b09bdec33`）：cell 配置临时写入 `sliderColorStart: '#4A84FF'`、`sliderTicks: hidden`，重启后台日志无 schema/error，灰色滑条实测仍为 `data-theme=radiation`、`data-effect=none`、`data-thumb=deepseek`、aria Max 4/4、无 `[data-effect-layer]`、无 `data-palette/data-ticks`（未接线预期），console 空、allEvents 7；截图 `rs13-*.png`。冒烟后已 `farm stop`、配置还原、重装 4.17.1 基线。
- 验证：typecheck 0、lint 0、vitest 40 文件 651 例全过、bdd:check 58/58、test:shadow 58、build 0、check:version ok（4.17.14）。
- 按 `next` 通道发布：`next`=4.17.14，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.14-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-13 调色模型 + 7 个宿主 volatile 字段（rc 预发布，`rc` 通道）**

- feat(appearance): `src/slider-appearance.ts` 的 `SliderAppearance` 由 3 字段扩到 10 字段：新增 `SLIDER_TICKS=['lit','same','hidden']`、`SLIDER_PARTICLE_SHAPES=['circle','diamond','star4','custom']`、`DEFAULT_PALETTE`（`sliderColorStart/Mid/Max` 空串=跟随主题、`sliderTicks='lit'`、`sliderModelRing=false`、`sliderParticleShape='circle'`、`sliderParticleSymbol='✦'`）；`normalizeAppearance` 逐字段归一（颜色仅接受 `#rrggbb` 并存小写，符号取首个非空白 code point 空则回落 `✦`，非法枚举/布尔回落默认）；新增 `resolveSliderPalette(themePalette, appearance)`（三段皆空→`null` 走主题原绘制；空段取主题内置代表色）与 `paletteColorAt(palette, fraction)`（0→start、0.5→mid、1→max 分段线性 RGB 插值）。本 rc 仅落模型与配置，渲染接线留 RS-14/RS-15。
- feat(config): `src/index.ts` 6 处联动追加 7 个宿主配置字段（`ThinkingLevelsConfig`/`Config`/`LegacyConfig`/`DEFAULT_CONFIG`/`LiveConfig`/`resolveLiveConfig`）：三段颜色 `z.string().pattern(/^$|^#[0-9a-fA-F]{6}$/).default('').volatile()`，`sliderTicks`/`sliderParticleShape` 枚举 default，`sliderModelRing` boolean default false，`sliderParticleSymbol` string default `'✦'`；`LegacyConfig` 为普通字段（无 `.volatile()`）。默认值不改变现有外观。
- 测试：`tests/slider-appearance.spec.ts` 扩至 14 例（10 字段默认/归一/颜色小写/符号首字形/非法回落、4×4×12=192 全合法、三段配色解析与插值端点/中点/分段线性）；`tests/config.spec.ts` 22 例（新增 7 字段默认、volatile refs、legacy 非 volatile、非法 hex/枚举/布尔/字符串被拒绝）；整套 vitest 40 文件 651 例全过，BDD 镜像 58。
- 验证：typecheck 0、lint 0、vitest 40 文件 651 例、bdd:check 58/58、test:shadow 58、build 0、check:version ok（4.17.14-rc.0）。
- 本 rc 仅发布到 npm `rc` 标签；正式版随后发布到 `next`，`latest` 保持 4.17.1。

## 4.17.13 (2026-12-19)

**滑条外观三维组合 · RS-12 文档与三轴全矩阵说明 · 正式版（`next` 通道）**

- 汇总 rc：`README.md` + `README.zh.md` 新增「滑条外观 / Slider appearance」节，说明 4 主题、4 特效（含无特效）、auto 9 家族匹配 + 10 runner、方块回退、实时预览舞台与恢复默认、只读与配置示例；新增实测截图 `assets/slider-appearance.png`、`assets/slider-appearance-default.png`；清理 CHANGELOG 重复的 `## 4.17.12` 节。
- farm 全矩阵冒烟（0.3.0-rc.2 + 4.17.13-rc.0 tgz，`takeoverUi: true` 插件详情页与 `takeoverUi: false` 会话内滑条）：按主题逐组遍历 4 主题 × {none, stardust, aurora} × {auto, block, deepseek, claude}，断言 `data-theme/data-effect/data-thumb`、`role=slider`/aria、none 无 `[data-effect-layer]`、block 无 runner、预览拖拽不改宿主配置，截图 `rs12-m-*.png` 与 `rs12-session-*.png`；console 空（过滤 favicon/addLanguage）。
- 同时合入 RS-13 前置（不改变默认外观）：`be5b29e feat(appearance): add slider palette and tick model` 将 `SliderAppearance` 由 3 字段扩为 10 字段（新增 `SLIDER_TICKS`、`SLIDER_PARTICLE_SHAPES`、`DEFAULT_PALETTE`、`resolveSliderPalette`/`paletteColorAt` 与逐字段归一）；`e12338b feat(config): add slider palette fields to volatile config` 在宿主 `src/index.ts` 6 处联动追加 7 个 volatile 字段，`tests/config.spec.ts` 22 例覆盖默认/volatile/legacy/非法拒绝。默认 `''/''/''/lit/false/circle/'✦'` 时既有渲染路径不变。
- 验证：typecheck 0、lint 0、vitest 40 文件 651 例全过、bdd:check 58/58、test:shadow 58、build 0、check:version ok（4.17.13）。
- 按 `next` 通道发布：`next`=4.17.13，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。

## 4.17.13-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-12 文档与三轴全矩阵说明（rc 预发布，`rc` 通道）**

- docs(appearance): `README.md` + `README.zh.md` 新增「滑条外观 / Slider appearance（4.17.2–4.17.12）」节：4 主题、4 特效（含无特效）、自动匹配 9 家族 10 runner、方块滑块回退、预览舞台与恢复默认、设置卡与只读、默认值；附两张 farm 实测截图 `assets/slider-appearance.png`、`assets/slider-appearance-default.png`；资产致谢 HanaAyane/dsh-reasoning-effort（MIT）。
- 清理并发事故留下的重复 `## 4.17.12` CHANGELOG 节，保留一份完整正式版记录。
- 本 rc 仅发布到 npm `rc` 标签；正式版随后发布到 `next`，`latest` 保持 4.17.1。

## 4.17.12 (2026-12-19)

**滑条外观三维组合 · RS-11 设置卡特效/滑块选择器 + 恢复默认 · 正式版（`next` 通道）**

- 汇总 rc：`SliderAppearanceCard` 在 4 张主题卡之后新增 4 个特效 chip（无特效/星尘/星爆/极光，`role=radio`、`data-effect`）与 12 个滑块选项（自动匹配/方块滑块/10 个 runner，`role=radio`、`data-thumb`）；选中态由 `sliderAppearanceOf(value)` 逐轴回显并同步到 `SliderPreview` 的 `theme/effect/thumb`；点选经 `write('sliderEffect'|'sliderThumb', v)` 走卡片 `writeTl` 乐观更新 + 宿主持久化；「恢复默认」一次写回 `DEFAULT_APPEARANCE` 三值（radiation/none/auto）；只读时全部控件禁用。`locales.ts` 10 语各新增 18 个 `appearance.*` 键。
- 测试：`tests/appearance-card.spec.tsx` 扩至 15 例（特效/滑块渲染与回显、逐项写入、恢复默认三值、只读禁用、ThinkingLevelsCard 经 `writeTl` 乐观更新并回落）；整套 vitest 39 文件 634 例全过；BDD 镜像 58 个。
- farm 冒烟（0.3.0-rc.2 + rc.0 tgz，`takeoverUi: true` 插件详情页）：初始预览 radiation/none/block（自动匹配在预览占位模型上回退方块），点 neon → aurora → claude 后 `cordis.patch.yml` 依次写入 `sliderTheme: neon` / `sliderEffect: aurora` / `sliderThumb: claude`，预览 `data-theme=neon/data-effect=aurora/data-thumb=claude` 且 `data-effect-layer` 存在；`farm stop` + 重启后保持 neon/aurora/claude 且 `[data-effect-layer]` 仍在；点「恢复默认」后预览回到 radiation/none/block、`[data-effect-layer]` 消失，配置写回 `radiation/none/auto`；console 空（allEvents 7）。截图 `rs11-open/effect-aurora/set/verify/persisted/reset*.png`。
- 验证：typecheck 0、lint 0、vitest 39 文件 634 例全过、bdd:check 58/58、test:shadow 58、build 0（`lib/client.js` 1,030,282 B）、check:version ok（4.17.12）。
- 按 `next` 通道发布：`next`=4.17.12，`latest` 保持 4.17.1，`rc`=4.17.12-rc.0，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.12-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-11 特效/滑块选择器 + 恢复默认（rc 预发布，`rc` 通道）**

- feat(card): `SliderAppearanceCard` 在 4 张主题卡之后新增：4 个特效 chip（无特效/星尘/星爆/极光，`role=radio`、`data-effect`）与 12 个滑块选项（自动匹配/方块滑块/10 个 runner，`role=radio`、`data-thumb`），选中态由 `sliderAppearanceOf(value)` 逐轴回显并同步到 `SliderPreview` 的 `theme/effect/thumb`；点选分别经 `write('sliderEffect'|'sliderThumb', v)` 写入；「恢复默认」一次写回 `DEFAULT_APPEARANCE` 三值（radiation/none/auto）；只读时全部控件禁用且不写值。
- 10 语（zh/en/ja/ko/fr/de/it/ru/es/pt）各新增 18 个 `appearance.effects/effect.*/thumbs/thumb.*` 键；`tests/appearance-card.spec.tsx` 扩至 15 例（4 特效 + 12 滑块渲染/回显/逐项写入、恢复默认三值、只读禁用、ThinkingLevelsCard 经 `writeTl` 乐观更新并回落）。
- 验证：typecheck 0、lint 0、vitest 39 文件 634 例全过、bdd:check 58/58、test:shadow 58、build 0（`lib/client.js` 1,030,282 B）、check:version ok（4.17.12-rc.0）。
- 本 rc 仅发布到 npm `rc` 标签；正式版随后发布到 `next`，`latest` 保持 4.17.1。
## 4.17.11 (2026-12-19)

**滑条外观三维组合 · RS-10 设置卡「滑条外观」组：实时预览舞台 + 4 主题卡 · 正式版（`next` 通道）**

- 汇总 rc：新增 `src/client/preview.tsx`（`SliderPreview`：固定示例 stops `off/low/high/max`、本地 value 初值 `high`、`onCommit` 只 `setState`、`data-preview`/`data-preview-value`/`data-preview-replay`、`replayKey` 重挂载）与 `src/client/appearance-card.tsx`（`SliderAppearanceCard`：预览舞台 + 4 张 `role="radio"` 主题卡 `radiation/mosaic/neon/harness` + 本地「重播」+ 「恢复默认」写回 `DEFAULT_APPEARANCE` 三值；`readonly` 全禁用且处理器短路）。
- `card.tsx` 把 `sliderTheme/sliderEffect/sliderThumb` 纳入 `pendingTl`/`writeTl` 并在 `contextRing` 说明后渲染外观组；`locales.ts` 10 语各新增 9 个 `appearance.*` 键。测试新增 `tests/appearance-card.spec.tsx` 10 例、`tests/card-gate.spec.tsx` 22 例，整套 vitest 39 文件 629 例全过，BDD 镜像 58（新增 `appearance-card.feature`、`preview.feature`）。
- farm 冒烟（0.3.0-rc.2 + rc.0 tgz，`takeoverUi: true` 插件详情页「思考档位」）：截图 `rs10-card-open.png` 见「滑条外观」标题/提示/预览舞台（Off/Low/High/Max，初始 High）/重播/轨道主题 4 卡（辐射、粒子墙、霓虹胶囊、深海光链）/恢复默认；4 张主题卡 `role=radio`，初始仅 `radiation` `aria-checked=true`、`data-theme=radiation`、`data-effect=none`、`data-thumb=block`；拖预览到 94% 后 `data-preview-value=max`、`aria-valuenow=3/aria-valuemax=3`、`aria-valuetext=Max`，`aria-checked` 仍仅 `radiation`，`cordis.patch.yml` 逐字节未变（0 写入）；点「粒子墙」主题卡后仅 `mosaic` `aria-checked=true`、预览滑块 `data-theme=mosaic`、`cordis.patch.yml` 仅新增 `sliderTheme: mosaic`；console 空（allEvents=7）；截图 `rs10-card-preview-dragged.png`、`rs10-card-theme-mosaic.png`（已肉眼确认粒子墙预览与选中态）。
- 验证：build 0（`lib/client.js` 1,020,762 B）、typecheck 0、lint 0、vitest 39 文件 629 例全过、bdd:check 58/58、test:shadow 58、check:version ok 4.17.11。
- 按 `next` 通道发布：`next`=4.17.11，`latest` 保持 4.17.1，`rc`=4.17.11-rc.0；`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.11-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-10 设置卡「滑条外观」组：实时预览舞台 + 4 主题卡（rc 预发布，`rc` 通道）**

- feat(card): 新增 `src/client/preview.tsx`（`SliderPreview`：固定示例 stops `off/low/high/max`、本地 `value` 初值 `high`、`onCommit` 只 `setState` 绝不写宿主；`data-preview="slider"`、`data-preview-value`、`data-preview-replay`；`replayKey` 递增即 `key` 重挂载滑块）。
- 新增 `src/client/appearance-card.tsx`（`SliderAppearanceCard`）：实时预览 + 4 张轨道主题卡（`role="radio"`、`aria-checked`、`data-theme-card`，点击 `write('sliderTheme', id)`）+ 「重播」本地按钮 + 「恢复默认」写回 `DEFAULT_APPEARANCE` 三值（`radiation/none/auto`）；`readonly` 时全部控件 `disabled` 且处理器直接短路。
- `src/client/card.tsx`：`pendingTl`/`writeTl` 字段联合追加 `sliderTheme/sliderEffect/sliderThumb`，在 `contextRing` 说明段后渲染 `<SliderAppearanceCard value={viewValue} write={writeTl} readonly={readonly} t={t} />`，乐观叠加即时刷新预览、落盘失败回滚既有契约不变。
- 本地化：`src/client/locales.ts` 10 语（zh/en/ja/ko/fr/de/it/ru/es/pt）各新增 9 个 `appearance.*` 键（标题/提示/重播/主题组/四主题名/恢复默认）。
- 测试：新增 `tests/appearance-card.spec.tsx` 10 例（预览 stops/初始 high/本地提交与重挂载、默认 radiation 选中、4 主题卡 click 写值、选后 `aria-checked` 与 `data-theme` 跟随、拖预览 0 写入、恢复默认三值、重播不写宿主、readonly 禁用且直调不写、设置卡接线经 `writeTl` 写 scope + 乐观预览、只读 scope 全禁用）；`tests/card-gate.spec.tsx` 22 例全过；整套 vitest 39 文件 629 例全过；BDD 镜像 58 个（新增 `appearance-card.feature`、`preview.feature`）。
- 验证：typecheck 0、lint 0、vitest 39 文件 629 例、bdd:check 58/58、test:shadow 58、build 0（`lib/client.js` 1,020,767 B）、check:version ok（4.17.11-rc.0）。
- 本 rc 仅发布到 npm `rc` 标签；正式版随后发布到 `next`，`latest` 保持 4.17.1。

## 4.17.10 (2026-12-19)

**滑条外观三维组合 · RS-9 aurora 极光合成特效 + 192 组合矩阵 · 正式版（`next` 通道）**

- 汇总 rc：`themes` 与 `effects` 合并动画循环（theme.draw + effect.draw 跑在同一条 rAF），`effects.ts` 新增 `aurora` = `stardust` 常驻星尘 + `nova` 顶档星爆（仅非顶→顶触发）；`tests/effort-slider-appearance.spec.tsx` 锁定 4 主题 × 4 特效 × 12 滑块 = 192 组合渲染矩阵。
- 验证：build 0（`lib/client.js` 1,007,733 B）、typecheck 0、lint 0、vitest 38 文件 619 例全过（0 skip / 0 fail）、bdd:check 56/56、test:shadow 56、check:version ok 4.17.10。
- 按 `next` 通道发布：`next`=4.17.10，`latest` 保持 4.17.1，`rc`=4.17.10-rc.0；GitHub Release 不设 Latest 徽标。

## 4.17.10-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-9 aurora 极光合成特效 + 192 组合矩阵（rc 预发布，`rc` 通道）**

- feat(effort-slider): `effects.ts` 新增 `drawAurora`（先绘 stardust 再叠 nova，每帧单次清屏）并注册 `aurora`；滑块把主题与特效绘制合并到一条 rAF，`reducedMotion` 仍冻结单帧。
- test(effort-slider): 锁定 `SLIDER_THEMES × SLIDER_EFFECTS × SLIDER_THUMBS` 192 组合渲染矩阵（4×4×12）：无异常、`role=slider` 与 aria 值正常、`effect=none` 无 `[data-effect-layer]`、`thumb=block` 无 runner 节点。
- 验证：typecheck 0、lint 0、全套 vitest 与 BDD 镜像（56）全过；rc 包 shasum `5270f9666d242c6152b473a5b4f129710f33b52e`，传播后 `rc`=4.17.10-rc.0、`next`=4.17.9、`latest`=4.17.1；GitHub prerelease 已创建。

## 4.17.9 (2026-12-19)

**滑条外观三维组合 · RS-8 nova 顶档星爆特效 · 正式版（`next` 通道）**

- 汇总 rc：`effects.ts` 新增 `nova` 注册项与 `drawNova` 画师：仅当档位从非顶进入顶档时触发一次冲击波 + 星迁 + 光刃；打开时已在顶不触发（armed guard），回落清除武装，`reducedMotion` 不播放；`EffortSlider` 根 `data-effect` 与 `[data-effect-layer]` 随特效状态更新。
- 测试：`tests/effort-slider-effects.spec.tsx` 扩展 nova 触发/武装护栏/静态冻结断言；整套 vitest 38 文件 614 例全过、BDD 56 镜像；farm 冒烟 `sliderEffect: nova` 在非 reduced-motion 下由高/Auto 拖到顶看到星爆，重开菜单已在顶不再触发、console 空；截图 `rs8-nova-*.png`。
- 验证：build 0、typecheck 0、lint 0、vitest 38 文件 614 例、bdd:check 56/56、test:shadow 56、check:version ok 4.17.9。
- 按 `next` 通道发布：`next`=4.17.9，`latest` 保持 4.17.1；GitHub Release `v4.17.9` 不设 Latest 徽标。

## 4.17.9-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-8 nova 顶档星爆特效（rc 预发布，`rc` 通道）**

- feat(effort-slider): 实现 commit `b2643ef`：`effects.ts` 新增 `drawNova`（冲击波扩散环、星点迁移、十字光刃），`EFFECTS.nova` 注册 `animate:true`；`EffortSlider` 跟踪 `data-top` 跃迁只在「非顶→顶」触发单次星爆，初始已在顶时不触发，`reducedMotion` 不播放，回落时清空陈旧爆发；新增 `data-effect`/`data-effect-layer=nova` 接线。
- 测试：`tests/effort-slider-effects.spec.tsx` 增加 nova 触发前后 `data-top`、armed 标记、单次触发护栏与冻结帧断言；typecheck/lint/build 全 0，整套 vitest 与 56 BDD 镜像全过。
- 打包发布：rc commit `21bb151 chore(release): 4.17.9-rc.0`，annotated tag `v4.17.9-rc.0`；npm `rc` 发布成功（unpacked 3,468,753 B、tgz 1,418,118 B、shasum `fc0f8ccd4475af3ae10ae605770701a37dbd146b`）；传播后 `rc`=4.17.9-rc.0、`next`=4.17.8、`latest`=4.17.1；GitHub prerelease 建立。

## 4.17.8 (2026-12-19)

**滑条外观三维组合 · RS-7 stardust 常驻星尘特效层 · 正式版（`next` 通道）**

- 汇总 rc：opt-in 特效轴落地——`src/client/effort-slider/effects.ts` 提供 `EFFECTS` 注册表（`none` 无 painter/无 rAF；`stardust` 常驻叠加层）、`resolveEffect` 未知回退 `none`、`drawStardust` 绘制柔光丝带 + 漂移星点 + 闪烁四角星 + 随拇指移动的呼吸星核，色带随档位冷蓝→紫→暖金；`EffortSlider` 新增 `effect` prop、根 `data-effect`，仅激活特效挂 `<canvas data-effect-layer>` 与独立 rAF，`model-panel` 下发 `sliderAppearance.sliderEffect`。默认 `none` 外观零变化。
- 测试：新增 `tests/effort-slider-effects.spec.tsx` 10 例（注册表/回退、四主题正交、tint 插值、色标/星点密度/亮度/变色、四角星数量、呼吸核与 reduced-motion 冻结、单档居中、rAF 计数 none=1 / stardust=2 / 未注册=1 与卸载取消）；整套 vitest 38 文件 609 例全过、BDD 镜像 56（新增 `effects.feature`）。
- farm 冒烟（rc.0 tgz，`sliderTheme: radiation, sliderEffect: stardust`）：`data-effect=stardust`、存在 `[data-effect-layer]`，切回 `sliderEffect: none` 后节点消失且无特效 rAF；console 空；截图 `rs7-stardust-*.png` / `rs7-none-*.png`。
- 验证：build 0、typecheck 0、lint 0、vitest 38 文件 609 例、bdd:check 56/56、test:shadow 56、check:version ok 4.17.8。
- 按 `next` 通道发布：`next`=4.17.8，`latest` 保持 4.17.1；GitHub Release `v4.17.8` 不设 Latest 徽标。

## 4.17.8-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-7 stardust 常驻星尘特效层（rc 预发布，`rc` 通道）**

- feat(effort-slider): 新增 `src/client/effort-slider/effects.ts`：`EFFECTS` 注册表（`none` 无绘制/无 rAF，`stardust` 挂 `drawStardust`）、`EffectSpec{id,animate,draw?,halo?}`、`resolveEffect`；`drawStardust` 在叠加 canvas 上绘制柔光丝带、漂移星点（数量与亮度随档位上升，顶档追加 10 点）、闪烁四角星与随拇指移动的呼吸星核，色带按档位从冷蓝 `rgb(118,186,255)` 经紫 `rgb(186,148,255)` 过渡到暖金 `rgb(255,208,132)`，reduced-motion 冻结为单帧。
- `EffortSlider` 新增 `effect?: SliderEffectId`（默认 `none`）：根节点 `data-effect`；仅已注册且带 painter 的特效渲染 `<canvas data-effect-layer="<id>">`（绝对铺满、`mix-blend-mode: screen`）并启动独立 rAF 循环；`model-panel.tsx` 下发 `sliderAppearance.sliderEffect`，三轴正交（主题 4 × 特效 4 × 滑块 12）。
- 测试：新增 `tests/effort-slider-effects.spec.tsx` 10 例；整套 vitest 38 文件 609 例全过；BDD 镜像 56（新增 `bdd/src/client/effort-slider/effects.feature`）；验证 typecheck 0、lint 0、bdd:check 56/56、test:shadow 56、build 0（`lib/client.js` 1,003,830 B）。
- 本 rc 发布到 npm `rc` 标签（commit `e7dc8d9`，tag `v4.17.8-rc.0`）；正式版随后发布到 `next`，`latest` 保持 4.17.1。

## 4.17.7 (2026-12-19)

**滑条外观三维组合 · RS-6 harness 节点光链主题 · 正式版（`next` 通道）**

- 汇总 rc：新增 `src/client/effort-slider/themes/harness.tsx`（`HARNESS_THEME_ID='harness'`）：深海蓝实底轨道（深色 `#061a33` / 浅色 `#0b2548`，`border-radius: 8px`，`backgroundImage: none`），`HarnessTrack` 为每个 stop 渲染一个超椭圆节点（`dsh-tl-harness-node`，`data-node-index`、`data-lit`，数量=stops 数、位置与刻度一致）；`drawHarness` 画节点光链（已过链路发光 + 行进光包 + 节点光晕）与满档甩浪波峰（渐变波峰 + 高亮脊线 + 飞溅光点）；`reducedMotion` 冻结为静态帧。`themes/index.ts` 注册并导出 `HARNESS_THEME/HARNESS_CSS/drawHarness/HarnessTrack`，`sliderTheme: harness` 解析为 harness 而非回退 radiation。
- 测试：`tests/effort-slider-appearance.spec.tsx` 扩至 19 例（harness 节点数=stops 数、点亮切片、对齐公式、样式作用域与注入一次；`drawHarness` 链路/光包/光晕随档位增长、仅满档画波峰、reduced-motion 冻结）；整套 vitest 37 文件 599 例全过；BDD 镜像 55 个（新增 `bdd/src/client/effort-slider/themes/harness.feature`）。
- farm 冒烟（rc.0 tgz，`takeoverUi: true, sliderTheme: harness`）：`data-theme=harness`、5 节点=5 stops（Auto/Off/Low/High/Max）、点亮数 3→5、满档 `data-top=1`/`aria-valuetext=Max`、canvas 非透明像素 1274→2890（波峰可见）、样式表 `dsh-thinking-levels-effort-slider-harness` 1659 字符、无 radiation flare/fill、无 `[data-effect-layer]`、console 空；截图 `rs6-harness-*.png`。
- 验证：typecheck 0、lint 0、vitest 37 文件 599 例、bdd:check 55/55、test:shadow 55、build 0、check:version ok（4.17.7）。
- 按 `next` 通道发布：`next`=4.17.7，`latest` 保持 4.17.1，`rc`=4.17.7-rc.0，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.7-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-6 harness 节点光链主题（rc 预发布，`rc` 通道）**

- feat(effort-slider): 新增 `src/client/effort-slider/themes/harness.tsx`（`HARNESS_THEME_ID='harness'`）：深海蓝实底轨道（深色 `#061a33` / 浅色 `#0b2548`，`border-radius: 8px`），`HarnessTrack` 为每个 stop 渲染一个超椭圆节点（`dsh-tl-harness-node`，`data-node-index`、`data-lit`，数量=stops 数、位置与刻度一致）；`drawHarness` 画节点光链（已过链路发光 + 行进光包 + 节点光晕）与满档甩浪波峰（渐变波峰 + 高亮脊线 + 飞溅光点）；`reducedMotion` 冻结为静态帧。`themes/index.ts` 注册并导出 `HARNESS_THEME/HARNESS_CSS/drawHarness/HarnessTrack`，`sliderTheme: harness` 解析为 harness 而非回退 radiation。
- 测试：`tests/effort-slider-appearance.spec.tsx` 扩至 19 例（harness 节点数=stops 数、点亮切片、对齐公式、样式作用域与注入一次；`drawHarness` 链路/光包/光晕随档位增长、仅满档画波峰、reduced-motion 冻结）；整套 vitest 37 文件 599 例全过；BDD 镜像 55 个（新增 `bdd/src/client/effort-slider/themes/harness.feature`）。
- 验证：typecheck 0、lint 0、vitest 37 文件 599 例、bdd:check 55/55、test:shadow 55、build 0（`lib/client.js` 995,365 B）。
- 本 rc 仅发布到 npm `rc` 标签；正式版随后发布到 `next`，`latest` 保持 4.17.1。
## 4.17.6 (2026-12-19)

**滑条外观三维组合 · RS-5 neon 胶囊主题 · 正式版（`next` 通道）**

- 汇总 rc：新增 `src/client/effort-slider/themes/neon.tsx`（`NEON_THEME_ID='neon'`）：平涂强调色胶囊轨道（`border-radius:999px`，深色 `#3567ff` / 浅色 `#4b82ff`；用 `background` 简写覆盖全局 radiation 渐变，实测 `backgroundImage=none`），轨道内 canvas 星尘（档位越高越多越亮，顶档提亮，reduced-motion 冻结静态帧），满档通过 `dsh-tl-neon-wipe` 的 CSS `mask-image` 软边擦除层叠加扫掠；样式按 `.dsh-tl-zone[data-theme="neon"]` 作用域注入。`themes/index.ts` 注册 `neon` 并导出 `NEON_THEME/NEON_CSS/drawNeon/NeonTrack`，配置 `sliderTheme: neon` 不再回退 `radiation`。
- 修正：rc.1 将轨道背景从 `background-color` 改为 `background` 简写，清除继承的 radiation 渐变背景图，确保平涂实底（401→commit 59a6cff）。
- 测试：`tests/effort-slider-appearance.spec.tsx` 扩至 17 例（注册表、neon 节点/擦除层/星尘 canvas、平涂 background 断言、`drawNeon` 档位与 reduced-motion）；整套 vitest 37 文件 597 例全过；BDD 镜像 54 个。
- 验证：typecheck 0、lint 0、vitest 37 文件 597 例、bdd:check 54/54、test:shadow 54、build 0（`lib/client.js` 988,950 B）、check:version ok（4.17.6）。farm `0.3.0-rc.2` 冒烟（`sliderTheme: neon` + `takeoverUi: true`，rc.1 tgz）通过：`data-theme="neon"`、`data-top="1"`、aria Max 4/4、轨道 `backgroundColor rgb(75,130,255)` / `backgroundImage none` / `borderRadius 999px`、`.dsh-tl-neon-dust` 161×24 screen、`.dsh-tl-neon-wipe` opacity .96 + 软边 `mask-image` 可见、无 radiation flare/fill、无 `[data-effect-layer]`、样式 `dsh-thinking-levels-effort-slider-neon` len 1713、console 空；截图 `rs5-neon-*.png`（已肉眼确认擦除高光）。
- 按 `next` 通道发布：`next`=4.17.6，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.6-rc.1 (2026-12-19)

**滑条外观三维组合 · RS-5 neon 胶囊主题（平涂修正）**

- fix(effort-slider): `neon` 轨道改用 `background: #3567ff`（浅色 `#4b82ff`）简写，清除了从全局 `.dsh-tl-track` 继承的 radiation 渐变 background-image，保证强调色胶囊是平涂实底；擦除层仍由 CSS `mask-image` 软边叠加。
- 验证：typecheck 0、lint 0、`tests/effort-slider-appearance.spec.tsx` 17 例通过（新增平涂 background 断言，禁止 `background-color` 写法）、build 0（`lib/client.js` 988,955 B）、check:version ok（4.17.6-rc.1）。
- 本 rc 仅发布到 `rc` 标签；正式版仍将发布 4.17.6 到 `next`，`latest` 保持 4.17.1。
## 4.17.6-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-5 neon 胶囊主题**

- feat(effort-slider): 新增 `src/client/effort-slider/themes/neon.tsx`（`NEON_THEME_ID='neon'`）：平涂强调色胶囊轨道（`border-radius:999px`，深色 `#3567ff` / 浅色 `#4b82ff`），轨道内 canvas 星尘（档位越高粒子越多越亮，顶档额外提亮，reduced-motion 冻结为静态帧），满档通过 `dsh-tl-neon-wipe` 的 CSS `mask-image` 软边擦除层叠加扫掠；样式全部按 `.dsh-tl-zone[data-theme="neon"]` 作用域注入。
- feat(effort-slider): `themes/index.ts` 注册 `neon` 并导出 `NEON_THEME` / `NEON_CSS` / `drawNeon` / `NeonTrack`，配置 `sliderTheme: neon` 不再回退 `radiation`；`EffortSlider` 根节点 `data-theme="neon"`，无 radiation flare/fill。
- 测试：`tests/effort-slider-appearance.spec.tsx` 扩至 17 例（注册表、neon 节点/擦除层/星尘 canvas、`drawNeon` 档位与 reduced-motion 断言）；全套 vitest 37 文件 597 例通过；BDD 镜像 54 个。
- 验证：typecheck 0、lint 0、vitest 37 文件 597 例全过、bdd:check 54/54、test:shadow 54/54、build 0（`lib/client.js` 988,967 B）、check:version ok。
- 本 rc 仅发布到 `rc` 标签（正式版通道为 `next`，不动 `latest` 与 `dsh-*` 线标签）。
## 4.17.5 (2026-12-19)

**滑条外观三维组合 · RS-4 主题轴 + mosaic 粒子墙主题 · 正式版（`next` 通道）**

- 汇总 rc.0：`EffortSlider` 新增 `theme` 轴（缺省 `radiation`），按 `THEMES[theme]` 渲染 Track 与 rAF 画师并在根节点挂 `data-theme`；未知/未上线主题经 `resolveTheme` 回退 `radiation` 不抛错；`model-panel` 从 `sliderAppearanceOf(tlSnapshot.value).sliderTheme` 下发。新增 `mosaic` 主题：4px 像素格点阵粒子墙（canvas，右密左散、档位越高点亮格越多越亮/越满、最高档叠加扫掠光束；reduced-motion 冻结静态帧），样式表按 `data-theme="mosaic"` 作用域注入。
- 验证：typecheck 0、lint 0、vitest 37 文件 595 例全过、bdd:check 53/53、test:shadow 53、build 0（`lib/client.js` 984,529 B）、check:version ok；farm `0.3.0-rc.2` 冒烟（`sliderTheme: mosaic`）通过：`data-theme="mosaic"`、`.dsh-tl-mosaic-canvas` 161×24、`.dsh-tl-mosaic-grid` 存在、无 radiation flare/fill、无 `[data-effect-layer]`、控制台无异常，截图 `rs4-mosaic-*.png`。
- 按 `next` 通道发布：`next`=4.17.5，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.5-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-4 主题轴 + mosaic 粒子墙主题**

- feat(effort-slider): `EffortSlider` 新增 `theme` prop（缺省 `radiation`），按主题注册表 `THEMES` 解析 Track 与 rAF 画师、根节点挂 `data-theme`；未知/未上线主题回退 `radiation` 不抛错；`model-panel` 从 `sliderAppearanceOf(tlSnapshot.value).sliderTheme` 下发。
- feat(effort-slider): 新增 `themes/mosaic.tsx`（canvas 粒子墙：4px 像素格点阵右密左散，档位越高点亮格越多越亮/越满，最高档叠加扫掠光束；样式表按 `data-theme="mosaic"` 作用域注入，reduced-motion 冻结为静态帧）；`themes/index.ts` 注册 `mosaic` 并导出 `resolveTheme`。
- 测试：`tests/effort-slider-appearance.spec.tsx` 新增主题注册 / 各主题 effect=none 渲染 / mosaic 节点与 `drawMosaic` 行为断言（595 例全过）。
- 验证：typecheck 0、lint 0、vitest 37 文件 595 例、bdd:check 53/53、test:shadow 53、build 0（`lib/client.js` 984,529 B）、check:version ok。
- 本 rc 仅发布到 `rc` 标签（正式版通道为 `next`，不动 `latest` 与 `dsh-*` 线标签）。
## 4.17.4 (2026-12-19)

**滑条外观三维组合 · RS-3 runner 滑块上线（资产 + auto 匹配 + block 回退）· 正式版（`next` 通道）**

- 汇总 rc.0：新增 9 个 16 帧家族 runner 模块（`src/client/effort-slider/runners/*.ts`，67×92/帧 palette PNG ≤45 KB，`deepseek` 复用 8 帧 whale strip）与生成脚本 `tools/effort-runners.py`；`runners/match.ts` 九家族匹配 + provider 映射；`thumbs.ts` `resolveThumb`（`auto` 匹配→未知 `block`；`block` 28px 圆角方块回退；10 runner 可显式指定，`deepseek-winter` 仅显式）；`EffortSlider` 改 `thumb: ThumbSpec`、根节点 `data-thumb`、runner 独立关键帧/拖动加速/reduced-motion 冻结；`model-panel` 从 `tlSnapshot.sliderThumb` 经 `resolveThumb` 下发。
- 行为变更：默认 `sliderThumb=auto`，非 DeepSeek 线由白圆 knob 变为家族 runner；可用 `sliderThumb: block` 回退方块滑块；DeepSeek 线默认保持 8 帧鲸鱼娘 runner。
- 验证：typecheck 0、lint 0、vitest 37 文件 591 例全过、bdd:check 52/52、test:shadow 52/52、build 0（`lib/client.js` 978,599 B）、check:version ok；farm 0.3.0-rc.2 冒烟 auto/block/openai 三组通过，截图与断言见 findings。
- 按 `next` 通道发布：`next`=4.17.4，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.4-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-3 runner 滑块上线（资产 + auto 匹配 + block 回退）**

- feat(assets): 新增 `tools/effort-runners.py` 与 9 个 16 帧家族 runner 模块（`src/client/effort-slider/runners/*.ts`，67×92/帧 palette PNG，单张 PNG 31,480–39,155 B ≤45 KB）；`deepseek` 复用既有 8 帧 `whale-mascot.ts`。
- feat(effort-slider): `runners/match.ts` 移植九家族令牌与 provider 映射（`matchModelFamily`）；`thumbs.ts` `resolveThumb`：`auto` 按模型家族匹配、未知→`block`；`block` 强制 28px 圆角方块回退（对 DeepSeek 同样生效）；10 个 runner 均可显式指定（`deepseek-winter` 仅显式）。
- feat(effort-slider): `EffortSlider` 改 `thumb: ThumbSpec`，根节点新增 `data-thumb`（runner id 或 `block`），runner 节点 `dsh-tl-runner-<id>` 按各自 frames/帧宽生成 `steps(frames)` 关键帧、拖动 0.42s 加速、`prefers-reduced-motion` 冻结；`model-panel` 从 `tlSnapshot` 的 `sliderThumb` 经 `resolveThumb` 下发。
- 行为变更：`sliderThumb` 默认 `auto`，非 DeepSeek 线由白圆 knob 变为对应家族 runner；可用 `sliderThumb: block` 回退方块滑块；DeepSeek 线默认仍为 8 帧鲸鱼娘 runner。
- 测试：`tests/effort-slider-match.spec.ts` 15 例、`tests/effort-slider-appearance.spec.tsx` 11 例（资产表/样式表/resolveThumb/10 runner 渲染/block/auto 接入/sliderAppearanceOf）。
- 验证：typecheck 0、lint 0、vitest 37 文件/591 例全过、bdd:check 52/52、test:shadow 52/52、build 0（`lib/client.js` 978,599 B）、check:version ok。
- 本 rc 仅发布到 `rc` 标签（正式版通道为 `next`，不动 `latest` 与 `dsh-*` 线标签）。
## 4.17.3 (2026-12-19)

**滑条外观三维组合 · RS-2 外观模型 + host 配置（未接线）· 正式版（`next` 通道）**

- 汇总 rc.0：新增共享外观模型 `src/slider-appearance.ts`（4 主题 / 4 特效 / 10 家族 runner / 12 滑块 + `normalizeAppearance()` 未知值回落）与 `dsh-thinking-levels` host 配置三个 `.volatile()` 字段 `sliderTheme` / `sliderEffect` / `sliderThumb`（默认 `radiation / none / auto`）。默认值不改变现有行为，三字段尚未接入客户端渲染。
- 验证：typecheck 0、lint 0、vitest 35 文件 565 例全过、bdd:check 39/39、test:shadow 39/39、build 0（`lib/client.js` 538,344 B）、check:version ok；farm `0.3.0-rc.2` 冒烟：装上 4.17.3-rc.0 默认 UI 与 4.17.2 一致（`[role=slider][data-theme=radiation]`、197×74、鲸鱼娘 runner、`[data-effect-layer]` 不存在），临时写入 `sliderTheme: neon` / `sliderEffect: stardust` / `sliderThumb: block` 重启后宿主接受、正常加载、启动日志无 schema 警告、控制台无异常。
- 按 `next` 通道发布：`next`=4.17.3，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.3-rc.0 (2026-12-19)

**滑条外观三维组合 · RS-2 外观模型 + host 配置（未接线）**

- feat(appearance): 新增 `src/slider-appearance.ts` 共享外观模型：`SLIDER_THEMES`（radiation / mosaic / neon / harness）、`SLIDER_EFFECTS`（none / stardust / nova / aurora）、`RUNNER_IDS`（10 个模型家族）、`SLIDER_THUMBS`（auto / block + 10 个家族）、`DEFAULT_APPEARANCE = { sliderTheme: 'radiation', sliderEffect: 'none', sliderThumb: 'auto' }`、`normalizeAppearance()` 逐轴校验、未知值回落默认。
- feat(config): 新增三个 `.volatile()` 外观配置字段 `sliderTheme` / `sliderEffect` / `sliderThumb`（`ThinkingLevelsConfig` / `Config` / legacy 面 / `DEFAULT_CONFIG` / `LiveConfig` / `resolveLiveConfig` 六处联动），默认值保持 `radiation / none / auto`，不改变现有行为；尚未接入客户端渲染。
- 测试：新增 `tests/slider-appearance.spec.ts`（7 例，含 4×4×12=192 合法组合直通）；`tests/config.spec.ts` 扩至 17 例（默认值、volatile、legacy 非 volatile、非法值被 schema 拒绝）；BDD 镜像 39 个。
- 验证：typecheck 0、lint 0、vitest 35 文件 565 例全过、bdd:check 39/39、test:shadow 39/39、build 0（`lib/client.js` 538,344 B）、check:version ok。
- 本 rc 仅发布到 `rc` 标签（正式版通道为 `next`，不动 `latest` 与 `dsh-*` 线标签）。

## 4.17.2 (2026-12-19)

**滑条外观三维组合（主题 × 特效 × 滑块）· RS-1 纯搬家稳定版**

- 本版把 `src/client/effort-slider.tsx` 拆分为 `src/client/effort-slider/` 目录（`index.tsx` 宿主 + `geometry.ts` + `themes/types.ts` + `themes/radiation.tsx` 默认主题 + `themes/index.ts` 注册表），默认外观（8 帧鲸鱼娘 + 辐射轨道 + 浅/深色轨道样式）与 4.17.1 一致，模型可见行为零变化；根节点新增 `data-theme` 供后续主题轴使用。
- BDD 影子镜像 34 → 38（新增 effort-slider 目录五镜像，删除旧单文件镜像）；`tests/gap-client-a.spec.tsx` 补轨道几何、主题注册表与轨道 DOM 断言。
- 验证：typecheck 0、lint 0、vitest 34 文件 553 例全过、bdd:check 38/38、test:shadow 38/38、build 0（`lib/client.js` 538,344 B）、check:version ok。
- 正式版按新的 `next` 通道发布：`next`=4.17.2，`latest` 保持 4.17.1，`dsh-*` 线标签不随之移动，GitHub Release 不设 Latest 徽标。
## 4.17.2-rc.0 (2026-12-19)

**滑条外观三维组合（主题 × 特效 × 滑块）· RS-1 纯搬家**

- refactor(effort-slider): 把 672 行的 `src/client/effort-slider.tsx` 拆成 `src/client/effort-slider/` 目录：`index.tsx`（指针/键盘状态机与宿主渲染）、`geometry.ts`（几何常量与 `at()` 定位）、`themes/types.ts`（`SliderTheme` 契约：`id/css/Track/draw?/animate`）、`themes/radiation.tsx`（原 `EFFECT_CSS` + `drawRadiation` + 轨道 DOM 原样迁移，默认主题 `radiation`）、`themes/index.ts`（`THEMES` 注册表 + 一次性 `<style>` 注入）。`EffortSlider` props 暂未改（仍是 `mascot: boolean`），模型可见行为与 4.17.1 一致；根节点新增 `data-theme="radiation"` 供后续主题轴使用。
- test(bdd): 重建 BDD manifest（34 → 38 镜像），删除旧 `effort-slider.feature`，新增 `effort-slider/geometry|index|themes/*` 镜像；`tests/gap-client-a.spec.tsx` 更新 import 并补轨道几何/主题注册表/轨道 DOM 断言。
- 验证：typecheck 0、lint 0、vitest 34 文件 553 例通过（0 skip/0 fail）、bdd:check 38/38、test:shadow 38/38、build 0（`lib/client.js` 538,339 B）、check:version ok。
- 本 rc 仅发布到 `rc` 标签（正式版通道为 `next`，不动 `latest` 与 `dsh-*` 线标签）。
## 4.17.1 (2026-12-19)

- fix(model-panel): add the opt-out `contextRing` setting (default on) beside the model trigger; turning it off stops rendering the plugin ring and leaves the host's built-in context indicator as the only readout. Also wrap the row and let the trigger shrink so the ring no longer covers the Send button in narrow composers (issue #16).

## 4.17.0 (2026-12-18)

- feat(sampling): the sampling block now has six boxes — `repetition_penalty` (1–2) and `presence_penalty` (0–2) were added as the transport's baseline / floor, written in the whole `llm-openai-completions.sampling` row. Editing another knob and applying either preset keep both penalty keys; all ten dictionaries carry the two labels and the updated floor hint.

## 4.16.1 (2026-12-16)

- 宿主 0.3.0-rc.2：7 条 host peer 枚举尾部补 `0.3.0-rc.2`（dsh-api-remotes、dsh-api-session-controller、dsh-client-locale、dsh-client-ui-model-selection、dsh-client-ui-renderer、dsh-client-ui-settings、dsh-client-ui-slots）。

## 4.16.0 (2026-12-15)

**BDD 影子镜像与 TDD 缺口覆盖转入正式线**

- 4.16.0 稳定版：把 rc.0–rc.20 的全部 BDD/TDD/lint 成果转为正式线（34 镜像与清单、锚点测试、客户端缺口补测、`bdd:check`/`test:shadow` 门禁、CRLF 归一化）。
- 相对 4.15.1 新增：`scripts/gen-bdd-shadow.mjs`、`scripts/bdd-shadow.json`、`scripts/test-shadow.mjs` 与 allow 清单、`tests/bdd-anchors.spec.ts`、`tests/gap-client-a/b.spec.tsx`；CI 与 release 在 typecheck/lint/test 后强制跑 bdd 两项门禁。
- 模型可见行为与 4.15.1 一致（无功能改动），`engines.dsh` 仍为 `>=0.1.0-rc.8 <0.4.0-0`。
- 验证：typecheck/lint/vitest 519 例/bdd:check 34:34/test:shadow 34:34/build 全 0。

## 4.16.0-rc.20 (2026-12-15)

**CRLF 归一化：镜像指纹与检出换行解耦**

- `normalizeForHash` 在取 `@bdd-hash` 前把 CRLF 归一成 LF；生成器与锚点测试同步改动，检出换行不再影响指纹。
- 按新规则重算 8 个 CRLF 源文件的镜像指纹（其余 12 个已在 rc.16 按提交字节对齐，无变化）；`tests/bdd-anchors.spec.ts` 的 hash pin 随之更新。
- 模型可见行为不变；此后任何检出（Windows CRLF / Linux LF）跑 `bdd:check` 与锚点测试结果一致。
- 验证：bdd:check 34/34 up to date、test:shadow 34/34 referenced、锚点 4 条断言全绿、typecheck/lint/build 全 0。

## 4.16.0-rc.19 (2026-12-15)

**BDD/TDD 接线：bdd:check 与 test:shadow 进入发布门禁**

- 接线：`scripts/test-shadow.mjs` + `scripts/test-shadow.allow.json` 入库，`package.json` 增 `bdd:gen`/`bdd:check`/`test:shadow` 三条脚本并把 `bdd` 纳入发布文件清单。
- CI 门禁：`ci.yml` 与 `release.yml` 在 typecheck/lint/test 之后强制跑 `bdd:check` 与 `test:shadow`（34 镜像与 34 源 1:1、未引用清单为空）。
- 模型可见行为不变；从本版起镜像漂移或未引用源文件都会让发布链变红。
- 验证：bdd:check 34/34 up to date、test:shadow 34/34 referenced、vitest 全绿、typecheck/lint/build 全 0。

## 4.16.0-rc.18 (2026-12-15)

**客户端缺口补测 B：未引用客户端文件的其余批**

- 新增 `tests/gap-client-b.spec.tsx`：补齐剩余未被测试引用的客户端文件断言，未引用清单清空。
- 仅测试面新增，运行时代码与模型可见行为不变。
- 验证：vitest 全绿（含锚点测试）；typecheck/lint/build 全 0。

## 4.16.0-rc.17 (2026-12-15)

**客户端缺口补测 A：未引用客户端文件的前半批**

- 新增 `tests/gap-client-a.spec.tsx`：为未被任何测试引用的客户端文件补上前半批行为断言。
- 仅测试面新增，运行时代码与模型可见行为不变。
- 验证：vitest 全绿（含锚点测试）；typecheck/lint/build 全 0。

## 4.16.0-rc.16 (2026-12-15)

**BDD 锚点测试：清单 1:1、镜像头合法性与哈希一致**

- 新增 `tests/bdd-anchors.spec.ts`：清单与 srcRoots 1:1、镜像头格式合法、`@bdd-hash` 与源码指纹一致、无孤儿镜像（4 条断言）。
- 同版修正 12 个 LF 源文件的镜像指纹：改为按提交字节（LF）取哈希，Windows 检出与 CI 检出不再分叉（此前 rc.1–rc.15 的镜像按本地 CRLF 算了哈希）。
- 从本版起锚点测试随 `npm test` 逐版运行且必须绿；模型可见行为不变。
- 验证：vitest 519 例全绿（含 4 条锚点断言）；typecheck/lint/build 全 0。

## 4.16.0-rc.15 (2026-12-15)

**BDD 镜像批 15/15：3 个源文件的影子镜像**

- 批 15/15：`src/takeover-sync.ts`、`src/thinking-level.ts`、`src/tui-command.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.14 (2026-12-15)

**BDD 镜像批 14/15：3 个源文件的影子镜像**

- 批 14/15：`src/session-events.ts`、`src/settings-read.ts`、`src/strict-step-schedule.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.13 (2026-12-15)

**BDD 镜像批 13/15：3 个源文件的影子镜像**

- 批 13/15：`src/model-effort-catalog.ts`、`src/plugin-records.ts`、`src/price-catalog.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.12 (2026-12-15)

**BDD 镜像批 12/15：3 个源文件的影子镜像**

- 批 12/15：`src/client/whale-mascot.ts`、`src/context-window.ts`、`src/index.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.11 (2026-12-15)

**BDD 镜像批 11/15：2 个源文件的影子镜像**

- 批 11/15：`src/client/subagent-limits-row.tsx`、`src/client/team-mode-row.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.10 (2026-12-15)

**BDD 镜像批 10/15：2 个源文件的影子镜像**

- 批 10/15：`src/client/scope-face.ts`、`src/client/star-row-copy.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.9 (2026-12-15)

**BDD 镜像批 9/15：2 个源文件的影子镜像**

- 批 9/15：`src/client/projection-value.ts`、`src/client/sampling-ui.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.8 (2026-12-15)

**BDD 镜像批 8/15：2 个源文件的影子镜像**

- 批 8/15：`src/client/locales.ts`、`src/client/model-panel.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.7 (2026-12-15)

**BDD 镜像批 7/15：2 个源文件的影子镜像**

- 批 7/15：`src/client/guide.tsx`、`src/client/index.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.6 (2026-12-15)

**BDD 镜像批 6/15：2 个源文件的影子镜像**

- 批 6/15：`src/client/family-tab.tsx`、`src/client/guide-steps.ts` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.5 (2026-12-15)

**BDD 镜像批 5/15：2 个源文件的影子镜像**

- 批 5/15：`src/client/effort-sync.ts`、`src/client/effort-trace.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.4 (2026-12-15)

**BDD 镜像批 4/15：2 个源文件的影子镜像**

- 批 4/15：`src/client/effort-slider.tsx`、`src/client/effort-sync-ui.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.3 (2026-12-15)

**BDD 镜像批 3/15：2 个源文件的影子镜像**

- 批 3/15：`src/client/compaction-policy.ts`、`src/client/context-ring.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.2 (2026-12-15)

**BDD 镜像批 2/15：2 个源文件的影子镜像**

- 批 2/15：`src/client/card.tsx`、`src/client/compaction-policy-ui.tsx` 生成对应的 `bdd/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.1 (2026-12-15)

**BDD 镜像批 1/15：排期与计费投影的影子镜像**

- 批 1/15：`src/auto-schedule-projection.ts`、`src/billing-projection.ts` 生成 `bdd/src/*.feature` 影子镜像（导出锚点 + 源码指纹头）。
- 运行时行为不变；`bdd:check` 仍未接线（34 个镜像齐后由 rc.19 一次接入）。
- 验证：本批 `--src` 重生成 `git diff --exit-code` 为空；typecheck/lint/test/build 全 0。

## 4.16.0-rc.0 (2026-12-15)

**发布链重拆起点：BDD 影子生成器与 34 项清单先行落地，不改运行时行为。**

- 新增 `scripts/gen-bdd-shadow.mjs`（Gherkin 影子生成/校验/按源生成）与 `scripts/bdd-shadow.json`（34 个源文件的完整清单，`expect.files/mirrors`=34）。本版只有生成器与清单，镜像文件按后续批次逐版加入，`bdd:check` 尚未接线。
- 运行时行为与 4.15.1 相同：模型可见能力无变化，`engines.dsh` 仍是 `>=0.1.0-rc.8 <0.4.0-0`。
- 验证：`npm run typecheck`、`npm run lint`、`npm test`、`npm run build` 全 0。

## 4.15.0 (2026-12-14)

**接管模型菜单页脚新增「子智能体限制」行：最大递归深度与子智能体并行数量上限，紧跟智能体团队协作行之下。**

- 位置：插件自己重画的 `ModelPanel` 固定页脚里，`TeamModeRow` 之后（不动宿主仓）。左右两等分数字格：左「最大递归深度」、右「子智能体并行数量上限」，各显示当前生效值。
- 交互：点任一数字格在下方展开滑条（互斥，再点收起）；深度 0–5、并行 1–16（设置页仍可填更大值）；拖动只改本地草稿，`pointerup` 或范围键 `keyup` 才提交一次 `ConfigForm.set`（带宿主修订栅栏）；失败走面板 toast 并回滚到权威快照；存量越界值原样显示、展开只钳制滑条不写回。
- 通道：`subagent` 命名空间经现有 `configForms` 世代腰读取（`scopeOf('subagent')`），Host 未服务该命名空间（`status !== 'ready'` 或有效整数缺失）时整行不渲染。
- 文案：10 语补齐 `subagentMaxDepth` / `subagentMaxActive` / `saveFailed` 三键；样式只用 `var(--dsw-*)` 内联令牌。
- 验证：`npm run typecheck` 0、`npm run lint` 0、vitest 31 文件 515 例全绿（新增 `tests/subagent-limits-row.spec.tsx` 13 例 + `tests/model-panel.spec.tsx` 3 例 + `tests/settings-seat.spec.ts` 接线断言）；`deepseek-harness` 工作树零改动。

## 4.14.4 (2026-12-14)

**重打 4.14.4：4.14.3 的 tag CI 因 lockfile 未随 peer 声明重生而红。**

- pnpm-lock.yaml 随放宽后的 7 条枚举 peer（追加 0.3.0-rc.1、上界 <0.4.0-0）重生成：CI 的 pnpm install --frozen-lockfile 不再报 ERR_PNPM_OUTDATED_LOCKFILE。
- 代码与声明面与 4.14.3 一致（插件记录通道先探分仓包 @deepseek-ai/dsh-session-store 再退回旧包）。
- 验证：pnpm install --frozen-lockfile --lockfile-only 退 0；version-guard --check 退 0。

## 4.14.3 (2026-12-13)

**插件记录通道在 0.3 线上重新可用：先探分仓包再退回旧包。**

- src/plugin-records.ts 的 loadAppendPluginRecord 改为依次尝试 @deepseek-ai/dsh-session-store → @deepseek-ai/dsh-session，命中即缓存。
- 两条都缺时仍走原 unavailable — scheduler writes stay unmarked 分支，不新抛。
- 声明面：engines 抬到 <0.4.0-0，7 条枚举 peer 追加 0.3.0-rc.1，manifest 同抬。
- 验证：候选表只留 dsh-session → prefers the split store package 断言红（expected false to be true）；还原 8 passed。

## Unreleased

## 4.14.2 (2026-12-13)

**模型界面接管面板底部接入「智能体团队协作」开关：官方 `agent-team` 摘要行的那套行为，现在在接管弹窗里原地可用。**

- 根因（F1）：接管换成自己的 ModelPanel 后，官方模型弹窗里的一切都消失了，包括宿主 `ui-agent-team` 注入的团队协作行——用户开了接管就得关掉接管才能开关团队。官方行不能直接复用：插件不允许跨插件值导入（bundle 纯度闸），而官方组件依赖的 primitives 根包在受支持宿主线上是 stub。
- 做法（F2/F3）：只重绘行为，不重绘实现依赖——状态读会话 `agentTeam` 投影的 `enabled`，拨动调用 `remote.agentTeams.setEnabled(sessionId, enabled)`。为此把写入面单独捕获在一条 `['remote','remote.agentTeams']` 的 deferred inject 上（**不能**并进模型座位的依赖集：缺这个服务时座位会整个不注册，就是 4.4.1 踩过的坑），再包成一个永不抛错的稳定闭包交给面板。
- 位置：弹窗内滚动模型列表**之外**的固定页脚（错误 banner 之上）。关闭保护沿用官方的判定（`modelSelection.lastUsed !== null`），但确认态改成**行内**替换整行（同文案 + 取消/确认）——接管弹窗是普通绝对定位 div，没有 primitives Modal 可用。
- 可用范围（F6 能力门）：纯能力探测、不写版本号分支。拿不到 `useProjection`（宿主没有 `ui-session` 客户端半）或 `useProjection('agentTeam')` 为 `undefined`（`agent-team` 行未加载/被 `disabled`）→ 整行隐藏，弹窗与此前一致；只有根会话出现该行，子会话（addressed 或列表里 `origin === 'subagent'`）整行不渲染。
- 验证：新增 `tests/team-mode-row.spec.tsx` 16 例（隐藏两路 / 三钩子全缺 / 投影缺席 / `remote` 在而投影缺 / `{enabled:false}` 仍渲染 / on-off 文案 / 拨开参数 / 直关 / 确认取消 / 确认关闭 / `modelSelection` 缺席直拨 / 失败可重试 / locked）；`tests/model-panel.spec.tsx` 增面板级顺序与降级用例；`tests/settings-seat.spec.ts` 增接线断言（inject 返回值含 `team`、转发到 stub、无服务时座位仍注册）。反向自证四处（确认态分支 / listed 子会话判定 / team face 的 ref 读取 / `agentTeam` 投影门）逐一删掉后对应断言变红、还原复绿。
- 10 语文案新增 9 键（`panel.team.*`），语义对齐官方 `mode.*` / `disable.*`；README.md / README.zh.md 同步。

**修 team 开关看不清：浅色面板上轨道与描边都接近底色，开关位置和开/关状态要靠猜。**

- 根因：关闭态轨道用 `--dsw-alias-bg-layer-1`、描边用 `border-l2`，在浅色主题的弹窗底（同样是 layer-1 一族）上几乎同色；滑块是纯白 14px 圆点，没有阴影，落在近白底上等于隐形。只靠 `aria-checked` 与颜色传达状态，视觉上不可读。
- 修法：关闭态轨道改 `--dsw-alias-bg-layer-3` + `border-l3` 描边 + 内阴影（凹槽感），开启态保持 `state-business-primary`；轨道 34×18 → 36×20，滑块 16px 并加投影；轨道左侧新增**行内文本态**（开/关，开启时用 business-primary 着色），不再只靠颜色；`locked`/写入中时整控件降到 0.45 透明度，避免和可点状态混淆。
- 验证：`tests/team-mode-row.spec.tsx` 增 3 例（`data-team-state` 文本态、`data-team-switch` 轨道态、locked 时 `opacity: 0.45`），全部 19 例绿；`npm run typecheck`、`npm run build`（`lib/client.js` 517.78 kB）通过。

## 4.14.1 (2026-12-12)

**修复深色主题下设置面下拉菜单弹层仍是白底黑字：插件冻结了宿主的 `color-scheme`。**

- 根因：`controlStyle` 在模块作用域算了一次 `colorScheme: 'dark' | 'light'`（按 `document.body` 背景亮度猜测）并永久冻结。宿主 `ui-layout` 的 ThemePresenter 本来就在每次主题变更时把解析后的方案写到 `document.documentElement.style.colorScheme`，原生 `<select>` 弹层会自动跟随；插件这层覆盖反而在用户切换主题或换皮肤后继续用启动时的旧值，于是弹层与卡片撕裂。
- 修法：删掉 `controlColorScheme` 常量与 `colorScheme` 内联样式，把配色交还宿主根 `color-scheme`（逐 tag 验证 0.1.0-rc.8 / 0.1.5-rc.1 / 0.1.6-alpha.2 / 0.1.7-rc.2 / 0.2.2-rc.5 都有这行）。不再需要订阅主题事件。
- 附带：`controlStyle` / `wireInputStyle`（`sampling-ui.tsx` 同处）把首选 token 从 `--dsw-alias-bg-surface` 换成 `--dsw-alias-bg-layer-3`。前者在**任何**受支持宿主版本里都没有定义，所以控件一直渲染的是插件自己的回退色（`wireInputStyle` 的回退还是 `#fff`，深色下直接刷白）；后者逐 tag 验证存在且带深浅两套值。
- 新增 `tests/card-gate.spec.tsx` 两条断言：渲染出的 `<select>` 内联样式不含 `colorScheme`；底色引用 `bg-layer-3` 且不含 `bg-surface` / `#fff`。两条都做过回退变红的反向验证。

## 4.14.0 (2026-12-07)

**模型能力面板新增「采样参数」分区：temperature / top_p / top_k / min_p 可在界面上直接改，写进接管传输层的 `sampling` 表。**

- 背景：`dsh-llm-openai-completions` 0.4.14 起支持按路由钉采样参数，但只能手改 `cordis.patch.yml`。而实测的坏端点（NVFP4 量化 + 投机解码的 vLLM，`temp ≥ 0.15` 即输出坍缩到几字符）恰恰是用户最需要在界面上改的一种——主对话路径从不发 `temperature`，网关就回落到自己的默认 1.0。
- 新增 `src/client/sampling-ui.tsx`：每个模型行展开后四格输入（temperature / top_p / top_k / min_p），写 `llm-openai-completions.sampling` 的 `provider/model` 键；带「贪心」与「保留随机性」两个预设（后者为 `temperature: 0.7 + minP: 0.05`，实测唯一能救回随机性的组合）。
- **`0` 是合法值**：空输入框表示「不发送」，字面 `0`（贪心 / `top_k: 0` / `min_p: 0`）原样保留。任何真值判定都会把贪心悄悄变回坏路径，所以解析一律按空串与数字分开判，并有断言锁死。
- 清空最后一格会**删除该行条目**而不是写 `{}`：空条目会遮蔽传输层本会继承的 provider 级兜底值。
- 只在路由「第三方接管」开启时可用；未接管时禁用并说明原因（采样只在接管 dispatch 内注入）。行内无自身条目时，占位符显示继承的 provider 级值。
- `topK` 在 `openai-responses` 协议、`minP` 在 `openai-responses`/`anthropic-messages` 上由传输层按协议丢弃，提示文字已写明「这不是写入失败」。
- 10 语文案新增 13 个键；新增 `tests/sampling-ui.spec.tsx` 20 例（`0` 保真 / 精确键优先 / 清空删行 / 超范围拒绝 / 未接管禁用 / 预设）。

## 4.13.3 (2026-11-28)

**档位库对齐厂商真实档位：DeepSeek 只留三档+off，新增小米 MiMo（仅开关），并给逐模型加「按建议自动设置」。**

- `deepseek-v4` 族档位表由七档收为 `off/low/high/max`。依据：V4 系列只把 high、max 当真实档位（传入 low/medium 映射为 high，xhigh 映射为 max），V4.1 也是 low/high/max；此前的 `minimal/medium/xhigh` 让自动调度拿到两个**效果完全相同**的档位，也让四档模型看起来像七档模型。V4.1 在思考模式下额外接受 1–100 的 `reasoning_effort` 整数刻度，已写进族备注（模型 id 无法区分 V4/V4.1，故写在族级）。
- 新增 `xiaomi-mimo` 族（`mimo`/`xiaomi` 提供方 + `mimo*` 模型）：MiMo 2.5/2.6（含非 Pro）不接受 `reasoning_effort`，只有思考开/关，按 `toggleOnly` 处理，同步与建议都不写档位。
- 新增 `suggestedEffortsFor(provider, model)`（纯逻辑）：卡片「按建议自动设置」按钮与一键同步共用同一个大脑。拒绝原因分四种——`unrecognized` / `low-confidence` / `toggle-only` / `no-effort`，UI 各自给一句话，而不是一个模糊的灰按钮。
- 首屏「一键同步档位」分区改为「已掌握的模型档位」网格：每族一行，显示真实档位（或无档位/仅开关），悬停给出备注与来源；日期取自 `CATALOG_RETRIEVED`（不再在两处各写一份）。
- 10 语文案新增 11 个键（建议按钮/四种拒绝原因/档位库表头）。

## 4.13.2 (2026-11-27)

**模型面板去掉档位族徽标；族档位表不再把厂商族级档位套到单个模型上。**

- 删除模型选择面板每一行的只读「档位族」徽标（`familyBadgeText` / `familyBadgeStyle`）。该徽标把**厂商族**的档位清单贴在**单个模型**行上，既挤占模型行（与窗口 chip 换行），又与模型实际档位不符：DeepSeek-V4.1-Flash 只声明 `off/low/high/xhigh`，徽标却按 V4 族表列全七档。族级档位表仍完整保留在「设置 → 一键同步档位」分区（那里本来就是族级语义）。
- `src/client/effort-sync.ts`：`planSync` 的覆盖写入改为**只收窄不扩张**——模型已声明 `reasoningEfforts` 时，族档位表按声明的键集合取交集，档位名（wire 拼写）仍取目录表，因此拼错的档位会被纠正，但**模型没声明的档位不会被写进配置**（此前一键同步会把 4.1-Flash 写成七档）。
- 新增 2 条守卫测试：族表七档 + 模型声明四档 → 只写四档；声明拼写错误 → 拼写被纠正、键集合不变。

## 4.13.0 (2026-11-27)

**按模型配置上下文压缩阈值（写 `dsh-compaction-basic` 官方 `modelPolicies` 面）。**

- 新增 `src/client/compaction-policy.ts`（纯逻辑，可单测）：`planCompactionPolicies` 读当前 `modelPolicies` + 用户草稿 → mutate ops；校验 `0<ratio<1` 且 `retainRatio<thresholdRatio`，违反即返回可读错误、不静默裁剪。
- UI「压缩阈值」分区逐模型两列（触发/保留），**只在宿主配置含 `modelPolicies` 键时渲染**（能力探测）。只写被编辑的模型，**不动 `auto` 总开关与全局比值**，绝不调 `compactRegion()` 私有方法。
- 写回经既有 configForms 句柄，按 mutate/set 双路径 + 写后读回自检。

## 4.12.0 (2026-11-27)

**子 agent 档位可单独设定（A 分支：能力探测 `agent.options.subagentDepth`）。**

- Spike 代码级确证：宿主 `AgentOptions.subagentDepth`（`const runtime = agent.options.subagentDepth`）为运行时判别位，>0 即委派子 agent；故 `agent/pre-step`/`agent/request` 覆盖子 agent。`agent/created` 仍不存在。
- 新增 `Config.subagentLevel`（含 `inherit` 默认，`.volatile()` 热生效）；strict 与 legacy 两条档位消费点经 `pickAgentLevel` 选择父/子档。宿主未暴露 `subagentDepth` 时 `agentIsSubagent` 恒 false，行为与 4.11.0 逐字一致（降级安全）。

## 4.11.0 (2026-11-27)

**Auto 引入确定性失败信号，并把 clamp 方向改为向下。**

- `session-events.ts` 新增 `failureSignalOf`（与 `toolSampleOf` 同一 `tool/call` 线形状）：同参工具连续失败 ≥2 次计一组，`turn/end` 的 `reason.kind==='error'` 置 `turnErrored`；只看最近 `FAILURE_LOOKBACK` 条。
- `scheduleEffort` 有失败证据时**不低于 `high`**，`repeatFailures>=2 && allowUpgrade` 升 `max`；无失败证据行为不变。
- `clampToEfforts` 的 auto 分支从「向上夹到最高思考档」改为「夹到不高于目标的最高支持档」（与厂商回退语义一致）；手动选档仍是不支持即剥离。**注：这是刻意的行为变更，旧「向上夹」断言已随之更新。**

## 4.10.0 (2026-11-27)

**一键同步档位：预览 → 确认 → 写回 `reasoningEfforts`。**

- 新增 `src/client/effort-sync.ts`（纯逻辑）：`planSync` 逐模型给出族/现状/将写入/跳过原因（`declared`/`host-managed`/`unrecognized`/`low-confidence`/`no-wire`）；`opsOf` 按 provider 分批。
- 设置卡「模型档位」分区（`effort-sync-ui.tsx`）：族分组表 + 逐模型预览 + 全部同步 / □覆盖已存在 + 写后自检。**默认只填未声明者**，官方 `llm-deepseek` 路由不写；每批独立成败。

## 4.9.0 (2026-11-27)

**内置主流模型档位库（9 族），模型行加只读族徽标。**

- 新增 `src/model-effort-catalog.ts`（纯函数、零依赖、可单测）：`matchEffortFamily`/`resolveTier`/`reasoningEffortsOf`，覆盖 OpenAI/Claude/Gemini4/Gemini3/DeepSeek/Grok/Qwen-effort/Qwen-toggle/GLM-Kimi-MiniMax，每条带 `source.url`+`retrievedAt`，未核实标 `confidence:'low'` 且不出建议值。
- 模型行只读族徽标 + 建议档位（`model-panel.tsx` 的 `familyBadgeText`）；未识别显「未识别」灰字，`confidence:'low'` 只显族名。此节点**不写任何配置**。

## 4.8.0 (2026-11-27)

**八种语言真正可选：经 `LocaleRuntime.addLanguage` 动态注册。**

- 新增 `LOCALE_PACKS` 常量（9 项，各语自称 label，`fallback:'en'`）；`ctx.effect` 里**先** `addLanguage` **再** `register`，全部能力探测 + 单条 `try/catch` 隔离。宿主无 `addLanguage` 时退回 zh/en 且不发错。
- 删除 README 里「插件自己无法扩展语言列表 / 需 fork」的错误说法（宿主早已支持外部 locale 注册）。

## 4.7.6 (2026-11-26)

**设置卡底栏 Star 快车道：★ 直接打开仓库页（不再只静默收起），隐藏独立成 ×。**

- 新增 `src/client/star-row-copy.ts`（由 `_tools/star-row/sync.mjs` 从 kit 真源生成，禁手改）：GitHub 图标 + owner/repo 链接 ｜ 求星话术 ｜ ★ CTA ｜ × 隐藏。
- **修 S 档旧缺陷**：点 ★ 此前写成 `starDismiss()`，与「别打扰我」合流，仓库页一次都没打开过。现在 ★ 走锚点 click 打开 `REPO_URL`（不写 dismissed），× 才写 `dsh.star.<ns>.dismissed=1` 并收话术与两钮；链接段永留。
- 真源 `STAR:EXTENDED` 段单源维护，A/L 档副本由 sync 整段剥除，已发布 A/L 仓零 diff。
- 文案 10 语按 `documentElement.lang` 前缀自选，不依赖宿主 locale 服务；样式只走 `--dsw-alias-*` 令牌与 `currentColor`，零硬色。
- 契约测试改写：旧断言「点 ★ 只收话术」本身把缺陷锁成了契约，改为「★ 打开仓库页且不写 dismissed / × 才隐藏」。

## 4.7.5 (2026-11-26)

**显式声明对 `dsh-llm-openai-completions` 的可选 peer 依赖，并把关系写进描述最前。**

- `package.json` 新增可选 peer `dsh-llm-openai-completions`（宽松区间 `>=0.4.4`，**不钉死具体版本**，`peerDependenciesMeta.optional: true`）——与 `dsh-prime-memory` 对 `@deepseek-ai/dsh-llm` 的可选 peer 同一层级：这是「第三方接管」真正落地的 LLM 传输层，未安装时该开关无传输可驱动、能力自动降级而不报错。
- 描述（`package.json` / `dsh.plugin.json`）在最前讲清三层关系：本插件的「第三方接管」开关驱动 `dsh-llm-openai-completions` 传输（三种线协议 openai-completions / openai-responses / anthropic）；不装该传输时自定义网关的兼容修复仍走官方 `llm-pi-ai` compat 面。
- 十个语言的 README 顶部旧横幅（v0.7.0-beta.1「短路退役 · 不再依赖 · 保持卸载」）与新事实冲突，统一改为「可选传输依赖」口径：短路退役仅指兼容修复路径，“第三方接管”仍需该传输（可选 peer）。

## 4.7.4 (2026-11-26)

**修 4.7.3 的清单版本号漏改（`dsh.plugin.json` 仍写 4.7.2）。**

- 4.7.3 发布时只把 `package.json` 改到 4.7.3，`dsh.plugin.json` 的 `version` 留在 4.7.2，两处不一致——`release` workflow 的「版本对齐」门禁当场打红（`dsh.plugin.json 的 4.7.2 与 4.7.3 不一致`）。功能无影响（star 快车道代码与 4.7.3 逐字相同），但清单是宿主的读入口，必须三方一致。
- 本版两处同为 4.7.4；`npm deprecate dsh-thinking-levels@4.7.3` 指向本版。发版前先把版本号在本仓三处（`package.json` / `dsh.plugin.json` / tag）对齐再 publish，这条已写回下方 4.7.3 条目顶部作警示。

## 4.7.3 (2026-11-26)

> ⚠️ 本版 `dsh.plugin.json` 的 `version` 漏改为 4.7.2，请用 4.7.4。

**设置卡底栏新增常驻 Star 快车道（panel-star-row S 档）。**

- `src/client/card.tsx` 的 `ThinkingLevelsCard` 卡根容器末尾（`ModelCapabilities` / `DeepSeekContextSection` 之后、卡片闭合前）挂一行常驻条：GitHub 单色 SVG + `drscrewdriver/dsh-thinking-levels` 链接（新标签页、`rel=noreferrer`）+ 一句工程化求星话术 + `★ 留颗 Star` 钮。
- 行本体是生成副本 `src/client/star-row-copy.ts`（真源 `mine-dsh-plugins/_tools/star-row/starRow.ts`，`sync.mjs --check` 把漂移）；副本内嵌 10 语按 `<html lang>` 前缀自选，认不出回落 en。
- 关闭语义：点钮只收起话术与钮（`localStorage` 键 `dsh.star.thinking-levels.dismissed`），**仓库链接永留**；不弹窗、不打断表单。
- `star-row-copy.ts` 登记进本仓 locale 守卫白名单（`tests/_locale-baseline.json`）——C-ui 0 / A-pair 0 棘轮原地不动。
- 行为契约 `tests/star-row.test.ts`（4 例：渲染/链接属性/十语切换/关闭后只剩链接）；全量 369 passed。

## 4.7.2 (2026-11-26)

- style(guide)：「重新查看引导」按钮化为描边胶囊（`guide-kit` sync 产物对齐），跳过标记与三步正文未动。

## 4.7.1 (2026-11-25)

- feat(guide): 「重新查看引导」入口从卡底移到卡顶（`GuidePanel` 之前），与其他八个接了统一引导的插件同形态。跳过标记与三步正文逐字未动（`dsh.guide.thinking-levels.skipped`）。

## 4.7.0 (2026-11-24)

- **新增首次使用引导（3 步）**：设置卡顶部三步——按难度挑档位（简单问答降 low、复杂任务抬 high，默认自动就够用）、允许上浮（别一上来钉死 max，贵且慢）、圆环读数怎么看。底部恒定重开入口；Skip 与「开始使用」都写 `dsh.guide.thinking-levels.skipped`。
- **引导十语外壳**：七个外壳词自带 zh·en·ja·ko·fr·de·it·ru·es·pt，按 `<html lang>` 取词、认不出落 en；步骤正文 zh/en，其余语种回退 en。
- **上下文圆环文案全部搬进字典**：`context-ring.tsx` 此前用 `lang ? zh : en` 内联双语（ru/es 见中文），现收进 `ring.*` 组（29 键 ×10 语），并顺带统一该文件行尾为 LF（HEAD 本就是 LF，工作树漂成 CRLF 制造了整文件假 diff）。
- **附带语言守卫棘轮**：硬编码 CJK 计数只降不升，引导两文件按设计登记白名单。
- **全量**：365 tests / 365 pass。

## Unreleased

- **配色加深：方向色改用固定语义色，降档从琥珀改红。** 之前两处都用主题令牌（`--dsw-alias-state-success-primary` / `-warn-*`），问题有两个：一是这些令牌是为大面积背景调的柔和色，落在 18px 圆环和一个字形上就发灰；二是琥珀色配绿箭头读起来像「警告」，而降档其实只是相反方向，不该是警告色。
  - 方向色：升档 `#18a058`、降档 `#d03050`（红）、起始 `#2b6cb0`、持平沿用弱化灰。方向是固定语义，不跟主题走。
  - 归属色：`scheduler` 用最饱和的 `#0e9f6e`（已知写入者里证据最硬的一档，就该最醒目）、`auto` `#18a058`、`manual` `#2b6cb0`、`unknown` `#d48806`（琥珀，需要留意）。
  - 圆环加重：描边 1px→1.5px、字形 11px→12px 且 700 字重——半透明行底上原来箭头几乎看不见，「往哪边动」读不出来。

- **插件调度现在能真正打标记了（`scheduler` 归属）。** 上一版把无法归属的档位诚实标成「未记录」，但那是「说不清」，不是「说清了」。这次用宿主正式开放的机制把它坐实：
  - 机制：`@deepseek-ai/dsh-session` 的 `appendPluginRecord(session, type, data)` 可写入 `ignorable` 的 `plugin:` 记录——不进模型可见面、fork/resume 随日志保留、不认识的读者跳过而不是拒读。插件每次自写档位后追加一条 `plugin:dsh-thinking-levels/scheduler-write`，投影见到标记就把**下一条** `request/header` 归因为 `scheduler`。
  - 归属优先级：`scheduler`（有标记，证据）> `manual`（记录值 == 本次档位）> `auto` > `default` > `unknown`（无标记且对不上，退路）。标记只声明「是谁写的」，档位永远取自实际发出的 header——不会伪造。
  - 软耦合：宿主包用**变量化说明符的动态 import** 取用（字面量会让它变成硬编译依赖，而这 API 在旧线上不存在）；一切失败——包不可解析、session 不可追加、payload 被拒、logger 抛异常——都解析成 `false`，绝不 reject，因为调用点在一轮对话中间。首次写入探针打一行日志，标明通道 ready / unavailable，避免「静默没标记」和「调度器没写过」无法区分。
  - 视图：新增 `trace.intent.scheduler`（10 语），用成功色而非警示色——它和 `manual` 都是「已知写入者」，「未记录」才是警示。
  - `stateVersion` 5→6（state 新增 `pendingSchedulerWrite`，仅宿主侧，不进 wire）。
  - 测试 +19（标记消费与一次性、跨档位不伪造、foreign record 忽略、wire 不外泄、软耦合四类降级、logger 抛异常不 reject、payload 严格归一化、渲染与汇总）。

- **修复归属造假：档位变化不再一律标「手动」，并全程记录 provider/model。** 现场取证（会话 `7f321902`）：`model/selection` 事件只有 **1 条**（high），而 `request/header` 有 **30 条**、high/low 交替。旧规则是「会话里记录的档位不是 auto ⇒ 每次请求都算 manual」，于是 29 次插件自己的调度全被标成「手动」——那是个伪命题：0.2.2+ 严格线上本插件自己就是 `model/selection` 的写入者，而 `agent.model.select()` 的写入**不进日志**（宿主只在用户主动选择时 append）。
  - 归属改为四值、且以「相等」而非「存在」为判据（`attributionOf`）：记录值 == 本次档位 → `manual`；记录值是 `auto` → `auto`；无任何记录 → `default`；**有记录但对不上 → `unknown`（未记录）**。同一份真实数据：旧规则 30×manual，新规则 15×manual + 15×unknown。
  - 视图面：`unknown` 用中性警示色并带解释性 tooltip（说明严格线写入不进日志），绝不与 `manual` 同色——把它染成决策色就是第二次说谎。汇总条新增「N 未记录」计数。
  - **provider/model 全程记录**：`request/header.config.provider/model` 每个请求都带，此前被丢弃，导致轨迹说不清「这档位发给了哪个模型」。现在折叠进 `lastProvider`/`lastModel`/`modelSwitches`，并给每段 run 打上 `provider`/`model`；同一档位跨模型切换会**拆段**（`foldTrace` 把 route 纳入 run 身份），否则切换会被抹平。视图面每段显示 `provider/model` 徽标，汇总条显示切换次数。
  - `stateVersion` 4→5（state 形状变更）。冷读自动重建，无迁移负担。

- **Effort 轨迹页与「权限审批记录」对齐呈现，并补上 turn/step 位置坐标。** 此前只有一列裸文本（`手动 low`），既看不出是第几轮第几步变的，也没有变化方向的视觉提示；同一条标签栏里的两个页签长得像两个产品。
  - 呈现：标题 + 副标题、汇总条（请求数 / 段数 / auto 段数 / 峰值档位）、每段一张卡片——圆环字形（↑升 / ↓降 / =持平 / •起始）走左侧连线轨，档位用等宽字，意图色标（auto 绿、降档琥珀、持平/起始中性），`× N` 次数徽标，右侧对齐的墙钟时间；全部走 `--dsw-alias-*` 设计令牌与 perm-gate 同款圆角/间距/字号。
  - 位置：`tlAutoSchedule` 新增 `turn` / `step` 折叠（`turn/start`、`step/start`），每段首条请求记下 `T{轮}·S{步}` 与 `time`；`stateVersion` 3→4。历史会话冷读自动重建，无迁移负担。
  - 归属诚实化：页脚常驻提示——0.2.2 起宿主禁止在请求阶段改档位，本插件（严格线）自己会写 `model/selection` 提前一步排程，故「手动」只表示日志最后一笔选择是具体档位，未必是人为点击。这条不写清楚，页签会公然说谎（截图里 auto 摆动被标成「手动」）。

- **修复：投影缺少 `wire`，浏览器侧永远读不到（Effort 轨迹恒为空态）。** 宿主只在 unit 声明了 `wire` 时才把投影送到客户端——`snapshot()` / `cachedSnapshot()` 均 `continue` 于 `def.wire === undefined`（`packages/session/session-projection/src/index.ts`，「Omit for host-only units」）。`tlAutoSchedule` 自 4.5.0 起一直没有 `wire`，于是它是 host-only：`traceOf`（轨迹页签）和 `lastEffectiveOf`（chip 的 issue #11 修复）在真实宿主上全是死读——投影里明明有数据，界面恒渲染空态。`tlCacheBilling` 从一开始就有 `wire`，所以计费卡看得见。
  - 新增 `wire: { viewSchema, view }`：视图只带客户端要渲染的三项（`userEffort` / `lastEffective` / `trace`），`samples` 留在宿主侧（只供调度器读）。
  - 视图带单槽内容 memo：`tool/call` 只增长 `samples`，客户端相关字段没变时复用同一对象身份，`Object.is` 闸门保持关闭——否则每个工具调用都会唤醒每个订阅端（长会话上千次）。
  - 该次只加 `wire`，`stateVersion` 未动；随后位置坐标（turn/step/time）进来才升到 4。
  - 测试 +4（wire 存在性与 schema 校验、samples-only 变更不换身份、同一状态重复读复用、畸形载荷被拒）。

- **修复：投影 face 的读取按 settings 句柄形状解包，读取恒为 `undefined`。** 宿主 `ProjectionValueStore` 的 face 是 `getSnapshot: () => rows.get(key)?.value`，返回的就是**投影状态本身**（`packages/api/session-controller/src/client/sessions/projection-store.ts` 的 `channel()`；宿主内部消费者都是直接强转，如 `faceOf('permissions').getSnapshot() as PermissionSelection`）。`effort-trace.tsx` 与 `index.ts` 却按 `{ status, value }` 的设置句柄形状取 `.value`——那套形状属于 `configForms` / `settingsScope`（`card.tsx` / `model-panel.tsx` 里的 `.value` 是对的）。两套 API 混淆，结果同样是空态。
  - 新增 `src/client/projection-value.ts`：`projectionValueOf()` **正向识别裸状态**（`trace` / `lastEffective` / `userEffort` / `samples` 任一命中即是），包装形状永远不会被误认成状态，反之亦然；同时兼容旧的 `{ value }` 包裹（老宿主 / 测试替身）。
  - 测试替身此前写成与错误实现**同一个**错形状，所以 316 例全绿而读取是死的——这正是本次「假全绿」的成因；替身已改为真实宿主形态，并补两条回归（裸状态必读出、旧包裹仍兼容）。

## 4.6.0

- **新增 `Config.simpleToolsRegex`：简单工具 regex 名单（issue #12）。** 第三方工具家族（如 dsh-ops 的 `ops_*`）可一条 `^ops_.*` 整族进白名单，不再逐个枚举。每条按原生 JavaScript regex 编译（`i` flag、**不自动加锚点**，建议自写 `^`），与字面量名单并存、进同一 ratio 统计；编译失败的条目跳过并告警一次（配置变更粒度，非每请求）。
  - **双面匹配**：regex 与字面量名单统一测完整工具名与剥 `ops_` 后的裸名两面——regex 路径的硬前提（裸名无 `ops_` 前缀，`ops_.*` 对裸名永不命中），顺带修复字面量条目 `ops_bash` 式写法「因剥前缀而永不命中」的隐性坑（行为修复：此前无效的命名空间字面量现在生效）。
  - **内置表语义不动**：`SIMPLE_TOOL_RE` 仍只测裸名（issue #8 契约）；`shell`/`pwsh`/`cmd`/`sh`（terminal 插件）与 `ops_shell` 剥前缀路径逐字不变。
  - **调度双 gate 不动**：simpleRatio 的 `argsSize < HEAVY_ARGS` 二道门与升档面（heaviest args → max）独立驱动——家族级白名单只作用于降档面的 ratio 统计，最坏后果是档位偏好偏一档（会话内自愈），不会把重调用拉进低档、也不会把轻会话推上 max。
  - 实现：`SimpleToolMatcher` 统一分类器替代链路上的裸 `RegExp`；`planStrictStep`/`resolveEffortInjection`/`decideEffort` 加 `extraSimpleRegex` 输入。新增 9 例（家族命中/双面修复/无效跳过+告警/双 gate/终端适配），全量 314/314。

## 4.5.0

- **新增「Effort 轨迹」标签页（conversation.view）**：会话时间线旁以 run-length 时间线展示本会话每次请求实际发出的档位——`↑ auto max ×1` / `= auto high ×12` / `↓ auto low ×3` 式标签，↑/↓/= 为相对上一 run 的升降（escalation 序，复用 effort slider 的显示序表），最新在前。issue #11 的延伸：chip 只回答「最后一发是什么」，标签页回答「一路是怎么变过来的」。
  - 数据面：`tlAutoSchedule` 投影新增 `trace` 环（run-length 折叠 `{level, intent, count}`，`TRACE_MAX=64`），由与 `lastEffective` 相同的 `request/header` 事件折叠；intent 取折叠时刻的会话显式选择（auto / manual / 配置默认=中性）。`stateVersion` 2→3——投影是日志的纯折叠，冷读自动重建历史会话的轨迹，无迁移负担。
  - 无档位 header（非推理模型 / 被剥离）不进轨迹、隐式结束当前 run；语义与 `lastEffective=null` 路径保持一致。
  - 客户端面：`conversation.view` 槽位注册（perm-gate history 同款模式），读取与 chip 同一条投影 face 路径，无 HTTP feed；投影缺失 / trace 为空渲染空态，宿主未声明该槽位时 generator inject 永不触发（无标签页=诚实降级）。调度器零接触，chip 行为逐字不变。
  - locale：10 语补 `trace.label` / `trace.empty` / `trace.intent.auto` / `trace.intent.manual`。
  - 测试：投影折叠 + 轨迹组件两份 spec（20 例），全量 305/305。

## 4.4.20

- **connect 类插件兼容矩阵（issue #10 后续收口，无 src/ 变更）。** 普查四家 connect/聚合插件当日版本的 adapter 形态——`@dmh2002/dsh-connect-qoder` 1.27.1 / `dsh-connect-trae` 4.18.5 / `dsh-connect-workbuddy` 5.30.0（dingminhua，ES class + 自有默认档广告）、`dsh-our-free-model`（Ebony-Vinyl，plain class + prepareCall 内部直调 this.resolveModel）——全部为普通对象形态、无 Proxy/freeze、不回读 `llm.adapters`，4.4.18 的 registry-entry facade 方案零返工成立。
- 新增 `tests/adapter-matrix.spec.ts`（28 例）：六形态（hub write-through Proxy / vision-router 只读 Proxy / connect class / 内调 class / frozen / getter-only）× 四行为（不写第三方对象 / 不递归 / 八成员透传 + this 绑定 / 幂等不套娃）表驱动全绿；handle.replace 拓扑瞬态用例锁死收敛（重挂裸 adapter → `adapters-updated` 重包，`Object.is` 同一 facade）；混合流用例锁死 our-free-model 式「重注册新实例 + 连续 emit」不套娃。全量回归 285/285。
- README 新增「Third-party adapter compatibility」契约段，面向 connect 插件作者写明三承诺：永不写入第三方对象 / 只替换注册表条目 / 每 inner adapter 单一 facade 幂等标记。

## 4.4.19

- **修复 issue #11：选中 auto 时界面看不到实际生效档位。** 报告人观察到「选 Auto 后请求仍以 high 发出，`lastUsed` 一直是 high、`pending` 一直是 auto」。核实结论：auto 不上送**是设计**（它是 scheduler sentinel，请求期由 `decideEffort` 按工具采样窗口解析成具体档位，有降档行为），`lastUsed`/`pending` 是宿主 `modelSelection` 投影的固有语义（`lastUsed` 每次 `request/header` 被重写、`pending` 匹配 header 提交后清空，二者都不承载用户意图 —— 见 `auto-schedule-projection.ts` 模块注释）。**真正的缺陷是显示**：`tlAutoSchedule` 投影新增 `lastEffective` 字段，折叠已提交的 `request/header` 中的 effective effort（宿主在 `dsh-llm` 里把解析结果写进该事件），选择器 chip 据此显示 `Auto → high`。
  - 为什么不能复用 `directory.current.reasoningEffort`：宿主从 `modelSelection.next`（**下一步**要用的选择，即用户意图）派生它（`dsh-client-ui-model-selection/src/client/directory.ts:178`），选中 auto 时它永远是 `'auto'`，所以旧的 `→ level` 提示永远不显示。
  - 投影 `stateVersion` 1 → 2（形状变更）；历史会话不受影响 —— 投影是日志的折叠视图，冷读会重新折叠出 `samples`/`userEffort`/`lastEffective`。
  - 降级：投影通道缺失（旧宿主、冷会话）时 `lastEffectiveEffort` 为 `undefined`，chip 退回只显示意图标签，不报错（抛错的 inject 会让整个座位让回官方选择器）。
  - 新增 7 个用例：`request/header` 折叠（正常/缺失/非字符串）、引用稳定性（`Object.is` 门控）、冷读重建、注入面降级。

## 4.4.18

- **修复 issue #10（同时覆盖 #9 的形态）：与第三方 adapter 包装器同开时 `resolveModel` 互递归爆栈 / 改写报错。**
  旧实现把 `adapter.resolveModel = wrapper` 直接写在第三方拥有的 adapter 对象上，遇到两种真实插件即失效：
  - `dsh-providers-hub` 用**只有 `get` 陷阱**的 Proxy 包装 adapter，其 `resolveModel` 包装器虽缓存但**每次调用重读** `target.resolveModel`。我们的赋值穿透 Proxy 写到裸 adapter，于是 hub 包装器调到我们的包装器、我们的包装器又调回它捕获的 hub 包装器 → 无限互递归（`RangeError: Maximum call stack size exceeded`，issue #10）。
  - `dsh-vision-router` 用**只读** Proxy 包装（`getOwnPropertyDescriptor` 一律报 `writable: false`），赋值在严格模式下抛 `TypeError: Cannot redefine property: resolveModel`（issue #9）。
  现改为**替换 `llm.adapters` 的注册表条目**（宿主每次调用都即时 `adapters.get(provider)`，无跨调用缓存，故替换对宿主透明），不再向第三方对象写入任何属性。新门面是普通对象而非 Proxy，八个宿主调用成员（`providerInfo` / `providerRetryPolicy` / `imageRequestPricing` / `imageRequestTarget` / `listModels` / `resolveModel` / `prepareCall` / `stream`）全部透传且 `this` 绑定为原 adapter；同一 adapter 服务多个 provider 时共用一份门面（宿主 `forAdapter` 按身份比较决定 replay state 是否保留）。
  #4 的幂等语义保留（同一 inner adapter 只包一次），Off/On 折叠、`low` 门控、非推理模型不动等行为逐字不变。新增 `tests/adapter-facade.spec.ts`（9 例）覆盖两种 Proxy 形态、透传完整性、`this` 绑定、多 provider 身份一致、重跑不套娃、第三方换新实例后重新包装。

## 4.4.16

- i18n: add Portuguese (pt-BR) locale — runtime dictionary, package metadata and README/INSTALL/CHANGELOG mirrors.
- 终端面（dsh-tui / Desktop 命令面板同源）：/think 终端面（当前档 + 切换默认 dry，--yes 才写）。
4.4.14: auto 档简单工具判定修复（issue #8）+ 可配置追加名单 `Config.simpleTools`。

## [4.4.14] — 2026-11-10 (auto 降档：命名空间剥离 + shell/pwsh 内置 + 可配置追加名单)

### 修复
- **issue #8：auto 档在带命名空间工具名宿主恒降不到 `low`**。`SIMPLE_TOOL_RE` 词首锚定导致 `ops_bash`/`ops_grep`/`ops_read_files` 一律判非简单 → `simpleRatio()` 恒 0 → 恒 `high`。新增 `TOOL_NAMESPACE_RE` 先剥 `ops_` 前缀再判（`ops_` 系 dsh-ops 插件族的工具前缀，非宿主通用包装）。
- **命令工具名缺项**：内置简单工具表补 `shell`/`pwsh`/`cmd`/`sh`（此前仅 `bash`/`terminal`），使以 `shell`/`pwsh` 为命令入口的宿主（dsh-bash-terminal-ts、官方 pwsh）短调用也能降 `low`。

### 新增
- **`Config.simpleTools`（追加名单，volatile 热生效）**：逗号/空格分隔的工具名并入内置匹配，同样先剥 `ops_` 再按词边界判定；设置面在「模型能力」块上方新增文本框；9 语 `card.simpleTools`/`card.simpleToolsHint`。

### 测试
- 新增 5 条：shell/pwsh→low、ops_shell→low、配置追加名→low、ops_web_fetch 经剥离→low、词边界仍守 codebase_reader 判 high。全量 234/234。

4.4.9: per-model PDF input declaration + host enumeration addendum for DSH 0.2.1-rc.4.

## [4.4.9] — 2026-10-28 (模型级 PDF 输入声明 + rc.4 枚举)

### 新增
- **模型能力卡「PDF 输入」勾选**：`toggleModelModality` 模态扩为 `video|audio|pdf`，声明写接管传输层 `extraInputs`（宿主模型行 input 枚举仅 text|image）；勾选后该 `provider/model` 可收 PDF，按上传件渲染原生 OpenAI `file` 内容块；能力行增 PDF 徽章；9 语 `card.capabilities.pdf`。

### 元数据
- `engines.dsh` 与全部 dsh peer 同串追加 `0.2.1-rc.4`（15 档枚举；宿主契约面 rc.3↔rc.4 零 diff，声明式 bump）。

4.4.5: host enumeration addendum for DSH 0.2.1-rc.3 (declaration-only bump; contract plane zero diff).


## [4.4.8] — 2026-10-27 (双清单同串修正)

### Fixed
- 4.4.7 发版时只改了 `package.json`，`dsh.plugin.json` 的 `version` 仍停在 4.4.6（并行会话所写），两份清单不同串。4.4.8 将两份统一到 `4.4.8`；`engines.dsh`、`peerDependencies` 与运行时行为与 4.4.7 完全一致，仅元数据对齐。

## [4.4.7] — 2026-10-27 (auto 档真正生效：采样改投影 + 打断宿主回灌 — issue #6)

### Fixed
- `auto` 档不再恒落 `low`。工具采样原先读 `agent.session.events`，而该数组属性只在宿主 0.1.0-rc.8 存在（0.1.2-rc.1 起移除），因此在 14 条支持线中的 13 条上采样恒为 `[]`、`high` / `max` 结构性不可达。现改为注册 `tlAutoSchedule` 投影单元：`apply` 把 `tool/call` 折进容量 8 的环形，宿主侧 `stateOf()` O(1) 读取；首次读会自动 fold 整条内存日志，恢复 / 分叉会话同样完整。宿主已明令禁止新增 `eventAt` / `snapshotEvents` / `ownEvents` 生产调用，故不回绑旧读法。
- `auto` 档不再只在会话首个请求生效。宿主每轮把上一轮 `request/header` 的 `reasoningEffort`（即本插件自己的注入值）当作下一轮种子，旧实现视其为“手动选档”直接透传，档位由此被首轮决定永久锁死。现改为同一投影折入 `model/selection` 事件取会话内的显式选择（该事件唯一生产写点即用户选档命令，插件注入永不写入），种子不再参与手动 / 自动判定 —— 回灌在结构上消失，无需记忆上一轮注入值，resume / fork / 压缩后同样正确。
- 档位来源优先级：会话内显式选择 > 插件配置 `level` > 调度器。
- 0.1.0-rc.8 已知限制：该线注册面无 `stateOf`（旧平面契约），跳过投影注册并继续走 `session.events` 老读法 —— 采样照常，但“回灌”修正不生效。

### Tests
- 215/215：新增投影 reducer、能力门控与 schema 容错用例；`session-events.spec.ts` 改为**诱饵夹具**（同一对象同时提供过期 `events` 数组与投影状态，断言优先取投影），并新增跨四轮会话的回灌仿真（首轮 `low` → 重负载 `max` → 显式选档压住调度）。

## [4.4.5] — 2026-10-21 (toggle fold is openai-completions-only — issue #9)

### Fixed
- A taken-over **Responses / Anthropic** route whose model carries a multi-level `reasoningEfforts` table no longer collapses its effort selector to Off/On. The fold lives in `piAiPosture.thinkingOn`, which previously keyed only on "table present + route in the takeover list"; but the physical reason for the fold (pi-ai rejecting a `reasoning_effort` string outside its fixed seven levels) is a completions-only concern, and on a non-completions route the `supportsReasoningEffort` escape hatch cannot even be written (4.4.4). `piAiPosture` now additionally requires the route's `api` to be `openai-completions` (or absent, pi-ai's default) — the same predicate as the card's `completionsCompatConfigurable`. This single gate fixes both the selector advertisement (`advertiseModelCapability`) and the request-time `toggleOnly` stripping (`capabilityResolver`), so a taken-over Responses route keeps its native `thinkingLevelMap` levels end to end.

### Tests
- 186/186: new `piAiPosture` protocol-gate matrix — Responses/Anthropic taken-over routes do NOT fold, completions (and absent-`api`) routes still DO fold, out-of-takeover Responses never folds, and a completions row declaring `supportsReasoningEffort` is not toggle-only.

## [4.4.4] — 2026-10-21 (compat fields moved out, effort map opened everywhere — issues #7 #8)

### Changed
- The two openai-completions-only switches (`支持 think effort` / `思考格式`) are no longer RENDERED on other protocols — they used to be shown greyed with a long note. They now appear only when the model is **declared a thinking model** AND the route speaks `openai-completions`; everywhere else they are absent from the DOM. Thinking itself stays live on every protocol (protocol-neutral `reasoningEfforts`).
- The **per-level wire editor is no longer trapped in completions** (issue #8). It edits `reasoningEfforts` — the table the host turns into pi-ai's `thinkingLevelMap`, which every protocol reads (Anthropic thinking budget, Responses reasoning effort, completions reasoning_effort string). A thinking model now opens the grid on any protocol; only the completions toggle-style guard (needs `支持 think effort` before offering effort levels) still applies there.
- `toggleEffortCapable` refuses a non-completions entry outright, so no code path can write the field where the host would reject it.

### Fixed
- `applyDraft` used to auto-write `compat.supportsReasoningEffort: true` whenever a non-toggle level was ticked. On a Responses/Anthropic route that field makes the host **reject the WHOLE providers payload** — one tick and the entire save was lost. The side effect is now completions-only, so editing levels outside completions is safe.

### Added
- Leftover audit (`staleThinkingCompatFields`) + one-click cleanup (`stripThinkingCompat`): a model row still carrying `thinkingFormat` / `supportsReasoningEffort` from an older version (or a hand-edited `cordis.yml`) now shows which fields block the next write, with a per-row and a card-wide sweep. Sibling compat fields survive; an emptied `compat` object is deleted rather than left as `{}`.

### Tests
- 180/180: the issue-#7 render matrix (absent vs present by protocol × thinking), the issue-#8 grid-on-every-protocol matrix, the write-recorder bomb regression (mutation-verified: removing the guard fails it), the audit, and the strip writer's sibling/empty-object cases.

## [4.4.3] — 2026-10-21 (thinking stays configurable on every protocol — issue #6)

### Fixed
- Capability card: the 思考 (thinking) checkbox is selectable again on every wire protocol, not only openai-completions. It writes the protocol-neutral `reasoningEfforts` (host llm-pi-ai → `reasoning: true` + `thinkingLevelMap`, which pi-ai maps natively per protocol), so the prerequisite the effort selector needs is back on Responses/Anthropic routes too.
- A non-completions thinking declaration no longer carries the completions-only `thinkingFormat` along: the qwen format autofill is skipped there (a model-level write of it made the host reject the WHOLE providers payload), and `off` keeps a real wire token (`none`) so the Off level stays selectable instead of being marked unsupported by pi-ai.
- `thinkingFormat` / 支持 think effort remain gated to openai-completions — those two ARE completions-only compat fields — and the card note now says exactly that instead of claiming thinking itself is unconfigurable.
- Host-side compat sync: an explicitly non-completions `api` is no longer treated as a custom openai-completions gateway (the baseURL heuristic applies only when no protocol is named), so the auto-sync cannot write completions-only compat into a Responses/Anthropic route.

### Tests
- 168/168: new `writeThinkingRow` protocol matrix (completions / responses / anthropic), the 4.4.x alias, and the sync gateway guard.

## [4.4.2] — 2026-10-19 (card toggles, visible explainer — user feedback)

- The settings-card checkboxes (启用 / 接管主控 / 允许降档 / 允许升档 / 模型界面接管) are now optimistic horizontal pill toggles — click flips instantly, a refused write rolls back.
- The 模型界面接管 row gained a VISIBLE explainer under the row (previously tooltip-only): what ON replaces, what OFF keeps, and that the auto mask still arrives either way.

## [4.4.1] — 2026-10-19 (takeoverUi seat watchdog — desktop field report)

- Fixed: `takeoverUi` now applies live, no reload. The 4.4.0 gate read the settings mirror once at seat-inject time; on the real desktop host the model-seat callback can fire BEFORE the settings channel binds or the mirror folds, so with the switch on the panel never seated (and the official popup stayed with no context chips). Seating is now a watchdog re-evaluated whenever the settings waist binds or any settings change lands: flipping the switch seats the ModelPanel — flipping back returns the shipped ModelSelect — immediately.
- Card: the takeoverUi row is an optimistic horizontal pill toggle (flips on click, rolls back on a refused write).

## [4.4.0] — 2026-10-19 (issue batch: #2 #3 #4 #5)

### Fixed
- Capability card (#2): providers whose `api` is not `openai-completions` (openai-responses family, anthropic-messages …) now grey out the Thinking / Supports-effort / thinkingFormat controls with an explanatory note instead of failing the whole providers write with a generic `card.writeError` — the host's Responses compat gate never offers those model-level fields.
- Load cost (#4): the `resolveModel` advertisement is idempotent again — repeated `llm/adapters-updated` used to STACK wrappers, each replaying a full settings readout (O(models × wrappers) on the model page). The readout is generation-cached (invalidated on settings commits) and the takeover mirror re-check only runs for namespaces that can move the judgment. Note: the 4.3.0 projection stateVersion bump keeps a ONE-TIME history re-fold on the first load after upgrading.
- Effort chip (#5): with the level set to `auto` the panel chip keeps showing **Auto** and demotes the step's resolved level to a secondary `→ <level>` hint, instead of being overwritten by the scheduler's wire value.

### Added
- `takeoverUi` setting (default OFF, #3/#4): the composer keeps the official model popup — native search and loading, and the `auto` mask still arrives through the server-side advertisement; official-model context editing lives on the settings card while it is OFF. Flip it ON to restore the ModelPanel takeover. Reload the page after changing.
- ModelPanel popup search (#3): shown past four models, mirroring the shipped selector's rule.

## 4.3.3 (2026-10-18)

- 计价目录化上线：price-catalog 41 条（国内 30 CNY 峰谷/平价 + 海外 11 USD：Claude 4 官方页一手、GPT 4/Gemini 3 Copilot 计费文档×公告交叉核实），注入型号按目录实价入账、目录外走 estimate 典型价兜底并标「未校准·仅供参考」（免费档调用=按标准价折算的花费/白嫖额度感知）。
- 凭证入账 stateVersion 2→3；设置卡目录外定价五档选择器（9 语）；CATALOG_VERSION 1→2；golden 150/150 绿。

## 4.3.2 (2026-10-18)

- hosts: 追加 0.2.1-rc.2 声明面枚举（宿主 peer 逐包 npm 实测 rc.2 在版；不触 ctx.web provider 与 model.label 槽，代码零改动，纯元数据发版；农场 rc.2 格挂账待命）

All notable changes to `dsh-thinking-levels` are documented here.

- [English changelog](./CHANGELOG.md)
- [日本語 changelog](./CHANGELOG.ja.md)
- [한국어 changelog](./CHANGELOG.ko.md)
- [Changelog en français](./CHANGELOG.fr.md)
- [Changelog em português](./CHANGELOG.pt.md)
- [Changelog auf Deutsch](./CHANGELOG.de.md)
- [Changelog in italiano](./CHANGELOG.it.md)
- [Список изменений на русском](./CHANGELOG.ru.md)
- [Changelog en español](./CHANGELOG.es.md)

## [4.3.1] — 2026-10-17 (host enumeration: +0.2.1-rc.1)

### Fixed
- `engines.dsh` and the seven `@deepseek-ai/dsh-*` peers append `|| 0.2.1-rc.1` (exact 12-term enumeration, no ranges or carets), so the host compatibility gate accepts DSH `0.2.1-rc.1`.
- `dsh.plugin.json` `engines.dsh` carries the same 12-term enumeration — the gate only reads `package.json`, but the two lists must not diverge.
- devDependencies `@deepseek-ai/dsh-client-*` moved 0.2.0-rc.1 → 0.2.1-rc.1; build and the full suite (140 tests) verified against the target line.
- README compatibility statements (en/zh/ja/ko/de/es/fr/it/ru) synced to the enumeration. No behaviour change in this release.

## [4.3.0] — 2026-10-17

### Added
