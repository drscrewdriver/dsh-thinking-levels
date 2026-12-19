window.__ModuleLoader__.load({
	id: "dsh-thinking-levels",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react = require("react");
		let react_jsx_runtime = require("react/jsx-runtime");
		//#region src/client/locales.ts
		/** `thinking-levels` client dictionaries (zh / en / ja / ko / fr / de / it / ru / es / pt). */
		/** Dictionary namespace owned by this plugin. */
		const NS = "thinking-levels";
		/** Simplified Chinese dictionary (the key-set source of truth). */
		const zh = {
			"card.title": "思考档位",
			"family.title": "起子插件设置",
			"card.description": "在模型选择器中可选 Auto（mask）：按工具调用历史自动在 low / high / max 间调度后提交 API。此处配置默认档位、调度边界与模型能力（档位 → 网关线上值映射）。",
			"card.level": "默认档位",
			"card.level.off": "off — 关闭思考（仅手动，永不自动选择）",
			"card.level.on": "on — 开启思考（仅 toggle 型模型；只发 enable_thinking，不发 effort）",
			"card.level.minimal": "minimal — 最低（极轻任务）",
			"card.level.low": "low — 低（简单任务，廉价轮保持廉价）",
			"card.level.medium": "medium — 中",
			"card.level.high": "high — 高（官方默认）",
			"card.level.xhigh": "xhigh — 特高",
			"card.level.max": "max — 最大（重任务）",
			"card.level.auto": "auto — 按工具历史自动调度（默认）",
			"card.subagentLevel": "子 agent 档位",
			"card.subagentLevel.inherit": "继承父会话",
			"card.subagentLevelHint": "为被委派的子 agent 单独指定档位；选「继承父会话」时子 agent 沿用上面的默认档位。宿主未暴露 agent.options.subagentDepth 时此项无效（全部按父档）。",
			"card.enabled": "启用",
			"card.allowDowngrade": "允许降档（auto 可降至 low）",
			"card.allowUpgrade": "允许升档（auto 可升至 max）",
			"card.defaultPricing": "目录外定价",
			"card.simpleTools": "简单工具白名单（auto 降档判定）",
			"card.simpleToolsHint": "逗号或空格分隔的工具名，追加进内置的「廉价确定性工具」判定（如 shell、pwsh、web_fetch）。auto 档据此把仅由这类短小调用构成的步骤降到低档；内置已覆盖 bash/terminal/shell/pwsh 等，此处仅补充宿主专有工具名。",
			"card.simpleToolsRegex": "简单工具 regex 名单（auto 降档判定）",
			"card.simpleToolsRegexHint": "每条一个 JavaScript 正则（不自动加锚点，建议自写 ^；大小写不敏感），与上方字面量名单并存、同一统计。匹配同时测完整工具名与剥 ops_ 后的裸名——「^ops_.*」可一次覆盖整个 dsh-ops 家族。编译失败的条目跳过并告警一次。",
			"card.defaultPricingHint": "定价目录未收录的模型（含其他插件接入的网关型号）如何计价；目录内模型始终按自己的目录价。改价只影响后续新账。",
			"card.defaultPricing.estimate": "estimate — 典型价兜底估算（未校准·仅供参考，默认）",
			"card.defaultPricing.cn": "cn — 人民币校准档（目录外仍按典型价估算）",
			"card.defaultPricing.global": "global — 美元校准档（USD 目录补录前目录外仍为估算）",
			"card.defaultPricing.custom": "custom — 自填价（未提供整行价时不计价）",
			"card.defaultPricing.off": "off — 不计价（目录外显示「未计价」）",
			"card.unavailable": "设置命名空间不可用：请确认 dsh-thinking-levels 已装配进 profile。",
			"card.readonly": "只读",
			"card.capabilities": "模型能力（llm-pi-ai 自定义提供方）",
			"card.capabilities.hint": "直接读写 llm-pi-ai 配置：勾选档位并填写发送给网关的线上值（例如 high → ultra）；off 留空表示不发送。视觉决定图片输入；思考开关决定 enable_thinking 置位；thinkingFormat 决定 wire 序列化格式。",
			"card.capabilities.empty": "llm-pi-ai 中没有已配置模型的自定义提供方。请先在「设置 → 模型」添加提供方与模型。",
			"card.capabilities.unavailable": "llm-pi-ai 设置命名空间不可用。",
			"card.capabilities.none": "（无模型）",
			"card.capabilities.search": "搜索模型（名称或 ID）…",
			"card.capabilities.noMatches": "没有匹配的模型",
			"card.capabilities.quickSettings": "一键设置",
			"card.capabilities.presetOfficial": "应用到全部：Off / High / Max（官方 DeepSeek 风格）",
			"card.capabilities.presetGeneric": "应用到全部：Off / Low / Medium / High（通用）",
			"card.capabilities.vendor": "提供方",
			"card.capabilities.developerRole": "网关不支持 developer 角色",
			"card.capabilities.developerRoleHint": "官方兼容开关（dsh ≥ v0.1.0-rc.8）：写入路由级 compat.supportsDeveloperRole: false，系统提示词按 system 角色发送，修复 vLLM / SGLang 等网关的 Unexpected message role 400。取消勾选 = 删除该字段、恢复继承。",
			"card.capabilities.takeover": "第三方接管",
			"card.capabilities.takeoverHint": "勾选后该路由的模型请求改由 dsh-llm-openai-completions 传输层短路发送（多模态真发 + 模态门禁 + 提示词注入），pi-ai 不再参与。写入传输层自身的 providers 名单；取消勾选 = 从名单移除。需已安装该传输层。",
			"card.capabilities.takeoverHintAbsent": "传输层 dsh-llm-openai-completions 未安装——先安装并启用后才能按路由接管。",
			"card.capabilities.expandProvider": "展开提供方",
			"card.capabilities.collapseProvider": "收起提供方",
			"card.capabilities.openModelSettings": "打开模型设置",
			"card.capabilities.closeModelSettings": "收起模型设置",
			"card.capabilities.vision": "视觉模型",
			"card.capabilities.video": "视频输入",
			"card.capabilities.audio": "音频输入",
			"card.capabilities.pdf": "PDF 输入",
			"card.capabilities.mediaHint": "视频/音频声明写入接管传输层的 extraInputs（宿主模型行 input 枚举仅支持 text|image）；仅该路由被接管时生效，勾选后此模型可接收对应内容块，未勾选时遇到即拒绝或按 modalFallback 遮蔽。",
			"card.masterTakeover": "接管主控",
			"card.masterTakeoverHint": "总闸：开启后本开关状态在每次启动时镜像为传输层的 enabled（唯一写入者）。“第三方接管”路由勾只管名单成员、不直接写总闸；主控关闭时勾选路由会自动点亮本开关。",
			"card.capabilities.thinking": "思考模型",
			"card.capabilities.supportsEffort": "支持 think effort",
			"card.capabilities.efforts": "思考档位（勾选后填写线上值）",
			"card.capabilities.wirePlaceholder": "线上值，如 ultra",
			"card.capabilities.offPlaceholder": "留空 = 不发送",
			"card.capabilities.atLeastThinking": "至少需要一个思考档位（off 除外）",
			"card.capabilities.applyLevel": "应用此档位",
			"card.capabilities.restoreDefault": "恢复默认档位",
			"card.capabilities.applySuggested": "按建议自动设置",
			"card.capabilities.appliedSuggested": "已按建议写入档位",
			"card.capabilities.suggestedLevels": "建议档位：%s",
			"card.capabilities.suggestedUnrecognized": "未识别该模型所属档位族",
			"card.capabilities.suggestedLowConfidence": "该族档位未经一手确认，不建议自动写入",
			"card.capabilities.suggestedToggle": "该模型只支持思考开关，没有档位梯度",
			"card.capabilities.suggestedNoEffort": "该模型不支持 reasoning_effort",
			"card.capabilities.unsaved": "未保存",
			"card.capabilities.saveChanges": "保存更改",
			"card.capabilities.saved": "已保存",
			"card.capabilities.thinkingFormat": "思考格式",
			"card.capabilities.thinkingFormat.inherit": "继承",
			"card.capabilities.contextWindow": "上下文窗口上限",
			"card.capabilities.contextCustomPlaceholder": "自定义整数，如 256000",
			"card.capabilities.contextClear": "清除",
			"card.capabilities.contextInteger": "上下文长度必须是整数（2000-1000000）",
			"card.capabilities.contextRange": "上下文长度必须在 2000 到 1000000 之间",
			"card.capabilities.contextHint": "选择预设或输入整数（2000–1000000），写入 llm-pi-ai 供上下文压力/压缩使用，无需重启即对下一请求生效。",
			"card.sampling.title": "采样参数（仅接管路由）",
			"card.sampling.temperature": "温度",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "未设",
			"card.sampling.clear": "清除",
			"card.sampling.invalid": "超出取值范围",
			"card.sampling.hint": "写入接管传输层的 sampling 表，下一请求生效。topK 在 openai-responses 协议不发送，minP 仅在 openai-completions 发送。repetition_penalty / presence_penalty：1.0 / 0.0 = 关闭；配置值是基线，守卫只向上抬；仅 openai-completions 面发送（由传输层按协议丢弃，不是写入失败）。",
			"card.sampling.inactive": "该路由未开启「第三方接管」：采样参数只在接管后注入请求体，这里先禁用。",
			"card.sampling.inherited": "本行未单独配置，沿用提供方级兜底值（占位符显示的就是它）。",
			"card.sampling.presetGreedy": "预设：贪心",
			"card.sampling.presetMinP": "预设：保留随机性",
			"input.context.title": "上下文窗口",
			"input.context.globalHint": "全局生效：作用于所有使用该模型的会话（清除可恢复默认）",
			"input.context.unset": "未设",
			"input.context.custom": "自定义",
			"input.context.noModel": "暂无会话模型",
			"input.context.customPlaceholder": "自定义整数，如 256000",
			"input.context.apply": "应用",
			"input.context.clear": "清除",
			"input.context.integer": "上下文长度必须是整数（2000-1000000）",
			"input.context.range": "上下文长度必须在 2000 到 1000000 之间",
			"model.panel.choose": "选择模型",
			"model.panel.loading": "模型目录加载中…",
			"model.panel.empty": "没有可用模型",
			"model.panel.window": "窗口",
			"model.panel.noTarget": "该模型没有可写的配置项",
			"model.panel.unavailable": "当前会话的模型目录不可用",
			"model.panel.family": "档位族",
			"model.panel.familyUnknown": "未识别",
			"model.panel.suggested": "建议 %f：%e",
			"sync.title": "一键同步档位",
			"sync.note": "档位库数据取于 %d，仅作建议；不覆盖你手写的声明（除非勾选覆盖）。",
			"sync.overwrite": "覆盖已存在",
			"sync.run": "全部同步",
			"sync.empty": "没有可同步的模型",
			"sync.done": "同步完成",
			"sync.error": "部分写入失败",
			"sync.catalog": "已掌握的模型档位（%d 族）",
			"sync.catalog.levels": "档位",
			"sync.catalog.toggle": "仅开关",
			"sync.catalog.none": "不支持 effort",
			"comp.title": "压缩阈值",
			"comp.note": "触发/保留比例（全局默认 %t / %r）。仅写入所选模型的 modelPolicies，不改 auto 总开关。",
			"comp.threshold": "触发",
			"comp.retain": "保留",
			"comp.apply": "应用压缩阈值",
			"skip.declared": "跳过（已存在）",
			"skip.host-managed": "跳过（宿主管理）",
			"skip.unrecognized": "跳过（未识别）",
			"skip.low-confidence": "跳过（未核实）",
			"skip.no-wire": "跳过（无档位映射）",
			"input.effort.title": "思考强度",
			"panel.search.placeholder": "搜索模型…",
			"panel.team.label": "智能体团队协作",
			"panel.team.on": "开",
			"panel.team.off": "关",
			"panel.team.description": "本会话的智能体团队协作",
			"panel.team.failed": "切换失败：",
			"panel.team.disable": "停止团队协作？",
			"panel.team.disableWarning": "停止后本会话不再使用智能体团队。",
			"panel.team.cancel": "取消",
			"panel.team.confirmDisable": "确认停止",
			"subagentMaxDepth": "最大递归深度",
			"subagentMaxActive": "子智能体并行数量上限",
			"saveFailed": "保存失败",
			"card.takeoverUi": "模型界面接管",
			"card.takeoverUiHint": "开启后由本插件重绘输入框的模型选择面板（含每行上下文/档位编辑与搜索）；关闭（默认）保留官方模型弹窗——auto 档位照常出现，搜索与加载由官方界面负责。切换即时生效，无需重载。",
			"card.contextRing": "显示上下文圆环",
			"card.contextRingHint": "开启（默认）时在模型选择器右侧显示本插件的上下文占用圆环；关闭后不再渲染该圆环，改用宿主自带的上下文指示。仅在「模型界面接管」开启时生效。",
			"card.capabilities.apiUnsupported": "该提供方使用非 openai-completions 协议：thinkingFormat / supportsReasoningEffort 是 openai-completions 专属字段，在这里不提供（写入会被宿主整体拒绝）。思考开关照常可用——它写入 protocol 中立的 reasoningEfforts，由宿主 pi-ai 按协议原生映射。",
			"card.capabilities.thinkingNative": "思考开关在所有协议下都可勾选：写入 protocol 中立的 reasoningEfforts，由宿主 pi-ai 按各协议原生映射（Anthropic 思考预算 / Responses reasoning effort）；仅 thinkingFormat / supportsReasoningEffort 为 openai-completions 专属，指明是思考模型且协议为 openai-completions 后才出现。",
			"card.capabilities.staleCompat": "旧版本曾强塞进该模型行的 openai-completions 专属字段",
			"card.capabilities.stripStaleCompat": "清除这些残留字段",
			"card.dsContextTitle": "官方 DeepSeek 模型上下文上限",
			"input.effort.default": "提供方默认",
			"input.effort.reset": "恢复提供方默认",
			"card.capabilities.failed": "保存失败：配置被拒绝或冲突，请检查值。",
			"trace.label": "Effort 轨迹",
			"trace.empty": "本会话还没有已提交的请求档位。",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "手动",
			"trace.title": "Effort 轨迹",
			"trace.subtitle": "本会话每次请求实际发出的档位，连续相同档位折叠为一段（最新在上）。",
			"trace.summary.requests": "次请求",
			"trace.summary.runs": "段",
			"trace.summary.autoRuns": "段由 auto 调度",
			"trace.summary.peak": "峰值",
			"trace.summary.hint": "T=轮次 · S=步",
			"trace.note.attribution": "注：0.2.2 起宿主禁止在请求阶段改档位，本插件（严格线）会自己写 `model/selection` 提前一步排程——因此「手动」标签只表示日志里最后一笔选择是具体档位，未必是人为点击。",
			"trace.intent.default": "默认",
			"trace.intent.unknown": "未记录",
			"trace.intent.scheduler": "插件调度",
			"trace.intent.unknownHint": "本次档位变化在会话日志里没有对应的选择记录（0.2.2+ 严格线由插件自身写 model/selection，这些写入不进日志）",
			"trace.summary.switches": "模型切换",
			"trace.dir.up": "相对上一段升档，共 %n 次请求",
			"trace.dir.down": "相对上一段降档，共 %n 次请求",
			"trace.dir.flat": "档位不变、选中意图变了，共 %n 次请求",
			"trace.dir.start": "本会话首个档位，共 %n 次请求",
			"ring.title": "上下文检查",
			"ring.used": "已用",
			"ring.remaining": "剩余",
			"ring.window": "窗口容量",
			"ring.percent": "占用",
			"ring.system": "系统提示词",
			"ring.tools": "工具定义",
			"ring.messages": "对话消息",
			"ring.warning": "上下文即将用尽——建议压缩上下文或开启新会话。",
			"ring.aria": "上下文已用 %n",
			"ring.unset": "本轮尚未产生用量",
			"ring.billing": "缓存账单",
			"ring.bill.step": "当前步",
			"ring.bill.turn": "当前轮",
			"ring.bill.session": "会话累计",
			"ring.bill.cacheRead": "缓存命中",
			"ring.bill.cacheMiss": "缓存未命中",
			"ring.bill.output": "输出",
			"ring.bill.fullMiss": "完全失效",
			"ring.bill.rounds": "步",
			"ring.bill.peak": "峰价",
			"ring.bill.offPeak": "谷价",
			"ring.bill.flat": "平价",
			"ring.bill.unpriced": "未计价",
			"ring.bill.custom": "自填价计价",
			"ring.bill.pricedAs": "按 %n 计价",
			"ring.bill.priced": "按目录价计价",
			"ring.bill.estimate": "目录外估算价",
			"ring.bill.uncalibrated": "未校准·仅供参考"
		};
		/** English dictionary (keys mirror zh). */
		const en = {
			"card.title": "Thinking Levels",
			"family.title": "Qizi Plugin Settings",
			"card.description": "Pick Auto in the model selector: the plugin schedules low / high / max per tool round before submitting the API effort. Here you configure the default level, scheduler bounds, and per-model capabilities (level → gateway wire value mapping).",
			"card.level": "Default level",
			"card.level.off": "off — disable thinking (manual only, never auto-picked)",
			"card.level.on": "on — enable thinking (toggle-only models only; sends enable_thinking, never an effort)",
			"card.level.minimal": "minimal — least (very light tasks)",
			"card.level.low": "low — cheap rounds stay cheap",
			"card.level.medium": "medium — medium",
			"card.level.high": "high — the official default",
			"card.level.xhigh": "xhigh — extra high",
			"card.level.max": "max — heavy work",
			"card.level.auto": "auto — schedule from tool history (default)",
			"card.subagentLevel": "Subagent tier",
			"card.subagentLevel.inherit": "Inherit parent",
			"card.subagentLevelHint": "A separate tier for delegated subagents; \"Inherit parent\" keeps the default level above. Inert on hosts that do not expose agent.options.subagentDepth.",
			"card.enabled": "Enabled",
			"card.allowDowngrade": "Allow downgrade (auto may drop to low)",
			"card.allowUpgrade": "Allow upgrade (auto may lift to max)",
			"card.defaultPricing": "Off-catalog pricing",
			"card.simpleTools": "Simple-tool allowlist (auto downgrade)",
			"card.simpleToolsHint": "Comma- or space-separated tool names added to the built-in \"cheap and deterministic tool\" set (e.g. shell, pwsh, web_fetch). In auto, a step made only of these short calls drops to low. The built-in set already covers bash/terminal/shell/pwsh; use this for host-specific names.",
			"card.simpleToolsRegex": "Simple-tool regex list (auto downgrade)",
			"card.simpleToolsRegexHint": "One JavaScript regex per entry (no auto-anchoring — write your own ^; case-insensitive), alongside the literal list above and counted in the same ratio. Patterns match BOTH the full tool name and the ops_-stripped bare name, so \"^ops_.*\" covers the whole dsh-ops family at once. Invalid entries are skipped with a one-time warning.",
			"card.defaultPricingHint": "How to price models the catalog does not list (including gateway models brought in by other plugins); catalogued models always use their own rates. Pricing changes only affect new accounting from now on.",
			"card.defaultPricing.estimate": "estimate — typical-price fallback (uncalibrated, reference only; default)",
			"card.defaultPricing.cn": "cn — CNY calibration tier (off-catalog still falls back to the typical price)",
			"card.defaultPricing.global": "global — USD calibration tier (off-catalog stays estimated until USD rows land)",
			"card.defaultPricing.custom": "custom — self-entered rates (unpriced without a full row)",
			"card.defaultPricing.off": "off — do not bill (off-catalog shows \"not billed\")",
			"card.unavailable": "Settings namespace unavailable: make sure dsh-thinking-levels is assembled into this profile.",
			"card.readonly": "Read-only",
			"card.capabilities": "Model capabilities (llm-pi-ai custom providers)",
			"card.capabilities.hint": "Reads and writes the llm-pi-ai config directly: tick a level and enter the exact value sent to the gateway (e.g. high → ultra); leaving off empty means “do not send”. Vision gates image input; the thinking toggle drives enable_thinking; thinkingFormat picks the wire serialization.",
			"card.capabilities.empty": "No custom provider has models configured in llm-pi-ai. Add a provider and models under Settings → Models first.",
			"card.capabilities.unavailable": "The llm-pi-ai settings namespace is unavailable.",
			"card.capabilities.none": "(no models)",
			"card.capabilities.search": "Search models by name or ID…",
			"card.capabilities.noMatches": "No matching models",
			"card.capabilities.quickSettings": "Quick settings",
			"card.capabilities.presetOfficial": "Apply to all: Off / High / Max (official DeepSeek style)",
			"card.capabilities.presetGeneric": "Apply to all: Off / Low / Medium / High (generic)",
			"card.capabilities.vendor": "Provider",
			"card.capabilities.developerRole": "Gateway rejects the developer role",
			"card.capabilities.developerRoleHint": "Official compat switch (dsh ≥ v0.1.0-rc.8): writes route-level compat.supportsDeveloperRole: false so the system prompt is sent as role system — fixes the Unexpected message role 400 on vLLM / SGLang gateways. Unchecking deletes the field and restores inheritance.",
			"card.capabilities.takeover": "Third-party takeover",
			"card.capabilities.takeoverHint": "When checked, the model requests of this route are short-circuited through the dsh-llm-openai-completions transport (multimodal true-send, modality gate, prompt injection) and pi-ai steps out. Writes the providers list of the transport itself; unchecking removes the route. Requires the transport to be installed.",
			"card.capabilities.takeoverHintAbsent": "The dsh-llm-openai-completions transport is not installed — install and enable it to take routes over per route.",
			"card.capabilities.expandProvider": "Expand provider",
			"card.capabilities.collapseProvider": "Collapse provider",
			"card.capabilities.openModelSettings": "Open model settings",
			"card.capabilities.closeModelSettings": "Collapse model settings",
			"card.capabilities.vision": "Vision model",
			"card.capabilities.video": "Video input",
			"card.capabilities.audio": "Audio input",
			"card.capabilities.pdf": "PDF input",
			"card.capabilities.mediaHint": "Video/audio declarations are written to the taken-over transport’s extraInputs (the host model-row input enum only accepts text|image). Effective only while the route is taken over; when off, matching content blocks are refused or masked per modalFallback.",
			"card.masterTakeover": "Takeover master",
			"card.masterTakeoverHint": "Master switch: its state mirrors into the transport’s enabled on every start (the sole writer). The per-route “Third-party takeover” checkboxes own membership only; with the master off, checking a route lights this switch automatically.",
			"card.capabilities.thinking": "Thinking model",
			"card.capabilities.supportsEffort": "Supports think effort",
			"card.capabilities.efforts": "Thinking effort levels (tick, then enter the wire value)",
			"card.capabilities.wirePlaceholder": "Wire value, e.g. ultra",
			"card.capabilities.offPlaceholder": "Empty = do not send",
			"card.capabilities.atLeastThinking": "Select at least one thinking level (other than off)",
			"card.capabilities.applyLevel": "Apply levels",
			"card.capabilities.restoreDefault": "Restore defaults",
			"card.capabilities.applySuggested": "Apply suggested",
			"card.capabilities.appliedSuggested": "Applied the suggested levels",
			"card.capabilities.suggestedLevels": "Suggested %s",
			"card.capabilities.suggestedUnrecognized": "This model's tier family is not recognized",
			"card.capabilities.suggestedLowConfidence": "This family's levels are not first-hand confirmed; nothing was auto-written",
			"card.capabilities.suggestedToggle": "This model only supports a thinking on/off switch, with no level gradient",
			"card.capabilities.suggestedNoEffort": "This model does not support reasoning_effort",
			"card.capabilities.unsaved": "Unsaved",
			"card.capabilities.saveChanges": "Save changes",
			"card.capabilities.saved": "Saved",
			"card.capabilities.thinkingFormat": "Thinking format",
			"card.capabilities.thinkingFormat.inherit": "Inherit",
			"card.capabilities.contextWindow": "Context window limit",
			"card.capabilities.contextCustomPlaceholder": "Custom integer, e.g. 256000",
			"card.capabilities.contextClear": "Clear",
			"card.capabilities.contextInteger": "Context length must be an integer (2000-1000000)",
			"card.capabilities.contextRange": "Context length must be between 2000 and 1000000",
			"card.capabilities.contextHint": "Pick a preset or enter an integer (2000–1000000); written to llm-pi-ai for context pressure/compaction and applied to the next request without a restart.",
			"card.sampling.title": "Sampling overrides (taken-over routes only)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "unset",
			"card.sampling.clear": "Clear",
			"card.sampling.invalid": "Out of range",
			"card.sampling.hint": "Written to the transport's `sampling` table, live on the next request. topK is not sent on the openai-responses protocol and minP only on openai-completions. repetition_penalty / presence_penalty: 1.0 / 0.0 = off; the configured value is the baseline and the guard only raises it; sent only on the openai-completions face (the transport drops unsupported knobs per protocol — that is not a write failure).",
			"card.sampling.inactive": "This route is not under third-party takeover: sampling is injected only after takeover, so this block is disabled.",
			"card.sampling.inherited": "This line has no entry of its own and inherits the provider-wide fallback (shown in the placeholder).",
			"card.sampling.presetGreedy": "Preset: greedy",
			"card.sampling.presetMinP": "Preset: keep sampling",
			"input.context.title": "Context window",
			"input.context.globalHint": "Applies globally to every session using this model (Clear restores the default)",
			"input.context.unset": "Unset",
			"input.context.custom": "Custom",
			"input.context.noModel": "No session model yet",
			"input.context.customPlaceholder": "Custom integer, e.g. 256000",
			"input.context.apply": "Apply",
			"input.context.clear": "Clear",
			"input.context.integer": "Context length must be an integer (2000-1000000)",
			"input.context.range": "Context length must be between 2000 and 1000000",
			"model.panel.choose": "Choose model",
			"model.panel.loading": "Loading the model directory…",
			"model.panel.empty": "No models available",
			"model.panel.window": "Window",
			"model.panel.noTarget": "No writable config entry for this model",
			"model.panel.unavailable": "The model directory is unavailable for this session",
			"model.panel.family": "Tier family",
			"model.panel.familyUnknown": "Unrecognized",
			"model.panel.suggested": "Suggested %f: %e",
			"sync.title": "Sync effort tiers",
			"sync.note": "Catalog data retrieved %d; suggestions only. Your own declarations are never overwritten unless you tick overwrite.",
			"sync.overwrite": "Overwrite existing",
			"sync.run": "Sync all",
			"sync.empty": "No models to sync",
			"sync.done": "Sync complete",
			"sync.error": "Some writes failed",
			"sync.catalog": "Known model tiers (%d families)",
			"sync.catalog.levels": "Levels",
			"sync.catalog.toggle": "On/off only",
			"sync.catalog.none": "No effort support",
			"comp.title": "Compaction thresholds",
			"comp.note": "Trigger/retain ratios (global defaults %t / %r). Only the edited models get a modelPolicies entry; the auto switch is untouched.",
			"comp.threshold": "Trigger",
			"comp.retain": "Retain",
			"comp.apply": "Apply thresholds",
			"skip.declared": "Skip (already declared)",
			"skip.host-managed": "Skip (host-managed)",
			"skip.unrecognized": "Skip (unrecognized)",
			"skip.low-confidence": "Skip (unverified)",
			"skip.no-wire": "Skip (no wire map)",
			"input.effort.title": "Reasoning effort",
			"panel.search.placeholder": "Search models…",
			"panel.team.label": "Agent team collaboration",
			"panel.team.on": "On",
			"panel.team.off": "Off",
			"panel.team.description": "Agent team collaboration for this session",
			"panel.team.failed": "Switch failed: ",
			"panel.team.disable": "Stop the agent team?",
			"panel.team.disableWarning": "The session stops using the agent team.",
			"panel.team.cancel": "Cancel",
			"panel.team.confirmDisable": "Confirm stop",
			"subagentMaxDepth": "Maximum recursion depth",
			"subagentMaxActive": "Subagent parallelism limit",
			"saveFailed": "Save failed",
			"card.takeoverUi": "Model UI takeover",
			"card.takeoverUiHint": "On: this plugin replaces the composer model picker with its own panel (per-line context/effort editors + search). Off (default): the official popup stays — the auto level still appears, and search and loading remain the shipped selector’s. Changes apply immediately — no reload needed.",
			"card.contextRing": "Show context ring",
			"card.contextRingHint": "On (default): shows this plugin’s context-capacity ring beside the model selector. Off: the ring is not rendered and the host’s own context indicator remains the only readout. Only applies while Model UI takeover is on.",
			"card.capabilities.apiUnsupported": "This provider uses a non-openai-completions protocol: thinkingFormat / supportsReasoningEffort are openai-completions-only fields and are not offered here (a write carrying them is rejected wholesale by the host). The thinking switch is unaffected: it writes the protocol-neutral reasoningEfforts, which pi-ai maps natively per protocol.",
			"card.capabilities.thinkingNative": "The thinking switch is available on every protocol: it writes the protocol-neutral reasoningEfforts, which pi-ai maps natively (Anthropic thinking budget / Responses reasoning effort). thinkingFormat / supportsReasoningEffort are openai-completions-only and appear only once the model is declared a thinking model on that protocol.",
			"card.capabilities.staleCompat": "openai-completions-only fields an older version forced onto this model row",
			"card.capabilities.stripStaleCompat": "Remove these leftovers",
			"card.dsContextTitle": "Official DeepSeek context windows",
			"input.effort.default": "Provider default",
			"input.effort.reset": "Restore provider default",
			"card.capabilities.failed": "Save failed: the value was rejected or conflicted. Check it.",
			"trace.label": "Effort trace",
			"trace.empty": "No committed request levels in this session yet.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "manual",
			"trace.title": "Effort trace",
			"trace.subtitle": "The level every request in this session actually went out with; consecutive identical levels collapse into one run (newest first).",
			"trace.summary.requests": "requests",
			"trace.summary.runs": "runs",
			"trace.summary.autoRuns": "runs scheduled by auto",
			"trace.summary.peak": "peak",
			"trace.summary.hint": "T=turn · S=step",
			"trace.note.attribution": "Note: from 0.2.2 the host forbids changing the level at request time, so this plugin (strict line) writes `model/selection` itself a step ahead — a “manual” tag therefore only means the last selection in the log was a concrete level, not necessarily a human click.",
			"trace.intent.default": "default",
			"trace.intent.unknown": "unrecorded",
			"trace.intent.scheduler": "scheduler",
			"trace.intent.unknownHint": "This level change has no matching selection record in the session log (on the 0.2.2+ strict line the plugin itself writes model/selection and those writes never reach the log)",
			"trace.summary.switches": "model switches",
			"trace.dir.up": "escalated from the previous run, %n request(s)",
			"trace.dir.down": "dropped from the previous run, %n request(s)",
			"trace.dir.flat": "same level, different pick, %n request(s)",
			"trace.dir.start": "this session’s first level, %n request(s)",
			"ring.title": "Context check",
			"ring.used": "Used",
			"ring.remaining": "Remaining",
			"ring.window": "Context window",
			"ring.percent": "Pressure",
			"ring.system": "System prompt",
			"ring.tools": "Tool definitions",
			"ring.messages": "Messages",
			"ring.warning": "Context is nearly full — compact the context or start a new session.",
			"ring.aria": "%n of context used",
			"ring.unset": "No usage yet in this turn",
			"ring.billing": "Cache billing",
			"ring.bill.step": "This step",
			"ring.bill.turn": "This turn",
			"ring.bill.session": "Session total",
			"ring.bill.cacheRead": "Cache read",
			"ring.bill.cacheMiss": "Cache miss",
			"ring.bill.output": "Output",
			"ring.bill.fullMiss": "Full misses",
			"ring.bill.rounds": "steps",
			"ring.bill.peak": "Peak rates",
			"ring.bill.offPeak": "Off-peak rates",
			"ring.bill.flat": "Flat rate",
			"ring.bill.unpriced": "Not billed",
			"ring.bill.custom": "priced at custom rates",
			"ring.bill.pricedAs": "priced as %n",
			"ring.bill.priced": "priced at catalog rates",
			"ring.bill.estimate": "estimated off-catalog",
			"ring.bill.uncalibrated": "uncalibrated — reference only"
		};
		/** Japanese dictionary (keys mirror zh). */
		const ja = {
			"card.title": "思考レベル",
			"family.title": "起子プラグイン設定",
			"card.description": "モデルセレクターで Auto（マスク）を選択すると、ツール呼び出し履歴から low / high / max を自動スケジュールして API に送信します。ここでは既定レベル、スケジューラーの境界、モデル能力（レベル → ゲートウェイ送信値のマッピング）を設定します。",
			"card.level": "既定レベル",
			"card.level.off": "off — 思考を無効化（手動のみ、自動選択はされません）",
			"card.level.on": "on — 思考を有効化（トグルのみのモデル向け。enable_thinking のみ送信、effort は送信しません）",
			"card.level.minimal": "minimal — 最小（非常に軽いタスク）",
			"card.level.low": "low — 低（軽いラウンドは軽いまま）",
			"card.level.medium": "medium — 中",
			"card.level.high": "high — 高（公式既定値）",
			"card.level.xhigh": "xhigh — 特高",
			"card.level.max": "max — 最大（重いタスク）",
			"card.level.auto": "auto — ツール履歴から自動スケジュール（既定）",
			"card.subagentLevel": "サブエージェントのティア",
			"card.subagentLevel.inherit": "親を継承",
			"card.subagentLevelHint": "委任されたサブエージェント用の別ティア。「親を継承」で上の既定ティアを維持します。agent.options.subagentDepth を公開しないホストでは無効です。",
			"card.enabled": "有効",
			"card.allowDowngrade": "降格を許可（auto は low まで下げられる）",
			"card.allowUpgrade": "昇格を許可（auto は max まで上げられる）",
			"card.defaultPricing": "カタログ外モデルの価格",
			"card.simpleTools": "簡易ツール許可リスト（auto ダウングレード）",
			"card.simpleToolsHint": "カンマまたはスペース区切りのツール名を内蔵の「安価・決定論的ツール」判定に追加します（例: shell、pwsh、web_fetch）。auto ではこれらの短い呼び出しのみのステップは low に下がります。内蔵集合は既に bash/terminal/shell/pwsh を含むため、ここではホスト固有の名前を補完してください。",
			"card.simpleToolsRegex": "簡易ツール正規表現リスト（auto 降格判定）",
			"card.simpleToolsRegexHint": "1 エントリ = 1 つの JavaScript 正規表現（自動アンカーなし — 自前で ^ を書く、大文字小文字を無視）。上のリテラル名単と併存し同一の比率に計上されます。パターンは完全なツール名と ops_ を剥いだ裸名の両方に一致するため、「^ops_.*」だけで dsh-ops ファミリー全体を覆えます。不正なパターンは 1 度だけ警告してスキップされます。",
			"card.defaultPricingHint": "価格カタログに未登録のモデル（他プラグイン経由のゲートウェイモデル含む）の計算方法。登録済みモデルは常にカタログ価格を使用。価格変更は以降の新規記録のみ影響。",
			"card.defaultPricing.estimate": "estimate — 典型価格でフォールバック見積り（未校正・参考値、デフォルト）",
			"card.defaultPricing.cn": "cn — 人民元キャリブレーション（カタログ外は典型価格の見積りのまま）",
			"card.defaultPricing.global": "global — ドルキャリブレーション（USD 行の補録前はカタログ外から見積り）",
			"card.defaultPricing.custom": "custom — 手入力価格（行が不完全なら未計算）",
			"card.defaultPricing.off": "off — 計算しない（カタログ外は「未計算」と表示）",
			"card.unavailable": "設定名前空間が利用できません：dsh-thinking-levels が profile に組み込まれているか確認してください。",
			"card.readonly": "読み取り専用",
			"card.capabilities": "モデル能力（llm-pi-ai カスタムプロバイダー）",
			"card.capabilities.hint": "llm-pi-ai 設定を直接読み書きします：レベルにチェックを入れ、ゲートウェイに送信する値を入力（例：high → ultra）。off を空欄にすると送信しません。視覚は画像入力を決定、思考トグルは enable_thinking を制御、thinkingFormat は wire シリアライズ形式を選択します。",
			"card.capabilities.empty": "llm-pi-ai にモデルが設定されたカスタムプロバイダーがありません。先に「設定 → モデル」でプロバイダーとモデルを追加してください。",
			"card.capabilities.unavailable": "llm-pi-ai の設定名前空間が利用できません。",
			"card.capabilities.none": "（モデルなし）",
			"card.capabilities.search": "モデル名または ID で検索…",
			"card.capabilities.noMatches": "一致するモデルがありません",
			"card.capabilities.quickSettings": "クイック設定",
			"card.capabilities.presetOfficial": "すべてに適用：Off / High / Max（公式 DeepSeek 形式）",
			"card.capabilities.presetGeneric": "すべてに適用：Off / Low / Medium / High（汎用）",
			"card.capabilities.vendor": "プロバイダー",
			"card.capabilities.developerRole": "ゲートウェイは developer ロール非対応",
			"card.capabilities.developerRoleHint": "公式互換スイッチ（dsh ≥ v0.1.0-rc.8）：ルートレベルの compat.supportsDeveloperRole: false を書き込み、システムプロンプトを system ロールで送信します。vLLM / SGLang などの Unexpected message role 400 を修正。チェックを外すとフィールドを削除し継承に戻します。",
			"card.capabilities.takeover": "サードパーティテイクオーバー",
			"card.capabilities.takeoverHint": "チェックすると、このルートのモデルリクエストは dsh-llm-openai-completions トランスポート経由で短路送信され（マルチモーダル真送信・モーダルゲート・プロンプト注入）、pi-ai は関与しません。トランスポート自身の providers リストに書き込みます。チェック解除でルートを削除。トランスポートのインストールが必要です。",
			"card.capabilities.takeoverHintAbsent": "トランスポート dsh-llm-openai-completions が未インストールです — ルート単位のテイクオーバーには先にインストールして有効化してください。",
			"card.capabilities.expandProvider": "プロバイダーを展開",
			"card.capabilities.collapseProvider": "プロバイダーを折りたたむ",
			"card.capabilities.openModelSettings": "モデル設定を開く",
			"card.capabilities.closeModelSettings": "モデル設定を折りたたむ",
			"card.capabilities.vision": "視覚モデル",
			"card.capabilities.video": "動画入力",
			"card.capabilities.audio": "音声入力",
			"card.capabilities.pdf": "PDF入力",
			"card.capabilities.mediaHint": "動画/音声の宣言は引継ぎトランスポートの extraInputs に書き込まれます（ホストのモデル行 input 列挙は text|image のみ）。ルートが引継ぎ中のときのみ有効で、オフの場合は該当ブロックが拒否されるか modalFallback でマスクされます。",
			"card.masterTakeover": "引継ぎマスター",
			"card.masterTakeoverHint": "マスタースイッチ：起動ごとにトランスポートの enabled へミラーされます（唯一の書き手）。ルート毎の「サードパーティ引継ぎ」チェックはメンバーのみを担い、マスター OFF でチェックすると自動的に点灯します。",
			"card.capabilities.thinking": "思考モデル",
			"card.capabilities.supportsEffort": "think effort をサポート",
			"card.capabilities.efforts": "思考レベル（チェック後、送信値を入力）",
			"card.capabilities.wirePlaceholder": "送信値（例：ultra）",
			"card.capabilities.offPlaceholder": "空欄 = 送信しない",
			"card.capabilities.atLeastThinking": "思考レベルを 1 つ以上選択してください（off 以外）",
			"card.capabilities.applyLevel": "レベルを適用",
			"card.capabilities.restoreDefault": "既定値に戻す",
			"card.capabilities.applySuggested": "推奨を自動適用",
			"card.capabilities.appliedSuggested": "推奨レベルを書き込みました",
			"card.capabilities.suggestedLevels": "推奨レベル：%s",
			"card.capabilities.suggestedUnrecognized": "このモデルのティアグループは未認識です",
			"card.capabilities.suggestedLowConfidence": "このグループのレベルは一次確認されていないため、自動書き込みしません",
			"card.capabilities.suggestedToggle": "このモデルは思考のオン/オフのみで、レベルの段階はありません",
			"card.capabilities.suggestedNoEffort": "このモデルは reasoning_effort に対応していません",
			"card.capabilities.unsaved": "未保存",
			"card.capabilities.saveChanges": "変更を保存",
			"card.capabilities.saved": "保存済み",
			"card.capabilities.thinkingFormat": "思考形式",
			"card.capabilities.thinkingFormat.inherit": "継承",
			"card.capabilities.contextWindow": "コンテキストウィンドウ上限",
			"card.capabilities.contextCustomPlaceholder": "カスタム整数（例：256000）",
			"card.capabilities.contextClear": "クリア",
			"card.capabilities.contextInteger": "コンテキスト長は整数で入力してください（2000-1000000）",
			"card.capabilities.contextRange": "コンテキスト長は 2000 から 1000000 の範囲で指定してください",
			"card.capabilities.contextHint": "プリセットを選ぶか整数を入力（2000–1000000）。llm-pi-ai に書き込まれ、コンテキスト圧力/圧縮に使用され、再起動なしで次のリクエストに反映されます。",
			"card.sampling.title": "サンプリング設定（テイクオーバー経路のみ）",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "未設定",
			"card.sampling.clear": "クリア",
			"card.sampling.invalid": "範囲外です",
			"card.sampling.hint": "テイクオーバー輸送層の sampling テーブルに書き込み、次のリクエストから有効になります。topK は openai-responses では送信されず、minP は openai-completions でのみ送信されます。repetition_penalty / presence_penalty は 1.0 / 0.0 でオフ、設定値はベースラインでガードは上方向にのみ引き上げ、openai-completions でのみ送信されます（輸送層がプロトコル別に破棄するもので、書き込み失敗ではありません）。",
			"card.sampling.inactive": "この経路は「サードパーティ製テイクオーバー」が有効ではありません。サンプリングはテイクオーバー後にのみ注入されるため、ここは無効です。",
			"card.sampling.inherited": "この行は個別設定がなく、プロバイダー全体のフォールバック値を継承しています（プレースホルダーに表示）。",
			"card.sampling.presetGreedy": "プリセット：貪欲",
			"card.sampling.presetMinP": "プリセット：サンプリング維持",
			"input.context.title": "コンテキストウィンドウ",
			"input.context.globalHint": "グローバルに有効：このモデルを使用するすべてのセッションに適用されます（クリアで既定値に戻ります）",
			"input.context.unset": "未設定",
			"input.context.custom": "カスタム",
			"input.context.noModel": "セッションモデルがまだありません",
			"input.context.customPlaceholder": "カスタム整数（例：256000）",
			"input.context.apply": "適用",
			"input.context.clear": "クリア",
			"input.context.integer": "コンテキスト長は整数で入力してください（2000-1000000）",
			"input.context.range": "コンテキスト長は 2000 から 1000000 の範囲で指定してください",
			"model.panel.choose": "モデルを選択",
			"model.panel.loading": "モデルディレクトリを読み込み中…",
			"model.panel.empty": "利用可能なモデルがありません",
			"model.panel.window": "ウィンドウ",
			"model.panel.noTarget": "このモデルには書き込み可能な設定項目がありません",
			"model.panel.unavailable": "このセッションのモデルディレクトリは利用できません",
			"model.panel.family": "ティアグループ",
			"model.panel.familyUnknown": "不明",
			"model.panel.suggested": "推奨 %f：%e",
			"sync.title": "ティアを一括同期",
			"sync.note": "カタログデータは %d 取得。提案のみで、既存の宣言はチェックしない限り上書きしません。",
			"sync.overwrite": "既存を上書き",
			"sync.run": "すべて同期",
			"sync.empty": "同期対象なし",
			"sync.done": "同期完了",
			"sync.error": "一部の書き込みに失敗",
			"sync.catalog": "把握済みのモデルティア（%d グループ）",
			"sync.catalog.levels": "レベル",
			"sync.catalog.toggle": "オン/オフのみ",
			"sync.catalog.none": "effort 非対応",
			"comp.title": "圧縮しきい値",
			"comp.note": "トリガー/保持比率（既定 %t / %r）。編集したモデルのみ modelPolicies に書き、auto スイッチは変更しません。",
			"comp.threshold": "トリガー",
			"comp.retain": "保持",
			"comp.apply": "しきい値を適用",
			"skip.declared": "スキップ（既存）",
			"skip.host-managed": "スキップ（ホスト管理）",
			"skip.unrecognized": "スキップ（不明）",
			"skip.low-confidence": "スキップ（未検証）",
			"skip.no-wire": "スキップ（対応なし）",
			"input.effort.title": "思考レベル",
			"panel.search.placeholder": "モデルを検索…",
			"panel.team.label": "エージェントチーム協働",
			"panel.team.on": "オン",
			"panel.team.off": "オフ",
			"panel.team.description": "このセッションのエージェントチーム協働",
			"panel.team.failed": "切り替えに失敗しました：",
			"panel.team.disable": "エージェントチームを停止しますか？",
			"panel.team.disableWarning": "停止するとこのセッションはチームを使いません。",
			"panel.team.cancel": "キャンセル",
			"panel.team.confirmDisable": "停止を確定",
			"subagentMaxDepth": "最大再帰深度",
			"subagentMaxActive": "サブエージェント並列上限",
			"saveFailed": "保存に失敗しました",
			"card.takeoverUi": "モデルUI引き継ぎ",
			"card.takeoverUiHint": "ON にするとこのプラグインが入力欄のモデル選択を独自パネル（行別のコンテキスト/レベル編集＋検索）に置き換えます。OFF（既定）では公式ポップアップが維持され、auto レベルは引き続き表示され、検索と読み込みは標準セレクタの役割です。変更は即時反映されます（再読み込み不要）。",
			"card.contextRing": "コンテキストリングを表示",
			"card.contextRingHint": "オン（既定）ではモデルセレクターの右側に本プラグインのコンテキスト使用量リングを表示します。オフではこのリングを描画せず、ホスト標準のコンテキスト表示のみになります。「モデルUI引き継ぎ」がオンのときのみ有効です。",
			"card.capabilities.apiUnsupported": "このプロバイダーは openai-completions 以外のプロトコルを使用しています：thinkingFormat / supportsReasoningEffort は openai-completions 専用フィールドのためここでは提供しません（書き込むとホストが providers 全体を拒否します）。思考スイッチは影響を受けません — protocol 非依存の reasoningEfforts を書き込み、pi-ai がプロトコルごとにネイティブ変換します。",
			"card.capabilities.thinkingNative": "思考スイッチはすべてのプロトコルでチェックできます：protocol 非依存の reasoningEfforts を書き込み、pi-ai が各プロトコルでネイティブ変換します（Anthropic の思考予算 / Responses の reasoning effort）。thinkingFormat / supportsReasoningEffort は openai-completions 専用で、そのプロトコルで思考モデルと宣言した場合のみ表示されます。",
			"card.capabilities.staleCompat": "旧バージョンがこのモデル行に強制挿入した openai-completions 専用フィールド",
			"card.capabilities.stripStaleCompat": "この残留フィールドを削除",
			"card.dsContextTitle": "公式 DeepSeek モデルのコンテキスト上限",
			"input.effort.default": "プロバイダーの既定",
			"input.effort.reset": "プロバイダーの既定に戻す",
			"card.capabilities.failed": "保存に失敗しました：値が拒否されたか競合しています。確認してください。",
			"trace.label": "Effort 軌跡",
			"trace.empty": "このセッションには確定済みリクエストのレベルがまだありません。",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "手動",
			"trace.title": "Effort 軌跡",
			"trace.subtitle": "このセッションで各リクエストが実際に送られたレベル。連続する同一レベルは 1 セグメントにまとめます（新しい順）。",
			"trace.summary.requests": "リクエスト",
			"trace.summary.runs": "セグメント",
			"trace.summary.autoRuns": "セグメントは auto が決定",
			"trace.summary.peak": "最大",
			"trace.summary.hint": "T=ターン · S=ステップ",
			"trace.note.attribution": "注：0.2.2 以降ホストはリクエスト段階でのレベル変更を禁止するため、本プラグイン（厳格ライン）は 1 ステップ先の `model/selection` を自分で書きます。したがって「手動」はログ上の最後の選択が具体レベルだったことだけを意味し、人手のクリックとは限りません。",
			"trace.intent.default": "既定",
			"trace.intent.unknown": "記録なし",
			"trace.intent.scheduler": "プラグイン",
			"trace.intent.unknownHint": "このレベル変更に対応する選択記録がセッションログにありません（0.2.2 以降の厳格ラインではプラグイン自身が model/selection を書き、その書き込みはログに残りません）",
			"trace.summary.switches": "モデル切替",
			"trace.dir.up": "前のセグメントから上げ、%n リクエスト",
			"trace.dir.down": "前のセグメントから下げ、%n リクエスト",
			"trace.dir.flat": "レベルは同じで選択のみ変更、%n リクエスト",
			"trace.dir.start": "このセッションの最初のレベル、%n リクエスト",
			"ring.title": "コンテキスト確認",
			"ring.used": "使用済み",
			"ring.remaining": "残り",
			"ring.window": "コンテキストウィンドウ",
			"ring.percent": "占有率",
			"ring.system": "システムプロンプト",
			"ring.tools": "ツール定義",
			"ring.messages": "対話メッセージ",
			"ring.warning": "コンテキストがもうすぐ満杯です。圧縮するか、新しいセッションを開始してください。",
			"ring.aria": "コンテキスト使用率 %n",
			"ring.unset": "このターンはまだ使用量がありません",
			"ring.billing": "キャッシュ請求",
			"ring.bill.step": "現在のステップ",
			"ring.bill.turn": "現在のターン",
			"ring.bill.session": "セッション累計",
			"ring.bill.cacheRead": "キャッシュヒット",
			"ring.bill.cacheMiss": "キャッシュミス",
			"ring.bill.output": "出力",
			"ring.bill.fullMiss": "完全ミス",
			"ring.bill.rounds": "ステップ",
			"ring.bill.peak": "ピーク料金",
			"ring.bill.offPeak": "オフピーク料金",
			"ring.bill.flat": "定額",
			"ring.bill.unpriced": "未計量",
			"ring.bill.custom": "カスタム料金で計量",
			"ring.bill.pricedAs": "%n として計量",
			"ring.bill.priced": "カタログ料金で計量",
			"ring.bill.estimate": "カタログ外の推定料金",
			"ring.bill.uncalibrated": "未較正・参考のみ"
		};
		/** Korean dictionary (keys mirror zh). */
		const ko = {
			"card.title": "사고 수준",
			"family.title": "起子 플러그인 설정",
			"card.description": "모델 선택기에서 Auto(마스크)를 선택하면 도구 호출 기록을 기반으로 low / high / max 를 자동 스케줄링하여 API에 제출합니다. 여기서 기본 수준, 스케줄러 경계, 모델 기능(수준 → 게이트웨이 전송 값 매핑)을 구성합니다.",
			"card.level": "기본 수준",
			"card.level.off": "off — 사고 비활성화(수동 전용, 자동 선택 안 됨)",
			"card.level.on": "on — 사고 활성화(토글 전용 모델용. enable_thinking만 전송, effort는 전송하지 않음)",
			"card.level.minimal": "minimal — 최소(매우 가벼운 작업)",
			"card.level.low": "low — 낮음(가벼운 라운드는 가볍게 유지)",
			"card.level.medium": "medium — 중간",
			"card.level.high": "high — 높음(공식 기본값)",
			"card.level.xhigh": "xhigh — 특별히 높음",
			"card.level.max": "max — 최대(무거운 작업)",
			"card.level.auto": "auto — 도구 기록에서 자동 스케줄링(기본값)",
			"card.subagentLevel": "하위 에이전트 티어",
			"card.subagentLevel.inherit": "부모 상속",
			"card.subagentLevelHint": "위임된 하위 에이전트의 별도 티어. \"부모 상속\"은 위의 기본 티어를 따릅니다. agent.options.subagentDepth를 노출하지 않는 호스트에서는 비활성입니다.",
			"card.enabled": "활성화",
			"card.allowDowngrade": "다운그레이드 허용(auto가 low까지 내릴 수 있음)",
			"card.allowUpgrade": "업그레이드 허용(auto가 max까지 올릴 수 있음)",
			"card.defaultPricing": "카탈로그 외 과금",
			"card.simpleTools": "간단한 도구 허용 목록(auto 강등)",
			"card.simpleToolsHint": "쉼표 또는 공백으로 구분한 도구 이름을 내장 \"저렴하고 결정적인 도구\" 판정에 추가합니다(예: shell, pwsh, web_fetch). auto에서는 이런 짧은 호출만으로 구성된 단계가 low로 내려갑니다. 내장 목록은 이미 bash/terminal/shell/pwsh를 포함하므로 호스트 고유 이름을 보충하세요.",
			"card.simpleToolsRegex": "간단 도구 정규식 목록(auto 강등 판정)",
			"card.simpleToolsRegexHint": "한 줄에 하나의 JavaScript 정규식(자동 앵커 없음 — ^ 를 직접 쓰세요, 대소문자 무시). 위 리터럴 목록과 병행되어 같은 비율에 계산됩니다. 패턴은 전체 도구 이름과 ops_ 를 제거한 이름 모두에 일치하므로 \"^ops_.*\" 하나로 dsh-ops 계열 전체를 커버합니다. 잘못된 항목은 한 번 경고 후 건너뜁니다.",
			"card.defaultPricingHint": "가격 카탈로그에 없는 모델(다른 플러그인으로 유입된 게이트웨이 모델 포함)의 과금 방식. 카탈로그 등재 모델은 항상 자체 등재가 사용. 가격 변경은 이후 신규 기록에만 반영.",
			"card.defaultPricing.estimate": "estimate — 전형가 폴백 추정(미교정·참고용, 기본)",
			"card.defaultPricing.cn": "cn — 위안화 보정 등급(카탈로그 외는 여전히 전형가 추정)",
			"card.defaultPricing.global": "global — 달러 보정 등급(USD 행 보충 전 카탈로그 외는 추정)",
			"card.defaultPricing.custom": "custom — 직접 입력 가격(행이 불완전하면 미과금)",
			"card.defaultPricing.off": "off — 미과금(카탈로그 외는 \"미과금\" 표시)",
			"card.unavailable": "설정 네임스페이스를 사용할 수 없습니다: dsh-thinking-levels가 이 profile에 조립되었는지 확인하세요.",
			"card.readonly": "읽기 전용",
			"card.capabilities": "모델 기능(llm-pi-ai 사용자 지정 제공자)",
			"card.capabilities.hint": "llm-pi-ai 설정을 직접 읽고 씁니다: 수준을 체크하고 게이트웨이에 보낼 값을 입력(예: high → ultra). off를 비워 두면 전송하지 않습니다. 시각은 이미지 입력을 결정하고, 사고 토글은 enable_thinking을 제어하며, thinkingFormat은 wire 직렬화 형식을 선택합니다.",
			"card.capabilities.empty": "llm-pi-ai에 모델이 구성된 사용자 지정 제공자가 없습니다. 먼저 「설정 → 모델」에서 제공자와 모델을 추가하세요.",
			"card.capabilities.unavailable": "llm-pi-ai 설정 네임스페이스를 사용할 수 없습니다.",
			"card.capabilities.none": "(모델 없음)",
			"card.capabilities.search": "모델 이름 또는 ID로 검색…",
			"card.capabilities.noMatches": "일치하는 모델이 없습니다",
			"card.capabilities.quickSettings": "빠른 설정",
			"card.capabilities.presetOfficial": "전체에 적용: Off / High / Max(공식 DeepSeek 방식)",
			"card.capabilities.presetGeneric": "전체에 적용: Off / Low / Medium / High(일반 방식)",
			"card.capabilities.vendor": "제공자",
			"card.capabilities.developerRole": "게이트웨이가 developer 역할 미지원",
			"card.capabilities.developerRoleHint": "공식 호환 스위치(dsh ≥ v0.1.0-rc.8): 라우트 수준 compat.supportsDeveloperRole: false 를 기록하여 시스템 프롬프트를 system 역할로 전송합니다. vLLM / SGLang 등의 Unexpected message role 400 을 수정. 체크 해제 시 필드를 삭제하고 상속을 복원합니다.",
			"card.capabilities.takeover": "서드파티 인수",
			"card.capabilities.takeoverHint": "체크하면 이 루트의 모델 요청이 dsh-llm-openai-completions 전송 계층을 통해 단락 전송되고(멀티모달 실전송·모달리티 게이트·프롬프트 주입) pi-ai 는 개입하지 않습니다. 전송 계층 자체의 providers 목록에 기록합니다. 체크 해제 시 루트를 제거합니다. 전송 계층 설치가 필요합니다.",
			"card.capabilities.takeoverHintAbsent": "dsh-llm-openai-completions 전송 계층이 설치되어 있지 않습니다 — 루트별 인수를 위해 먼저 설치하고 활성화하세요.",
			"card.capabilities.expandProvider": "제공자 펼치기",
			"card.capabilities.collapseProvider": "제공자 접기",
			"card.capabilities.openModelSettings": "모델 설정 열기",
			"card.capabilities.closeModelSettings": "모델 설정 접기",
			"card.capabilities.vision": "시각 모델",
			"card.capabilities.video": "비디오 입력",
			"card.capabilities.audio": "오디오 입력",
			"card.capabilities.pdf": "PDF 입력",
			"card.capabilities.mediaHint": "비디오/오디오 선언은 인수 transport의 extraInputs에 기록됩니다(호스트 모델 행 input 열거는 text|image만 허용). 해당 라우트가 인수 중일 때만 유효하며, 꺼져 있으면 해당 블록이 거부되거나 modalFallback로 가려집니다.",
			"card.masterTakeover": "인수 마스터",
			"card.masterTakeoverHint": "마스터 스위치: 시작 시마다 transport의 enabled로 미러링됩니다(유일한 기록자). 라우트별 서드파티 인수 체크는 멤버십만 담당하며, 마스터가 꺼진 상태에서 체크하면 자동으로 켜집니다.",
			"card.capabilities.thinking": "사고 모델",
			"card.capabilities.supportsEffort": "think effort 지원",
			"card.capabilities.efforts": "사고 수준(체크 후 전송 값 입력)",
			"card.capabilities.wirePlaceholder": "전송 값(예: ultra)",
			"card.capabilities.offPlaceholder": "비워 둠 = 전송하지 않음",
			"card.capabilities.atLeastThinking": "사고 수준을 하나 이상 선택하세요(off 제외)",
			"card.capabilities.applyLevel": "수준 적용",
			"card.capabilities.restoreDefault": "기본값 복원",
			"card.capabilities.applySuggested": "권장 자동 적용",
			"card.capabilities.appliedSuggested": "권장 수준을 기록했습니다",
			"card.capabilities.suggestedLevels": "권장 수준: %s",
			"card.capabilities.suggestedUnrecognized": "이 모델의 티어 그룹을 인식하지 못했습니다",
			"card.capabilities.suggestedLowConfidence": "이 그룹의 수준은 직접 확인되지 않아 자동으로 쓰지 않습니다",
			"card.capabilities.suggestedToggle": "이 모델은 사고 켜기/끄기만 지원하며 수준 단계가 없습니다",
			"card.capabilities.suggestedNoEffort": "이 모델은 reasoning_effort를 지원하지 않습니다",
			"card.capabilities.unsaved": "저장되지 않음",
			"card.capabilities.saveChanges": "변경 사항 저장",
			"card.capabilities.saved": "저장됨",
			"card.capabilities.thinkingFormat": "사고 형식",
			"card.capabilities.thinkingFormat.inherit": "상속",
			"card.capabilities.contextWindow": "컨텍스트 창 상한",
			"card.capabilities.contextCustomPlaceholder": "사용자 지정 정수(예: 256000)",
			"card.capabilities.contextClear": "지우기",
			"card.capabilities.contextInteger": "컨텍스트 길이는 정수여야 합니다 (2000-1000000)",
			"card.capabilities.contextRange": "컨텍스트 길이는 2000에서 1000000 사이여야 합니다",
			"card.capabilities.contextHint": "프리셋을 선택하거나 정수를 입력하세요(2000–1000000). llm-pi-ai에 기록되어 컨텍스트 압력/압축에 사용되며, 재시작 없이 다음 요청에 반영됩니다.",
			"card.sampling.title": "샘플링 설정(인수 경로 전용)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "미설정",
			"card.sampling.clear": "지우기",
			"card.sampling.invalid": "범위를 벗어났습니다",
			"card.sampling.hint": "인수 전송 계층의 sampling 테이블에 기록되며 다음 요청부터 적용됩니다. topK는 openai-responses에서 전송되지 않고 minP는 openai-completions에서만 전송됩니다. repetition_penalty / presence_penalty는 1.0 / 0.0이면 꺼짐이고, 설정값은 기준선이며 가드는 위로만 올리며, openai-completions에서만 전송됩니다(전송 계층이 프로토콜별로 버리는 것이며 기록 실패가 아닙니다).",
			"card.sampling.inactive": "이 경로는 '서드파티 인수'가 켜져 있지 않습니다. 샘플링은 인수 후에만 주입되므로 여기서는 비활성입니다.",
			"card.sampling.inherited": "이 행에는 개별 설정이 없어 공급자 전체 폴백 값을 상속합니다(플레이스홀더에 표시).",
			"card.sampling.presetGreedy": "프리셋: 그리디",
			"card.sampling.presetMinP": "프리셋: 샘플링 유지",
			"input.context.title": "컨텍스트 창",
			"input.context.globalHint": "전역 적용: 이 모델을 사용하는 모든 세션에 적용됩니다(지우면 기본값 복원)",
			"input.context.unset": "미설정",
			"input.context.custom": "사용자 지정",
			"input.context.noModel": "세션 모델이 아직 없습니다",
			"input.context.customPlaceholder": "사용자 지정 정수(예: 256000)",
			"input.context.apply": "적용",
			"input.context.clear": "지우기",
			"input.context.integer": "컨텍스트 길이는 정수여야 합니다 (2000-1000000)",
			"input.context.range": "컨텍스트 길이는 2000에서 1000000 사이여야 합니다",
			"model.panel.choose": "모델 선택",
			"model.panel.loading": "모델 디렉터리를 불러오는 중…",
			"model.panel.empty": "사용 가능한 모델이 없습니다",
			"model.panel.window": "창",
			"model.panel.noTarget": "이 모델에는 쓰기 가능한 설정 항목이 없습니다",
			"model.panel.unavailable": "이 세션의 모델 디렉터리를 사용할 수 없습니다",
			"model.panel.family": "티어 제품군",
			"model.panel.familyUnknown": "인식되지 않음",
			"model.panel.suggested": "권장 %f: %e",
			"sync.title": "티어 동기화",
			"sync.note": "카탈로그 데이터는 %d 기준. 제안만 하며, 덮어쓰기를 체크하지 않으면 기존 선언을 덮지 않습니다.",
			"sync.overwrite": "기존 덮어쓰기",
			"sync.run": "모두 동기화",
			"sync.empty": "동기화 대상 없음",
			"sync.done": "동기화 완료",
			"sync.error": "일부 쓰기 실패",
			"sync.catalog": "파악한 모델 티어(%d개 그룹)",
			"sync.catalog.levels": "수준",
			"sync.catalog.toggle": "켜기/끄기만",
			"sync.catalog.none": "effort 미지원",
			"comp.title": "압축 임계값",
			"comp.note": "트리거/유지 비율(전역 기본 %t / %r). 편집한 모델만 modelPolicies에 기록하며 auto 스위치는 변경하지 않습니다.",
			"comp.threshold": "트리거",
			"comp.retain": "유지",
			"comp.apply": "임계값 적용",
			"skip.declared": "건너뜀(이미 존재)",
			"skip.host-managed": "건너뜀(호스트 관리)",
			"skip.unrecognized": "건너뜀(미인식)",
			"skip.low-confidence": "건너뜀(미검증)",
			"skip.no-wire": "건너뜀(매핑 없음)",
			"input.effort.title": "추론 강도",
			"panel.search.placeholder": "모델 검색…",
			"panel.team.label": "에이전트 팀 협업",
			"panel.team.on": "켜짐",
			"panel.team.off": "꺼짐",
			"panel.team.description": "이 세션의 에이전트 팀 협업",
			"panel.team.failed": "전환 실패: ",
			"panel.team.disable": "에이전트 팀을 중지할까요?",
			"panel.team.disableWarning": "중지하면 이 세션은 팀을 사용하지 않습니다.",
			"panel.team.cancel": "취소",
			"panel.team.confirmDisable": "중지 확인",
			"subagentMaxDepth": "최대 재귀 깊이",
			"subagentMaxActive": "하위 에이전트 병렬 상한",
			"saveFailed": "저장 실패",
			"card.takeoverUi": "모델 UI 인수",
			"card.takeoverUiHint": "켜면 이 플러그인이 입력창의 모델 선택을 자체 패널(행별 컨텍스트/레벨 편집 + 검색)로 대체합니다. 끄면(기본) 공식 팝업이 유지되며 auto 레벨은 계속 표시되고 검색과 로딩은 표준 셀렉터가 담당합니다. 변경이 즉시 반영됩니다(새로고침 불필요).",
			"card.contextRing": "컨텍스트 링 표시",
			"card.contextRingHint": "켜면(기본) 모델 선택기 오른쪽에 이 플러그인의 컨텍스트 사용량 링을 표시합니다. 끄면 이 링을 그리지 않고 호스트 기본 컨텍스트 표시만 사용합니다. 모델 UI 인수가 켜져 있을 때만 적용됩니다.",
			"card.capabilities.apiUnsupported": "이 제공자는 openai-completions 이외 프로토콜을 사용합니다: thinkingFormat / supportsReasoningEffort 는 openai-completions 전용 필드이므로 여기서 제공하지 않습니다(기록하면 호스트가 providers 전체를 거부합니다). 사고 스위치는 영향받지 않습니다 — protocol 중립적인 reasoningEfforts 를 기록하면 pi-ai 가 프로토콜별로 네이티브 변환합니다.",
			"card.capabilities.thinkingNative": "사고 스위치는 모든 프로토콜에서 체크할 수 있습니다: protocol 중립적인 reasoningEfforts 를 기록하고 pi-ai 가 각 프로토콜에서 네이티브 변환합니다(Anthropic 사고 예산 / Responses reasoning effort). thinkingFormat / supportsReasoningEffort 는 openai-completions 전용이며, 해당 프로토콜에서 사고 모델로 선언한 경우에만 표시됩니다.",
			"card.capabilities.staleCompat": "구버전이 이 모델 행에 강제로 주입한 openai-completions 전용 필드",
			"card.capabilities.stripStaleCompat": "이 잔여 필드 제거",
			"card.dsContextTitle": "공식 DeepSeek 모델 컨텍스트 상한",
			"input.effort.default": "공급자 기본값",
			"input.effort.reset": "공급자 기본값으로 복원",
			"card.capabilities.failed": "저장 실패: 값이 거부되었거나 충돌합니다. 확인하세요.",
			"trace.label": "Effort 궤적",
			"trace.empty": "이 세션에는 아직 확정된 요청 레벨이 없습니다.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "수동",
			"trace.title": "Effort 궤적",
			"trace.subtitle": "이 세션에서 각 요청이 실제로 보낸 레벨입니다. 연속된 동일 레벨은 한 구간으로 묶습니다(최신순).",
			"trace.summary.requests": "회 요청",
			"trace.summary.runs": "구간",
			"trace.summary.autoRuns": "구간은 auto 결정",
			"trace.summary.peak": "최고",
			"trace.summary.hint": "T=턴 · S=단계",
			"trace.note.attribution": "참고: 0.2.2부터 호스트는 요청 단계에서 레벨 변경을 금지하므로, 이 플러그인(엄격 라인)은 한 단계 앞서 `model/selection`을 직접 기록합니다. 따라서 \"수동\"은 로그의 마지막 선택이 구체적 레벨이었다는 뜻일 뿐, 사람의 클릭을 의미하지 않습니다.",
			"trace.intent.default": "기본",
			"trace.intent.unknown": "기록 없음",
			"trace.intent.scheduler": "플러그인",
			"trace.intent.unknownHint": "이 레벨 변경에 대응하는 선택 기록이 세션 로그에 없습니다(0.2.2 이후 엄격 라인에서는 플러그인이 직접 model/selection을 기록하며 그 기록은 로그에 남지 않습니다)",
			"trace.summary.switches": "모델 전환",
			"trace.dir.up": "이전 구간보다 상향, %n회 요청",
			"trace.dir.down": "이전 구간보다 하향, %n회 요청",
			"trace.dir.flat": "레벨은 같고 선택만 변경, %n회 요청",
			"trace.dir.start": "이 세션의 첫 레벨, %n회 요청",
			"ring.title": "컨텍스트 확인",
			"ring.used": "사용됨",
			"ring.remaining": "남음",
			"ring.window": "컨텍스트 창",
			"ring.percent": "점유율",
			"ring.system": "시스템 프롬프트",
			"ring.tools": "도구 정의",
			"ring.messages": "대화 메시지",
			"ring.warning": "컨텍스트가 거의 가득 찼습니다. 컨텍스트를 압축하거나 새 세션을 시작하세요.",
			"ring.aria": "컨텍스트 사용률 %n",
			"ring.unset": "이번 턴에는 아직 사용량이 없습니다",
			"ring.billing": "캐시 과금",
			"ring.bill.step": "현재 단계",
			"ring.bill.turn": "현재 턴",
			"ring.bill.session": "세션 누적",
			"ring.bill.cacheRead": "캐시 적중",
			"ring.bill.cacheMiss": "캐시 미스",
			"ring.bill.output": "출력",
			"ring.bill.fullMiss": "완전 미스",
			"ring.bill.rounds": "단계",
			"ring.bill.peak": "피크 요금",
			"ring.bill.offPeak": "비피크 요금",
			"ring.bill.flat": "정액",
			"ring.bill.unpriced": "미과금",
			"ring.bill.custom": "사용자 지정 요금으로 과금",
			"ring.bill.pricedAs": "%n 요금으로 과금",
			"ring.bill.priced": "카탈로그 요금으로 과금",
			"ring.bill.estimate": "카탈로그 외 추정 요금",
			"ring.bill.uncalibrated": "미보정·참고용"
		};
		/** French dictionary (keys mirror zh). */
		const fr = {
			"card.title": "Niveaux de réflexion",
			"family.title": "Paramètres des plugins Qizi",
			"card.description": "Choisissez Auto dans le sélecteur de modèle : le plugin planifie low / high / max selon l'historique des appels d'outils avant de soumettre l'effort à l'API. Configurez ici le niveau par défaut, les limites du planificateur et les capacités par modèle (niveau → valeur envoyée à la passerelle).",
			"card.level": "Niveau par défaut",
			"card.level.off": "off — désactiver la réflexion (manuel uniquement, jamais auto-sélectionné)",
			"card.level.on": "on — activer la réflexion (modèles à bascule uniquement ; envoie enable_thinking, jamais d'effort)",
			"card.level.minimal": "minimal — minimum (tâches très légères)",
			"card.level.low": "low — bas (tours économiques restent économiques)",
			"card.level.medium": "medium — moyen",
			"card.level.high": "high — élevé (valeur officielle par défaut)",
			"card.level.xhigh": "xhigh — très élevé",
			"card.level.max": "max — maximum (tâches lourdes)",
			"card.level.auto": "auto — planification depuis l'historique des outils (par défaut)",
			"card.subagentLevel": "Palier du sous-agent",
			"card.subagentLevel.inherit": "Hériter du parent",
			"card.subagentLevelHint": "Palier distinct pour les sous-agents délégués ; « Hériter du parent » conserve le niveau par défaut. Inactif si l'hôte n'expose pas agent.options.subagentDepth.",
			"card.enabled": "Activé",
			"card.allowDowngrade": "Autoriser la rétrogradation (auto peut descendre à low)",
			"card.allowUpgrade": "Autoriser la montée (auto peut monter à max)",
			"card.defaultPricing": "Tarification hors catalogue",
			"card.simpleTools": "Liste d'outils simples (rétrogradation auto)",
			"card.simpleToolsHint": "Noms d'outils séparés par virgule ou espace, ajoutés à l'ensemble interne des « outils bon marché et déterministes » (ex. shell, pwsh, web_fetch). En mode auto, une étape composée uniquement de ces appels courts passe à low. L'ensemble interne couvre déjà bash/terminal/shell/pwsh ; utilisez ce champ pour les noms propres à l'hôte.",
			"card.simpleToolsRegex": "Liste regex d'outils simples (déclassement auto)",
			"card.simpleToolsRegexHint": "Une regex JavaScript par entrée (pas d'ancrage automatique — écrivez votre ^ ; insensible à la casse), en complément de la liste littérale ci-dessus et comptée dans le même ratio. Les motifs testent à la fois le nom complet et le nom nu sans ops_ — « ^ops_.* » couvre toute la famille dsh-ops d'un coup. Les entrées invalides sont ignorées avec un avertissement unique.",
			"card.defaultPricingHint": "Comment tarifer les modèles absents du catalogue (y compris les modèles de passerelle apportés par d'autres plugins) ; les modèles catalogués gardent leurs tarifs. Les changements ne touchent que les nouvelles lignes.",
			"card.defaultPricing.estimate": "estimate — estimation par prix type (non calibrée, à titre indicatif ; par défaut)",
			"card.defaultPricing.cn": "cn — palier calibré CNY (hors catalogue : estimation au prix type)",
			"card.defaultPricing.global": "global — palier calibré USD (hors catalogue estimé tant que les lignes USD manquent)",
			"card.defaultPricing.custom": "custom — tarifs saisis (non facturé sans ligne complète)",
			"card.defaultPricing.off": "off — ne pas facturer (hors catalogue affiche « non facturé »)",
			"card.unavailable": "Espace de noms des paramètres indisponible : assurez-vous que dsh-thinking-levels est assemblé dans ce profil.",
			"card.readonly": "Lecture seule",
			"card.capabilities": "Capacités du modèle (fournisseurs personnalisés llm-pi-ai)",
			"card.capabilities.hint": "Lit et écrit directement la configuration llm-pi-ai : cochez un niveau et saisissez la valeur exacte envoyée à la passerelle (ex. high → ultra) ; laisser off vide signifie « ne pas envoyer ». Vision contrôle l'entrée d'image ; le bouton de réflexion pilote enable_thinking ; thinkingFormat choisit la sérialisation wire.",
			"card.capabilities.empty": "Aucun fournisseur personnalisé n'a de modèles configurés dans llm-pi-ai. Ajoutez d'abord un fournisseur et des modèles dans Paramètres → Modèles.",
			"card.capabilities.unavailable": "L'espace de noms des paramètres llm-pi-ai est indisponible.",
			"card.capabilities.none": "(aucun modèle)",
			"card.capabilities.search": "Rechercher des modèles par nom ou ID…",
			"card.capabilities.noMatches": "Aucun modèle correspondant",
			"card.capabilities.quickSettings": "Paramètres rapides",
			"card.capabilities.presetOfficial": "Appliquer à tous : Off / High / Max (style officiel DeepSeek)",
			"card.capabilities.presetGeneric": "Appliquer à tous : Off / Low / Medium / High (générique)",
			"card.capabilities.vendor": "Fournisseur",
			"card.capabilities.developerRole": "La passerelle rejette le rôle developer",
			"card.capabilities.developerRoleHint": "Commutateur de compatibilité officiel (dsh ≥ v0.1.0-rc.8) : écrit compat.supportsDeveloperRole: false au niveau de la route pour que le prompt système soit envoyé avec le rôle system — corrige l'erreur Unexpected message role 400 sur les passerelles vLLM / SGLang. Décocher supprime le champ et restaure l'héritage.",
			"card.capabilities.takeover": "Prise en charge tierce",
			"card.capabilities.takeoverHint": "Une fois coché, les requêtes de modèle de cette route passent par le transport dsh-llm-openai-completions (envoi multimodal réel, garde de modalité, injection de prompt) et pi-ai sort. Écrit la liste providers du transport lui-même ; décocher retire la route. Le transport doit être installé.",
			"card.capabilities.takeoverHintAbsent": "Le transport dsh-llm-openai-completions n est pas installé — installez-le et activez-le pour la prise en charge par route.",
			"card.capabilities.expandProvider": "Déplier le fournisseur",
			"card.capabilities.collapseProvider": "Replier le fournisseur",
			"card.capabilities.openModelSettings": "Ouvrir les paramètres du modèle",
			"card.capabilities.closeModelSettings": "Replier les paramètres du modèle",
			"card.capabilities.vision": "Modèle vision",
			"card.capabilities.video": "Entrée vidéo",
			"card.capabilities.audio": "Entrée audio",
			"card.capabilities.pdf": "Entrée PDF",
			"card.capabilities.mediaHint": "Les déclarations vidéo/audio sont écrites dans les extraInputs du transport repris (l’énumération input du modèle hôte n’accepte que text|image). Effectif uniquement lorsque la route est reprise ; sinon les blocs concernés sont refusés ou masqués selon modalFallback.",
			"card.masterTakeover": "Prise de contrôle maître",
			"card.masterTakeoverHint": "Interrupteur maître : son état est reflété dans le enabled du transport à chaque démarrage (seul rédacteur). Les cases de prise de contrôle tierce par route ne gèrent que l’appartenance ; master off, cocher une route allume cet interrupteur.",
			"card.capabilities.thinking": "Modèle de réflexion",
			"card.capabilities.supportsEffort": "Prend en charge think effort",
			"card.capabilities.efforts": "Niveaux de réflexion (cochez, puis saisissez la valeur wire)",
			"card.capabilities.wirePlaceholder": "Valeur wire, ex. ultra",
			"card.capabilities.offPlaceholder": "Vide = ne pas envoyer",
			"card.capabilities.atLeastThinking": "Sélectionnez au moins un niveau de réflexion (autre que off)",
			"card.capabilities.applyLevel": "Appliquer les niveaux",
			"card.capabilities.restoreDefault": "Restaurer les valeurs par défaut",
			"card.capabilities.applySuggested": "Appliquer la suggestion",
			"card.capabilities.appliedSuggested": "Niveaux suggérés appliqués",
			"card.capabilities.suggestedLevels": "Niveaux suggérés : %s",
			"card.capabilities.suggestedUnrecognized": "La famille de paliers de ce modèle n'est pas reconnue",
			"card.capabilities.suggestedLowConfidence": "Les niveaux de cette famille ne sont pas confirmés de première main ; rien n'a été écrit",
			"card.capabilities.suggestedToggle": "Ce modèle ne gère qu'un interrupteur de réflexion, sans gradient de niveaux",
			"card.capabilities.suggestedNoEffort": "Ce modèle ne prend pas en charge reasoning_effort",
			"card.capabilities.unsaved": "Non enregistré",
			"card.capabilities.saveChanges": "Enregistrer les modifications",
			"card.capabilities.saved": "Enregistré",
			"card.capabilities.thinkingFormat": "Format de réflexion",
			"card.capabilities.thinkingFormat.inherit": "Hériter",
			"card.capabilities.contextWindow": "Limite de fenêtre de contexte",
			"card.capabilities.contextCustomPlaceholder": "Entier personnalisé, ex. 256000",
			"card.capabilities.contextClear": "Effacer",
			"card.capabilities.contextInteger": "La longueur du contexte doit être un entier (2000-1000000)",
			"card.capabilities.contextRange": "La longueur du contexte doit être comprise entre 2000 et 1000000",
			"card.capabilities.contextHint": "Choisissez un préréglage ou saisissez un entier (2000–1000000) ; écrit dans llm-pi-ai pour la pression/compression du contexte et appliqué à la requête suivante sans redémarrage.",
			"card.sampling.title": "Paramètres d'échantillonnage (routes reprises uniquement)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "non défini",
			"card.sampling.clear": "Effacer",
			"card.sampling.invalid": "Hors plage",
			"card.sampling.hint": "Écrit dans la table `sampling` du transport, actif dès la requête suivante. topK n'est pas envoyé sur le protocole openai-responses et minP uniquement sur openai-completions. repetition_penalty / presence_penalty : 1.0 / 0.0 = désactivé ; la valeur configurée est le plancher et le garde ne fait que l'augmenter ; envoyés uniquement sur la face openai-completions (le transport les abandonne selon le protocole — ce n'est pas un échec d'écriture).",
			"card.sampling.inactive": "Cette route n'est pas reprise par un tiers : l'échantillonnage n'est injecté qu'après reprise, ce bloc est donc désactivé.",
			"card.sampling.inherited": "Cette ligne n'a pas d'entrée propre et hérite du repli au niveau du fournisseur (affiché en placeholder).",
			"card.sampling.presetGreedy": "Préréglage : glouton",
			"card.sampling.presetMinP": "Préréglage : garder l'échantillonnage",
			"input.context.title": "Fenêtre de contexte",
			"input.context.globalHint": "S'applique globalement à toutes les sessions utilisant ce modèle (Effacer restaure la valeur par défaut)",
			"input.context.unset": "Non défini",
			"input.context.custom": "Personnalisé",
			"input.context.noModel": "Aucun modèle de session",
			"input.context.customPlaceholder": "Entier personnalisé, ex. 256000",
			"input.context.apply": "Appliquer",
			"input.context.clear": "Effacer",
			"input.context.integer": "La longueur du contexte doit être un entier (2000-1000000)",
			"input.context.range": "La longueur du contexte doit être comprise entre 2000 et 1000000",
			"model.panel.choose": "Choisir un modèle",
			"model.panel.loading": "Chargement du répertoire de modèles…",
			"model.panel.empty": "Aucun modèle disponible",
			"model.panel.window": "Fenêtre",
			"model.panel.noTarget": "Aucune entrée de configuration inscriptible pour ce modèle",
			"model.panel.unavailable": "Le répertoire de modèles est indisponible pour cette session",
			"model.panel.family": "Famille de paliers",
			"model.panel.familyUnknown": "Non reconnu",
			"model.panel.suggested": "%f suggéré : %e",
			"sync.title": "Synchroniser les paliers",
			"sync.note": "Données du catalogue prises le %d ; suggestions seulement. Vos déclarations ne sont jamais écrasées sauf case cochée.",
			"sync.overwrite": "Écraser l'existant",
			"sync.run": "Tout synchroniser",
			"sync.empty": "Aucun modèle à synchroniser",
			"sync.done": "Synchronisation terminée",
			"sync.error": "Échecs d'écriture",
			"sync.catalog": "Paliers de modèles connus (%d familles)",
			"sync.catalog.levels": "Niveaux",
			"sync.catalog.toggle": "Interrupteur seul",
			"sync.catalog.none": "Effort non pris en charge",
			"comp.title": "Seuils de compactage",
			"comp.note": "Ratios déclencheur/conservation (par défaut %t / %r). Seuls les modèles modifiés reçoivent une entrée modelPolicies ; le switch auto est intact.",
			"comp.threshold": "Déclencheur",
			"comp.retain": "Conservation",
			"comp.apply": "Appliquer les seuils",
			"skip.declared": "Ignorer (déjà déclaré)",
			"skip.host-managed": "Ignorer (géré par l'hôte)",
			"skip.unrecognized": "Ignorer (non reconnu)",
			"skip.low-confidence": "Ignorer (non vérifié)",
			"skip.no-wire": "Ignorer (sans correspondance)",
			"input.effort.title": "Effort de raisonnement",
			"panel.search.placeholder": "Rechercher des modèles…",
			"panel.team.label": "Collaboration d’équipe d’agents",
			"panel.team.on": "Activée",
			"panel.team.off": "Désactivée",
			"panel.team.description": "Collaboration d’équipe d’agents pour cette session",
			"panel.team.failed": "Échec du basculement : ",
			"panel.team.disable": "Arrêter l’équipe d’agents ?",
			"panel.team.disableWarning": "La session n’utilisera plus l’équipe d’agents.",
			"panel.team.cancel": "Annuler",
			"panel.team.confirmDisable": "Confirmer l’arrêt",
			"subagentMaxDepth": "Profondeur de récursion maximale",
			"subagentMaxActive": "Limite de parallélisme des sous-agents",
			"saveFailed": "Échec de l’enregistrement",
			"card.takeoverUi": "Reprise de l'UI modèle",
			"card.takeoverUiHint": "Activé, ce plugin remplace le sélecteur de modèle du composeur par son propre panneau (éditeurs contexte/niveau par ligne + recherche). Désactivé (défaut), la popup officielle reste en place — le niveau auto apparaît toujours, recherche et chargement appartiennent au sélecteur d'origine. Le changement s’applique immédiatement, sans rechargement.",
			"card.contextRing": "Afficher l’anneau de contexte",
			"card.contextRingHint": "Activé (par défaut) : affiche l’anneau de capacité de contexte de ce plugin à droite du sélecteur de modèle. Désactivé : l’anneau n’est pas rendu et l’indicateur de contexte natif de l’hôte reste la seule lecture. Ne s’applique que lorsque la reprise de l’UI modèle est activée.",
			"card.capabilities.apiUnsupported": "Ce fournisseur utilise un protocole autre qu'openai-completions : thinkingFormat / supportsReasoningEffort sont des champs propres à openai-completions et ne sont pas proposés ici (une écriture qui les porte est rejetée en bloc par l'hôte). L'interrupteur de réflexion n'est pas affecté : il écrit reasoningEfforts, neutre au protocole, que pi-ai traduit nativement.",
			"card.capabilities.thinkingNative": "L'interrupteur de réflexion est disponible sur tous les protocoles : il écrit reasoningEfforts, neutre au protocole, que pi-ai traduit nativement (budget de réflexion Anthropic / reasoning effort Responses). thinkingFormat / supportsReasoningEffort sont propres à openai-completions et n'apparaissent qu'une fois le modèle déclaré réflexif sur ce protocole.",
			"card.capabilities.staleCompat": "champs propres à openai-completions qu une version antérieure a forcés sur cette ligne de modèle",
			"card.capabilities.stripStaleCompat": "Supprimer ces résidus",
			"card.dsContextTitle": "Fenêtres de contexte DeepSeek officielles",
			"input.effort.default": "Valeur par défaut du fournisseur",
			"input.effort.reset": "Restaurer la valeur par défaut du fournisseur",
			"card.capabilities.failed": "Échec de l'enregistrement : la valeur a été rejetée ou est en conflit. Vérifiez-la.",
			"trace.label": "Trace des efforts",
			"trace.empty": "Aucun niveau de requête validé dans cette session pour l'instant.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "manuel",
			"trace.title": "Trace des efforts",
			"trace.subtitle": "Le niveau réellement envoyé à chaque requête de cette session ; les niveaux identiques consécutifs sont regroupés (le plus récent en haut).",
			"trace.summary.requests": "requêtes",
			"trace.summary.runs": "segments",
			"trace.summary.autoRuns": "segments planifiés par auto",
			"trace.summary.peak": "pic",
			"trace.summary.hint": "T=tour · S=étape",
			"trace.note.attribution": "Remarque : depuis 0.2.2 l’hôte interdit de changer le niveau au moment de la requête ; ce plugin (ligne stricte) écrit donc lui-même `model/selection` une étape à l’avance. L’étiquette « manuel » signifie seulement que la dernière sélection du journal était un niveau concret, pas forcément un clic humain.",
			"trace.intent.default": "par défaut",
			"trace.intent.unknown": "non enregistré",
			"trace.intent.scheduler": "planificateur",
			"trace.intent.unknownHint": "Ce changement de niveau n’a aucune sélection correspondante dans le journal (depuis 0.2.2, le plugin écrit lui-même model/selection et ces écritures n’atteignent pas le journal)",
			"trace.summary.switches": "changements de modèle",
			"trace.dir.up": "montée depuis le segment précédent, %n requête(s)",
			"trace.dir.down": "descente depuis le segment précédent, %n requête(s)",
			"trace.dir.flat": "même niveau, choix différent, %n requête(s)",
			"trace.dir.start": "premier niveau de la session, %n requête(s)",
			"ring.title": "Vérification du contexte",
			"ring.used": "Utilisé",
			"ring.remaining": "Restant",
			"ring.window": "Fenêtre de contexte",
			"ring.percent": "Occupation",
			"ring.system": "Prompt système",
			"ring.tools": "Définitions d’outils",
			"ring.messages": "Messages",
			"ring.warning": "Le contexte est presque plein — compactez le contexte ou démarrez une nouvelle session.",
			"ring.aria": "%n du contexte utilisé",
			"ring.unset": "Aucune consommation dans ce tour",
			"ring.billing": "Facturation du cache",
			"ring.bill.step": "Cette étape",
			"ring.bill.turn": "Ce tour",
			"ring.bill.session": "Total de la session",
			"ring.bill.cacheRead": "Lecture du cache",
			"ring.bill.cacheMiss": "Échec du cache",
			"ring.bill.output": "Sortie",
			"ring.bill.fullMiss": "Échecs complets",
			"ring.bill.rounds": "étapes",
			"ring.bill.peak": "Tarifs de pointe",
			"ring.bill.offPeak": "Tarifs creux",
			"ring.bill.flat": "Tarif fixe",
			"ring.bill.unpriced": "Non facturé",
			"ring.bill.custom": "facturé au tarif personnalisé",
			"ring.bill.pricedAs": "facturé comme %n",
			"ring.bill.priced": "facturé au tarif du catalogue",
			"ring.bill.estimate": "estimé hors catalogue",
			"ring.bill.uncalibrated": "non calibré — à titre indicatif"
		};
		/** German dictionary (keys mirror zh). */
		const de = {
			"card.title": "Denkstufen",
			"family.title": "Qizi-Plugin-Einstellungen",
			"card.description": "Wählen Sie Auto im Modellselektor: Das Plugin plant low / high / max anhand des Tool-Aufrufverlaufs, bevor der API-Aufwand übermittelt wird. Hier konfigurieren Sie die Standardstufe, Planer-Grenzen und Modellfähigkeiten (Stufe → Gateway-Drahtwert-Zuordnung).",
			"card.level": "Standardstufe",
			"card.level.off": "off — Denken deaktivieren (nur manuell, nie automatisch gewählt)",
			"card.level.on": "on — Denken aktivieren (nur Umschaltmodelle; sendet enable_thinking, nie einen Aufwand)",
			"card.level.minimal": "minimal — geringst (sehr leichte Aufgaben)",
			"card.level.low": "low — niedrig (günstige Runden bleiben günstig)",
			"card.level.medium": "medium — mittel",
			"card.level.high": "high — hoch (offizieller Standard)",
			"card.level.xhigh": "xhigh — extra hoch",
			"card.level.max": "max — maximal (schwere Aufgaben)",
			"card.level.auto": "auto — Planung aus Tool-Verlauf (Standard)",
			"card.subagentLevel": "Subagent-Stufe",
			"card.subagentLevel.inherit": "Vater erben",
			"card.subagentLevelHint": "Eigene Stufe für delegierte Subagenten; „Vater erben\" nutzt die obige Standardstufe. Inaktiv, wenn der Host agent.options.subagentDepth nicht exposes.",
			"card.enabled": "Aktiviert",
			"card.allowDowngrade": "Herabstufung erlauben (auto kann auf low fallen)",
			"card.allowUpgrade": "Hochstufung erlauben (auto kann auf max steigen)",
			"card.defaultPricing": "Preis außerhalb des Katalogs",
			"card.simpleTools": "Allowlist einfacher Tools (Auto-Downgrade)",
			"card.simpleToolsHint": "Durch Komma oder Leerzeichen getrennte Tool-Namen, die der internen Menge „billige und deterministische Tools“ hinzugefügt werden (z. B. shell, pwsh, web_fetch). Im Auto-Modus sinkt ein Schritt, der nur aus diesen kurzen Aufrufen besteht, auf low. Die interne Menge enthält bereits bash/terminal/shell/pwsh; nutzen Sie dieses Feld für hostspezifische Namen.",
			"card.simpleToolsRegex": "Regex-Liste einfacher Tools (Auto-Downgrade)",
			"card.simpleToolsRegexHint": "Ein JavaScript-Regex pro Eintrag (kein automatischer Anker — ^ selbst schreiben; Groß-/Kleinschreibung ignoriert), neben der Literal-Liste oben und in derselben Quote gezählt. Muster prüfen BOTH den vollständigen Tool-Namen und den ohne ops_ — „^ops_.*“ deckt die ganze dsh-ops-Familie auf einen Schlag ab. Ungültige Einträge werden mit einer einmaligen Warnung übersprungen.",
			"card.defaultPricingHint": "Bepreisung von Modellen ohne Katalogeintrag (inkl. Gateway-Modelle anderer Plugins); katalogisierte Modelle nutzen immer ihre Katalogpreise. Änderungen wirken nur auf neue Buchungen.",
			"card.defaultPricing.estimate": "estimate — Schätzung über Typicalpreis (unkalibriert, nur Referenz; Standard)",
			"card.defaultPricing.cn": "cn — Kalibrierungsstufe CNY (ohne Katalogeintrag weiterhin Typicalpreis-Schätzung)",
			"card.defaultPricing.global": "global — Kalibrierungsstufe USD (ohne Katalogeintrag geschätzt, bis USD-Zeilen ergänzt sind)",
			"card.defaultPricing.custom": "custom — eigene Preise (ohne vollständige Zeile unbestückt)",
			"card.defaultPricing.off": "off — nicht abrechnen (ohne Katalogeintrag „nicht abgerechnet“)",
			"card.unavailable": "Einstellungs-Namensraum nicht verfügbar: Stellen Sie sicher, dass dsh-thinking-levels in diesem Profil eingebunden ist.",
			"card.readonly": "Schreibgeschützt",
			"card.capabilities": "Modellfähigkeiten (llm-pi-ai benutzerdefinierte Anbieter)",
			"card.capabilities.hint": "Liest und schreibt die llm-pi-ai-Konfiguration direkt: Aktivieren Sie eine Stufe und geben Sie den genauen Wert ein, der an das Gateway gesendet wird (z. B. high → ultra); off leer lassen bedeutet „nicht senden\". Vision steuert die Bild-Eingabe; der Denk-Schalter treibt enable_thinking; thinkingFormat wählt die Wire-Serialisierung.",
			"card.capabilities.empty": "Kein benutzerdefinierter Anbieter hat Modelle in llm-pi-ai konfiguriert. Fügen Sie zuerst einen Anbieter und Modelle unter Einstellungen → Modelle hinzu.",
			"card.capabilities.unavailable": "Der llm-pi-ai Einstellungs-Namensraum ist nicht verfügbar.",
			"card.capabilities.none": "(keine Modelle)",
			"card.capabilities.search": "Modelle nach Name oder ID suchen…",
			"card.capabilities.noMatches": "Keine passenden Modelle",
			"card.capabilities.quickSettings": "Schnelleinstellungen",
			"card.capabilities.presetOfficial": "Auf alle anwenden: Off / High / Max (offizieller DeepSeek-Stil)",
			"card.capabilities.presetGeneric": "Auf alle anwenden: Off / Low / Medium / High (generisch)",
			"card.capabilities.vendor": "Anbieter",
			"card.capabilities.developerRole": "Gateway lehnt die Entwickler-Rolle ab",
			"card.capabilities.developerRoleHint": "Offizieller Kompatibilitätsschalter (dsh ≥ v0.1.0-rc.8): Schreibt compat.supportsDeveloperRole: false auf Routenebene, damit der System-Prompt als Rolle system gesendet wird — behebt den Unexpected message role 400 auf vLLM / SGLang Gateways. Deaktivieren löscht das Feld und stellt die Vererbung wieder her.",
			"card.capabilities.takeover": "Third-Party-Übernahme",
			"card.capabilities.takeoverHint": "Ist dies aktiviert, werden die Modellanfragen dieser Route durch die dsh-llm-openai-completions-Transportschicht geleitet (echtes Multimodal-Senden, Modalitäts-Gate, Prompt-Injection) und pi-ai tritt zurück. Schreibt die providers-Liste der Transportschicht selbst; Deaktivieren entfernt die Route. Die Transportschicht muss installiert sein.",
			"card.capabilities.takeoverHintAbsent": "Die Transportschicht dsh-llm-openai-completions ist nicht installiert — bitte zuerst installieren und aktivieren, um Routen gezielt zu übernehmen.",
			"card.capabilities.expandProvider": "Anbieter aufklappen",
			"card.capabilities.collapseProvider": "Anbieter einklappen",
			"card.capabilities.openModelSettings": "Modelleinstellungen öffnen",
			"card.capabilities.closeModelSettings": "Modelleinstellungen einklappen",
			"card.capabilities.vision": "Vision-Modell",
			"card.capabilities.video": "Videoeingabe",
			"card.capabilities.audio": "Audioeingabe",
			"card.capabilities.pdf": "PDF-Eingabe",
			"card.capabilities.mediaHint": "Video/Audio-Deklarationen werden in die extraInputs des übernommenen Transports geschrieben (die Input-Enumeration der Host-Modellzeile akzeptiert nur text|image). Nur wirksam, während die Route übernommen ist; andernfalls werden passende Blöcke abgelehnt oder per modalFallback maskiert.",
			"card.masterTakeover": "Übernahme-Master",
			"card.masterTakeoverHint": "Hauptschalter: Der Zustand wird bei jedem Start in das enabled des Transports gespiegelt (einziger Schreiber). Die Routen-Häkchen der Übernahme durch Drittanbieter steuern nur die Mitgliedschaft; bei ausgeschaltetem Master leuchtet er beim Häkchen automatisch auf.",
			"card.capabilities.thinking": "Denkmodell",
			"card.capabilities.supportsEffort": "Unterstützt think effort",
			"card.capabilities.efforts": "Denkstufen (aktivieren, dann Drahtwert eingeben)",
			"card.capabilities.wirePlaceholder": "Drahtwert, z. B. ultra",
			"card.capabilities.offPlaceholder": "Leer = nicht senden",
			"card.capabilities.atLeastThinking": "Wählen Sie mindestens eine Denkstufe (außer off)",
			"card.capabilities.applyLevel": "Stufen anwenden",
			"card.capabilities.restoreDefault": "Standardwerte wiederherstellen",
			"card.capabilities.applySuggested": "Vorschlag übernehmen",
			"card.capabilities.appliedSuggested": "Vorgeschlagene Stufen übernommen",
			"card.capabilities.suggestedLevels": "Vorgeschlagene Stufen: %s",
			"card.capabilities.suggestedUnrecognized": "Die Stufenfamilie dieses Modells ist unbekannt",
			"card.capabilities.suggestedLowConfidence": "Die Stufen dieser Familie sind nicht aus erster Hand bestätigt; es wurde nichts geschrieben",
			"card.capabilities.suggestedToggle": "Dieses Modell bietet nur einen Denk-Schalter, keine Stufenabstufung",
			"card.capabilities.suggestedNoEffort": "Dieses Modell unterstützt reasoning_effort nicht",
			"card.capabilities.unsaved": "Ungespeichert",
			"card.capabilities.saveChanges": "Änderungen speichern",
			"card.capabilities.saved": "Gespeichert",
			"card.capabilities.thinkingFormat": "Denkformat",
			"card.capabilities.thinkingFormat.inherit": "Erben",
			"card.capabilities.contextWindow": "Kontextfenster-Limit",
			"card.capabilities.contextCustomPlaceholder": "Benutzerdefinierte Ganzzahl, z. B. 256000",
			"card.capabilities.contextClear": "Löschen",
			"card.capabilities.contextInteger": "Kontextlänge muss eine Ganzzahl sein (2000-1000000)",
			"card.capabilities.contextRange": "Kontextlänge muss zwischen 2000 und 1000000 liegen",
			"card.capabilities.contextHint": "Wählen Sie eine Voreinstellung oder geben Sie eine Ganzzahl ein (2000–1000000); wird in llm-pi-ai geschrieben für Kontextdruck/Komprimierung und gilt ab der nächsten Anfrage ohne Neustart.",
			"card.sampling.title": "Sampling-Parameter (nur übernommene Routen)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "nicht gesetzt",
			"card.sampling.clear": "Löschen",
			"card.sampling.invalid": "Außerhalb des Bereichs",
			"card.sampling.hint": "Wird in die `sampling`-Tabelle des Transports geschrieben, wirksam ab der nächsten Anfrage. topK wird im openai-responses-Protokoll nicht gesendet und minP nur bei openai-completions. repetition_penalty / presence_penalty: 1.0 / 0.0 = aus; der konfigurierte Wert ist die Untergrenze und der Guard hebt ihn nur an; nur auf der openai-completions-Fläche gesendet (der Transport verwirft sie protokollabhängig — das ist kein Schreibfehler).",
			"card.sampling.inactive": "Diese Route ist nicht unter Fremd-Übernahme: Sampling wird erst nach der Übernahme injiziert, daher ist dieser Block deaktiviert.",
			"card.sampling.inherited": "Diese Zeile hat keinen eigenen Eintrag und erbt den anbieterweiten Fallback (im Platzhalter angezeigt).",
			"card.sampling.presetGreedy": "Voreinstellung: gierig",
			"card.sampling.presetMinP": "Voreinstellung: Sampling behalten",
			"input.context.title": "Kontextfenster",
			"input.context.globalHint": "Gilt global für alle Sitzungen mit diesem Modell (Löschen stellt den Standard wieder her)",
			"input.context.unset": "Nicht festgelegt",
			"input.context.custom": "Benutzerdefiniert",
			"input.context.noModel": "Noch kein Sitzungsmodell",
			"input.context.customPlaceholder": "Benutzerdefinierte Ganzzahl, z. B. 256000",
			"input.context.apply": "Anwenden",
			"input.context.clear": "Löschen",
			"input.context.integer": "Kontextlänge muss eine Ganzzahl sein (2000-1000000)",
			"input.context.range": "Kontextlänge muss zwischen 2000 und 1000000 liegen",
			"model.panel.choose": "Modell wählen",
			"model.panel.loading": "Modellverzeichnis wird geladen…",
			"model.panel.empty": "Keine Modelle verfügbar",
			"model.panel.window": "Fenster",
			"model.panel.noTarget": "Kein beschreibbarer Konfigurationseintrag für dieses Modell",
			"model.panel.unavailable": "Das Modellverzeichnis ist für diese Sitzung nicht verfügbar",
			"model.panel.family": "Stufenfamilie",
			"model.panel.familyUnknown": "Nicht erkannt",
			"model.panel.suggested": "Empfohlen %f: %e",
			"sync.title": "Stufen synchronisieren",
			"sync.note": "Katalogdaten vom %d; nur Vorschläge. Eigene Angaben werden nur mit Haken überschrieben.",
			"sync.overwrite": "Vorhandenes überschreiben",
			"sync.run": "Alle synchronisieren",
			"sync.empty": "Keine Modelle zum Synchronisieren",
			"sync.done": "Synchronisation abgeschlossen",
			"sync.error": "Einige Schreibvorgänge fehlgeschlagen",
			"sync.catalog": "Bekannte Modellstufen (%d Familien)",
			"sync.catalog.levels": "Stufen",
			"sync.catalog.toggle": "Nur Schalter",
			"sync.catalog.none": "Kein Effort-Support",
			"comp.title": "Kompressionsschwellen",
			"comp.note": "Auslöser-/Behaltungsverhältnis (global %t / %r). Nur bearbeitete Modelle erhalten einen modelPolicies-Eintrag; der auto-Schalter bleibt unberührt.",
			"comp.threshold": "Auslöser",
			"comp.retain": "Behalten",
			"comp.apply": "Schwellen anwenden",
			"skip.declared": "Überspringen (vorhanden)",
			"skip.host-managed": "Überspringen (vom Host verwaltet)",
			"skip.unrecognized": "Überspringen (nicht erkannt)",
			"skip.low-confidence": "Überspringen (ungeprüft)",
			"skip.no-wire": "Überspringen (kein Mapping)",
			"input.effort.title": "Schlussfolgerungsaufwand",
			"panel.search.placeholder": "Modelle suchen…",
			"panel.team.label": "Agenten-Team-Zusammenarbeit",
			"panel.team.on": "Ein",
			"panel.team.off": "Aus",
			"panel.team.description": "Agenten-Team-Zusammenarbeit für diese Sitzung",
			"panel.team.failed": "Umschalten fehlgeschlagen: ",
			"panel.team.disable": "Agenten-Team stoppen?",
			"panel.team.disableWarning": "Die Sitzung nutzt das Agenten-Team dann nicht mehr.",
			"panel.team.cancel": "Abbrechen",
			"panel.team.confirmDisable": "Stoppen bestätigen",
			"subagentMaxDepth": "Maximale Rekursionstiefe",
			"subagentMaxActive": "Parallelitätslimit für Subagenten",
			"saveFailed": "Speichern fehlgeschlagen",
			"card.takeoverUi": "Modell-UI-Übernahme",
			"card.takeoverUiHint": "Ein: dieses Plugin ersetzt die Modellauswahl des Composers durch ein eigenes Panel (Kontext-/Stufen-Editoren je Zeile + Suche). Aus (Standard): die offizielle Popup bleibt — die auto-Stufe erscheint weiterhin; Suche und Laden übernimmt der mitgelieferte Wähler. Änderungen wirken sofort — neu laden ist nicht nötig.",
			"card.contextRing": "Kontextring anzeigen",
			"card.contextRingHint": "Ein (Standard): zeigt den Kontextkapazitätsring dieses Plugins rechts neben der Modellauswahl. Aus: Der Ring wird nicht gerendert; der mitgelieferte Kontextindikator des Hosts bleibt die einzige Anzeige. Gilt nur bei aktivierter Modell-UI-Übernahme.",
			"card.capabilities.apiUnsupported": "Dieser Provider nutzt ein anderes Protokoll als openai-completions: thinkingFormat / supportsReasoningEffort sind openai-completions-exklusive Felder und werden hier nicht angeboten (eine Schreiboperation damit wird vom Host als Ganzes abgelehnt). Der Thinking-Schalter ist nicht betroffen: er schreibt protokollneutral reasoningEfforts, die pi-ai protokollweit nativ übersetzt.",
			"card.capabilities.thinkingNative": "Der Thinking-Schalter ist auf jedem Protokoll verfügbar: er schreibt protokollneutral reasoningEfforts, die pi-ai nativ übersetzt (Anthropic-Thinking-Budget / Responses reasoning effort). thinkingFormat / supportsReasoningEffort sind openai-completions-exklusiv und erscheinen erst, wenn das Modell auf diesem Protokoll als Thinking-Modell deklariert ist.",
			"card.capabilities.staleCompat": "openai-completions-exklusive Felder, die eine ältere Version in diese Modellzeile gezwungen hat",
			"card.capabilities.stripStaleCompat": "Diese Reste entfernen",
			"card.dsContextTitle": "Kontextfenster der offiziellen DeepSeek-Modelle",
			"input.effort.default": "Anbieterstandard",
			"input.effort.reset": "Auf Anbieterstandard zurücksetzen",
			"card.capabilities.failed": "Speichern fehlgeschlagen: Der Wert wurde abgelehnt oder steht in Konflikt. Bitte überprüfen.",
			"trace.label": "Effort-Verlauf",
			"trace.empty": "In dieser Sitzung gibt es noch keine übermittelten Request-Stufen.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "manuell",
			"trace.title": "Effort-Verlauf",
			"trace.subtitle": "Die Stufe, mit der jede Anfrage dieser Sitzung tatsächlich gesendet wurde; aufeinanderfolgende gleiche Stufen werden zusammengefasst (neueste oben).",
			"trace.summary.requests": "Anfragen",
			"trace.summary.runs": "Abschnitte",
			"trace.summary.autoRuns": "Abschnitte von auto geplant",
			"trace.summary.peak": "Spitze",
			"trace.summary.hint": "T=Turn · S=Schritt",
			"trace.note.attribution": "Hinweis: Ab 0.2.2 verbietet der Host das Ändern der Stufe zur Request-Zeit; dieses Plugin (strikte Linie) schreibt `model/selection` daher selbst einen Schritt im Voraus. „Manuell“ heißt also nur, dass die letzte Auswahl im Log eine konkrete Stufe war — nicht zwingend ein menschlicher Klick.",
			"trace.intent.default": "Standard",
			"trace.intent.unknown": "nicht erfasst",
			"trace.intent.scheduler": "Planer",
			"trace.intent.unknownHint": "Für diese Stufenänderung gibt es keine passende Auswahl im Sitzungsprotokoll (ab 0.2.2 schreibt das Plugin selbst model/selection und diese Schreibvorgänge erreichen das Protokoll nicht)",
			"trace.summary.switches": "Modellwechsel",
			"trace.dir.up": "gegenüber dem vorigen Abschnitt erhöht, %n Anfrage(n)",
			"trace.dir.down": "gegenüber dem vorigen Abschnitt gesenkt, %n Anfrage(n)",
			"trace.dir.flat": "gleiche Stufe, andere Auswahl, %n Anfrage(n)",
			"trace.dir.start": "erste Stufe der Sitzung, %n Anfrage(n)",
			"ring.title": "Kontextprüfung",
			"ring.used": "Verwendet",
			"ring.remaining": "Verbleibend",
			"ring.window": "Kontextfenster",
			"ring.percent": "Auslastung",
			"ring.system": "System-Prompt",
			"ring.tools": "Werkzeugdefinitionen",
			"ring.messages": "Nachrichten",
			"ring.warning": "Der Kontext ist fast voll — verdichten Sie den Kontext oder starten Sie eine neue Sitzung.",
			"ring.aria": "%n des Kontexts verbraucht",
			"ring.unset": "In diesem Zug noch keine Nutzung",
			"ring.billing": "Cache-Abrechnung",
			"ring.bill.step": "Aktueller Schritt",
			"ring.bill.turn": "Aktueller Zug",
			"ring.bill.session": "Sitzungssumme",
			"ring.bill.cacheRead": "Cache-Treffer",
			"ring.bill.cacheMiss": "Cache-Fehltreffer",
			"ring.bill.output": "Ausgabe",
			"ring.bill.fullMiss": "Vollständige Fehltreffer",
			"ring.bill.rounds": "Schritte",
			"ring.bill.peak": "Spitzentarif",
			"ring.bill.offPeak": "Nebentarif",
			"ring.bill.flat": "Pauschaltarif",
			"ring.bill.unpriced": "Nicht abgerechnet",
			"ring.bill.custom": "zu eigenen Sätzen abgerechnet",
			"ring.bill.pricedAs": "als %n abgerechnet",
			"ring.bill.priced": "zu Katalogsätzen abgerechnet",
			"ring.bill.estimate": "außerhalb des Katalogs geschätzt",
			"ring.bill.uncalibrated": "unkalibriert — nur als Richtwert"
		};
		/** Italian dictionary (keys mirror zh). */
		const it = {
			"card.title": "Livelli di ragionamento",
			"family.title": "Impostazioni plugin Qizi",
			"card.description": "Scegli Auto nel selettore del modello: il plugin pianifica low / high / max in base alla cronologia delle chiamate degli strumenti prima di inviare l'effort all'API. Qui configuri il livello predefinito, i limiti dello scheduler e le capacità per modello (livello → valore wire inviato al gateway).",
			"card.level": "Livello predefinito",
			"card.level.off": "off — disabilita il ragionamento (solo manuale, mai scelto automaticamente)",
			"card.level.on": "on — abilita il ragionamento (solo modelli a commutazione; invia enable_thinking, mai un effort)",
			"card.level.minimal": "minimal — minimo (compiti molto leggeri)",
			"card.level.low": "low — basso (i round economici restano economici)",
			"card.level.medium": "medium — medio",
			"card.level.high": "high — alto (predefinito ufficiale)",
			"card.level.xhigh": "xhigh — molto alto",
			"card.level.max": "max — massimo (compiti pesanti)",
			"card.level.auto": "auto — pianificazione dalla cronologia strumenti (predefinito)",
			"card.subagentLevel": "Livello del subagent",
			"card.subagentLevel.inherit": "Eredita dal padre",
			"card.subagentLevelHint": "Livello separato per i subagent delegati; \"Eredita dal padre\" mantiene il livello predefinito. Inerte se l'host non espone agent.options.subagentDepth.",
			"card.enabled": "Abilitato",
			"card.allowDowngrade": "Consenti declassamento (auto può scendere a low)",
			"card.allowUpgrade": "Consenti avanzamento (auto può salire a max)",
			"card.defaultPricing": "Prezzi fuori catalogo",
			"card.simpleTools": "Elenco strumenti semplici (downgrade automatico)",
			"card.simpleToolsHint": "Nomi di strumenti separati da virgole o spazi, aggiunti all'insieme interno degli \"strumenti economici e deterministici\" (es. shell, pwsh, web_fetch). In modalità auto, un passo composto solo da queste chiamate brevi scende a low. L'insieme interno copre già bash/terminal/shell/pwsh; usa questo campo per nomi specifici dell'host.",
			"card.simpleToolsRegex": "Lista regex strumenti semplici (downgrade auto)",
			"card.simpleToolsRegexHint": "Una regex JavaScript per voce (nessun ancoraggio automatico — scrivi tu il ^; insensibile a maiuscole), a fianco della lista letterale sopra e conteggiata nello stesso rapporto. I pattern testano sia il nome completo sia il nome nudo senza ops_ — «^ops_.*» copre l'intera famiglia dsh-ops in una volta. Le voci non valide vengono saltate con un avviso una tantum.",
			"card.defaultPricingHint": "Come fatturare i modelli assenti dal catalogo (inclusi i modelli gateway di altri plugin); i modelli in catalogo usano sempre i propri prezzi. Le modifiche valgono solo per le nuove registrazioni.",
			"card.defaultPricing.estimate": "estimate — stima a prezzo tipico (non calibrata, solo indicativa; predefinito)",
			"card.defaultPricing.cn": "cn — livello calibrato CNY (fuori catalogo resta la stima a prezzo tipico)",
			"card.defaultPricing.global": "global — livello calibrato USD (fuori catalogo stimato finché mancano le righe USD)",
			"card.defaultPricing.custom": "custom — prezzi inseriti a mano (non fatturato senza riga completa)",
			"card.defaultPricing.off": "off — non fatturare (fuori catalogo mostra \"non fatturato\")",
			"card.unavailable": "Namespace delle impostazioni non disponibile: assicurati che dsh-thinking-levels sia integrato in questo profilo.",
			"card.readonly": "Sola lettura",
			"card.capabilities": "Capacità del modello (provider personalizzati llm-pi-ai)",
			"card.capabilities.hint": "Legge e scrive direttamente la configurazione llm-pi-ai: spunta un livello e inserisci il valore esatto inviato al gateway (es. high → ultra); lasciare off vuoto significa «non inviare». Vision controlla l'input immagine; l'interruttore di ragionamento guida enable_thinking; thinkingFormat sceglie la serializzazione wire.",
			"card.capabilities.empty": "Nessun provider personalizzato ha modelli configurati in llm-pi-ai. Aggiungi prima un provider e dei modelli in Impostazioni → Modelli.",
			"card.capabilities.unavailable": "Il namespace delle impostazioni llm-pi-ai non è disponibile.",
			"card.capabilities.none": "(nessun modello)",
			"card.capabilities.search": "Cerca modelli per nome o ID…",
			"card.capabilities.noMatches": "Nessun modello corrispondente",
			"card.capabilities.quickSettings": "Impostazioni rapide",
			"card.capabilities.presetOfficial": "Applica a tutti: Off / High / Max (stile ufficiale DeepSeek)",
			"card.capabilities.presetGeneric": "Applica a tutti: Off / Low / Medium / High (generico)",
			"card.capabilities.vendor": "Provider",
			"card.capabilities.developerRole": "Il gateway rifiuta il ruolo developer",
			"card.capabilities.developerRoleHint": "Interruttore di compatibilità ufficiale (dsh ≥ v0.1.0-rc.8): scrive compat.supportsDeveloperRole: false a livello di rotta così il prompt di sistema viene inviato come ruolo system — corregge l'errore Unexpected message role 400 su gateway vLLM / SGLang. Deselezionare elimina il campo e ripristina l'ereditarietà.",
			"card.capabilities.takeover": "Takeover di terze parti",
			"card.capabilities.takeoverHint": "Se selezionato, le richieste di modello di questa rotta passano per il trasporto dsh-llm-openai-completions (invio multimodale reale, gate di modalita, iniezione del prompt) e pi-ai esce. Scrive la lista providers del trasporto stesso; deselezionare rimuove la rotta. Richiede il trasporto installato.",
			"card.capabilities.takeoverHintAbsent": "Il trasporto dsh-llm-openai-completions non è installato — installarlo e attivarlo per il takeover per rotta.",
			"card.capabilities.expandProvider": "Espandi provider",
			"card.capabilities.collapseProvider": "Comprimi provider",
			"card.capabilities.openModelSettings": "Apri impostazioni modello",
			"card.capabilities.closeModelSettings": "Comprimi impostazioni modello",
			"card.capabilities.vision": "Modello vision",
			"card.capabilities.video": "Input video",
			"card.capabilities.audio": "Input audio",
			"card.capabilities.pdf": "Input PDF",
			"card.capabilities.mediaHint": "Le dichiarazioni video/audio vengono scritte negli extraInputs del transport preso in carico (l’enumerazione input della riga modello dell’host accetta solo text|image). Effettivo solo mentre la route è presa in carico; altrimenti i blocchi corrispondenti vengono rifiutati o mascherati secondo modalFallback.",
			"card.masterTakeover": "Takeover principale",
			"card.masterTakeoverHint": "Interruttore principale: lo stato viene specchiato nel enabled del transport a ogni avvio (unico scrittore). I check di takeover di terze parti per route gestiscono solo l’appartenenza; con il master spento, spuntando una route si accende automaticamente.",
			"card.capabilities.thinking": "Modello di ragionamento",
			"card.capabilities.supportsEffort": "Supporta think effort",
			"card.capabilities.efforts": "Livelli di ragionamento (spunta, poi inserisci il valore wire)",
			"card.capabilities.wirePlaceholder": "Valore wire, es. ultra",
			"card.capabilities.offPlaceholder": "Vuoto = non inviare",
			"card.capabilities.atLeastThinking": "Seleziona almeno un livello di ragionamento (diverso da off)",
			"card.capabilities.applyLevel": "Applica livelli",
			"card.capabilities.restoreDefault": "Ripristina predefiniti",
			"card.capabilities.applySuggested": "Applica suggerimento",
			"card.capabilities.appliedSuggested": "Livelli suggeriti applicati",
			"card.capabilities.suggestedLevels": "Livelli suggeriti: %s",
			"card.capabilities.suggestedUnrecognized": "La famiglia di livelli di questo modello non è riconosciuta",
			"card.capabilities.suggestedLowConfidence": "I livelli di questa famiglia non sono confermati in prima persona; non è stato scritto nulla",
			"card.capabilities.suggestedToggle": "Questo modello offre solo un interruttore di pensiero, senza gradazione di livelli",
			"card.capabilities.suggestedNoEffort": "Questo modello non supporta reasoning_effort",
			"card.capabilities.unsaved": "Non salvato",
			"card.capabilities.saveChanges": "Salva modifiche",
			"card.capabilities.saved": "Salvato",
			"card.capabilities.thinkingFormat": "Formato di ragionamento",
			"card.capabilities.thinkingFormat.inherit": "Eredita",
			"card.capabilities.contextWindow": "Limite finestra di contesto",
			"card.capabilities.contextCustomPlaceholder": "Intero personalizzato, es. 256000",
			"card.capabilities.contextClear": "Cancella",
			"card.capabilities.contextInteger": "La lunghezza del contesto deve essere un intero (2000-1000000)",
			"card.capabilities.contextRange": "La lunghezza del contesto deve essere compresa tra 2000 e 1000000",
			"card.capabilities.contextHint": "Scegli un predefinito o inserisci un intero (2000–1000000); scritto in llm-pi-ai per la pressione/compressione del contesto e applicato alla richiesta successiva senza riavvio.",
			"card.sampling.title": "Parametri di campionamento (solo rotte acquisite)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "non impostato",
			"card.sampling.clear": "Cancella",
			"card.sampling.invalid": "Fuori intervallo",
			"card.sampling.hint": "Scritto nella tabella `sampling` del trasporto, attivo dalla richiesta successiva. topK non viene inviato nel protocollo openai-responses e minP solo in openai-completions. repetition_penalty / presence_penalty: 1.0 / 0.0 = spento; il valore configurato è il minimo e la guardia lo alza soltanto; inviati solo sulla faccia openai-completions (il trasporto li scarta per protocollo — non è un errore di scrittura).",
			"card.sampling.inactive": "Questa rotta non è sotto acquisizione di terze parti: il campionamento viene iniettato solo dopo l'acquisizione, quindi questo blocco è disattivato.",
			"card.sampling.inherited": "Questa riga non ha una voce propria e eredita il fallback a livello di provider (mostrato nel segnaposto).",
			"card.sampling.presetGreedy": "Preset: greedy",
			"card.sampling.presetMinP": "Preset: mantieni campionamento",
			"input.context.title": "Finestra di contesto",
			"input.context.globalHint": "Si applica globalmente a tutte le sessioni che usano questo modello (Cancella ripristina il predefinito)",
			"input.context.unset": "Non impostato",
			"input.context.custom": "Personalizzato",
			"input.context.noModel": "Nessun modello di sessione",
			"input.context.customPlaceholder": "Intero personalizzato, es. 256000",
			"input.context.apply": "Applica",
			"input.context.clear": "Cancella",
			"input.context.integer": "La lunghezza del contesto deve essere un intero (2000-1000000)",
			"input.context.range": "La lunghezza del contesto deve essere compresa tra 2000 e 1000000",
			"model.panel.choose": "Scegli modello",
			"model.panel.loading": "Caricamento directory modelli…",
			"model.panel.empty": "Nessun modello disponibile",
			"model.panel.window": "Finestra",
			"model.panel.noTarget": "Nessuna voce di configurazione scrivibile per questo modello",
			"model.panel.unavailable": "La directory dei modelli non è disponibile per questa sessione",
			"model.panel.family": "Famiglia di livelli",
			"model.panel.familyUnknown": "Non riconosciuto",
			"model.panel.suggested": "%f consigliato: %e",
			"sync.title": "Sincronizza i livelli",
			"sync.note": "Dati del catalogo del %d; solo suggerimenti. Le dichiarazioni esistenti non vengono sovrascritte se non spunti l'opzione.",
			"sync.overwrite": "Sovrascrivi esistenti",
			"sync.run": "Sincronizza tutto",
			"sync.empty": "Nessun modello da sincronizzare",
			"sync.done": "Sincronizzazione completata",
			"sync.error": "Alcune scritture fallite",
			"sync.catalog": "Livelli dei modelli noti (%d famiglie)",
			"sync.catalog.levels": "Livelli",
			"sync.catalog.toggle": "Solo interruttore",
			"sync.catalog.none": "Effort non supportato",
			"comp.title": "Soglie di compressione",
			"comp.note": "Rapporti trigger/manutenzione (default %t / %r). Solo i modelli modificati ricevono una voce modelPolicies; l'interruttore auto resta invariato.",
			"comp.threshold": "Trigger",
			"comp.retain": "Manutenzione",
			"comp.apply": "Applica soglie",
			"skip.declared": "Salta (già dichiarato)",
			"skip.host-managed": "Salta (gestito dall'host)",
			"skip.unrecognized": "Salta (non riconosciuto)",
			"skip.low-confidence": "Salta (non verificato)",
			"skip.no-wire": "Salta (senza mappatura)",
			"input.effort.title": "Sforzo di ragionamento",
			"panel.search.placeholder": "Cerca modelli…",
			"panel.team.label": "Collaborazione del team di agenti",
			"panel.team.on": "Attiva",
			"panel.team.off": "Disattivata",
			"panel.team.description": "Collaborazione del team di agenti per questa sessione",
			"panel.team.failed": "Cambio non riuscito: ",
			"panel.team.disable": "Fermare il team di agenti?",
			"panel.team.disableWarning": "La sessione non userà più il team di agenti.",
			"panel.team.cancel": "Annulla",
			"panel.team.confirmDisable": "Conferma stop",
			"subagentMaxDepth": "Profondità massima di ricorsione",
			"subagentMaxActive": "Limite di parallelismo dei subagent",
			"saveFailed": "Salvataggio non riuscito",
			"card.takeoverUi": "Sostituzione UI modello",
			"card.takeoverUiHint": "Se attivo, questo plugin sostituisce il selettore modelli del compositore con un pannello proprio (editor contesto/livello per riga + ricerca). Se spento (predefinito) resta il popup ufficiale: il livello auto è comunque visibile, ricerca e caricamento sono a carico del selettore originale. La modifica ha effetto immediato, senza ricaricare.",
			"card.contextRing": "Mostra anello contesto",
			"card.contextRingHint": "Attivo (predefinito): mostra l’anello della capacità di contesto di questo plugin accanto al selettore dei modelli. Disattivo: l’anello non viene renderizzato e resta solo l’indicatore di contesto nativo dell’host. Vale solo con la sostituzione UI modello attiva.",
			"card.capabilities.apiUnsupported": "Questo provider usa un protocollo diverso da openai-completions: thinkingFormat / supportsReasoningEffort sono campi esclusivi di openai-completions e qui non vengono offerti (una scrittura che li contiene viene rifiutata in blocco dall host). L interruttore thinking non è interessato: scrive reasoningEfforts, neutro rispetto al protocollo, che pi-ai traduce nativamente.",
			"card.capabilities.thinkingNative": "L interruttore thinking è disponibile su ogni protocollo: scrive reasoningEfforts, neutro rispetto al protocollo, che pi-ai traduce nativamente (budget thinking Anthropic / reasoning effort Responses). thinkingFormat / supportsReasoningEffort sono esclusivi di openai-completions e compaiono solo dopo che il modello è dichiarato thinking su quel protocollo.",
			"card.capabilities.staleCompat": "campi esclusivi di openai-completions che una versione precedente ha forzato su questa riga di modello",
			"card.capabilities.stripStaleCompat": "Rimuovi questi residui",
			"card.dsContextTitle": "Finestra di contesto dei modelli DeepSeek ufficiali",
			"input.effort.default": "Predefinito del provider",
			"input.effort.reset": "Ripristina il predefinito del provider",
			"card.capabilities.failed": "Salvataggio non riuscito: il valore è stato rifiutato o è in conflitto. Verifica.",
			"trace.label": "Traccia degli effort",
			"trace.empty": "Nessun livello di richiesta confermato in questa sessione.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "manuale",
			"trace.title": "Traccia degli effort",
			"trace.subtitle": "Il livello realmente inviato a ogni richiesta di questa sessione; livelli identici consecutivi vengono raggruppati (più recenti in alto).",
			"trace.summary.requests": "richieste",
			"trace.summary.runs": "segmenti",
			"trace.summary.autoRuns": "segmenti pianificati da auto",
			"trace.summary.peak": "picco",
			"trace.summary.hint": "T=turno · S=passo",
			"trace.note.attribution": "Nota: dalla 0.2.2 l’host vieta di cambiare livello al momento della richiesta, quindi questo plugin (linea rigorosa) scrive `model/selection` da sé con un passo di anticipo. L’etichetta «manuale» significa solo che l’ultima selezione nel log era un livello concreto, non necessariamente un clic umano.",
			"trace.intent.default": "predefinito",
			"trace.intent.unknown": "non registrato",
			"trace.intent.scheduler": "pianificatore",
			"trace.intent.unknownHint": "Questo cambio di livello non ha una selezione corrispondente nel log (dalla 0.2.2 il plugin scrive da sé model/selection e queste scritture non arrivano al log)",
			"trace.summary.switches": "cambi di modello",
			"trace.dir.up": "salito rispetto al segmento precedente, %n richiesta/e",
			"trace.dir.down": "sceso rispetto al segmento precedente, %n richiesta/e",
			"trace.dir.flat": "stesso livello, scelta diversa, %n richiesta/e",
			"trace.dir.start": "primo livello della sessione, %n richiesta/e",
			"ring.title": "Controllo contesto",
			"ring.used": "Usato",
			"ring.remaining": "Rimanente",
			"ring.window": "Finestra di contesto",
			"ring.percent": "Occupazione",
			"ring.system": "Prompt di sistema",
			"ring.tools": "Definizioni degli strumenti",
			"ring.messages": "Messaggi",
			"ring.warning": "Il contesto è quasi pieno — compatta il contesto o avvia una nuova sessione.",
			"ring.aria": "%n del contesto usato",
			"ring.unset": "Nessun consumo in questo turno",
			"ring.billing": "Addebito cache",
			"ring.bill.step": "Questo passo",
			"ring.bill.turn": "Questo turno",
			"ring.bill.session": "Totale sessione",
			"ring.bill.cacheRead": "Lettura cache",
			"ring.bill.cacheMiss": "Mancato riscontro cache",
			"ring.bill.output": "Output",
			"ring.bill.fullMiss": "Mancati riscontri completi",
			"ring.bill.rounds": "passi",
			"ring.bill.peak": "Tariffe di picco",
			"ring.bill.offPeak": "Tariffe fuori picco",
			"ring.bill.flat": "Tariffa fissa",
			"ring.bill.unpriced": "Non addebitato",
			"ring.bill.custom": "addebitato a tariffe personalizzate",
			"ring.bill.pricedAs": "addebitato come %n",
			"ring.bill.priced": "addebitato a tariffe di catalogo",
			"ring.bill.estimate": "stimato fuori catalogo",
			"ring.bill.uncalibrated": "non calibrato — solo indicativo"
		};
		/** Russian dictionary (keys mirror zh). */
		const ru = {
			"card.title": "Уровни мышления",
			"family.title": "Настройки плагинов Qizi",
			"card.description": "Выберите Auto в селекторе модели: плагин планирует low / high / max по истории вызовов инструментов перед отправкой effort в API. Здесь настраивается уровень по умолчанию, границы планировщика и возможности модели (уровень → значение, отправляемое шлюзу).",
			"card.level": "Уровень по умолчанию",
			"card.level.off": "off — отключить мышление (только вручную, никогда не выбирается автоматически)",
			"card.level.on": "on — включить мышление (только модели с переключателем; отправляет enable_thinking, без effort)",
			"card.level.minimal": "minimal — минимальный (очень лёгкие задачи)",
			"card.level.low": "low — низкий (дешёвые раунды остаются дешёвыми)",
			"card.level.medium": "medium — средний",
			"card.level.high": "high — высокий (официальное значение по умолчанию)",
			"card.level.xhigh": "xhigh — особо высокий",
			"card.level.max": "max — максимальный (тяжёлые задачи)",
			"card.level.auto": "auto — планирование по истории инструментов (по умолчанию)",
			"card.subagentLevel": "Уровень субагента",
			"card.subagentLevel.inherit": "Наследовать родителя",
			"card.subagentLevelHint": "Отдельный уровень для делегированных субагентов; «Наследовать родителя» сохраняет уровень по умолчанию. Неактивно, если хост не раскрывает agent.options.subagentDepth.",
			"card.enabled": "Включено",
			"card.allowDowngrade": "Разрешить понижение (auto может снизить до low)",
			"card.allowUpgrade": "Разрешить повышение (auto может поднять до max)",
			"card.defaultPricing": "Внекаталожное ценообразование",
			"card.simpleTools": "Список простых инструментов (понижение auto)",
			"card.simpleToolsHint": "Имена инструментов через запятую или пробел, добавляемые во встроенный набор «дешёвых и детерминированных инструментов» (напр. shell, pwsh, web_fetch). В режиме auto шаг из таких коротких вызовов понижается до low. Встроенный набор уже включает bash/terminal/shell/pwsh; используйте это поле для имён, специфичных для хоста.",
			"card.simpleToolsRegex": "Regex-список простых инструментов (понижение auto)",
			"card.simpleToolsRegexHint": "Одно регулярное выражение JavaScript на запись (без автозаякоривания — ^ пишите сами; без учёта регистра), рядом со литеральным списком выше и в той же доле. Шаблоны проверяют и полное имя инструмента, и имя без ops_ — «^ops_.*» покрывает всё семейство dsh-ops разом. Некорректные записи пропускаются с однократным предупреждением.",
			"card.defaultPricingHint": "Как считать модели, которых нет в каталоге цен (включая шлюзовые модели из других плагинов); каталожные модели всегда считаются по своему прайсу. Изменения влияют только на новые записи.",
			"card.defaultPricing.estimate": "estimate — оценка по типовой цене (не откалибровано, справочно; по умолчанию)",
			"card.defaultPricing.cn": "cn — калибровка CNY (вне каталога всё равно оценка по типовой цене)",
			"card.defaultPricing.global": "global — калибровка USD (вне каталога оценивается, пока строки USD не добавлены)",
			"card.defaultPricing.custom": "custom — свои цены (без полной строки — без расчёта)",
			"card.defaultPricing.off": "off — не считать (вне каталога показ «не оплачено»)",
			"card.unavailable": "Пространство имён настроек недоступно: убедитесь, что dsh-thinking-levels подключён к этому профилю.",
			"card.readonly": "Только чтение",
			"card.capabilities": "Возможности модели (пользовательские провайдеры llm-pi-ai)",
			"card.capabilities.hint": "Напрямую читает и пишет конфигурацию llm-pi-ai: отметьте уровень и введите точное значение, отправляемое шлюзу (напр. high → ultra); пустое поле off означает «не отправлять». Vision управляет вводом изображений; переключатель мышления управляет enable_thinking; thinkingFormat задаёт формат сериализации wire.",
			"card.capabilities.empty": "Ни один пользовательский провайдер не имеет настроенных моделей в llm-pi-ai. Сначала добавьте провайдер и модели в Настройки → Модели.",
			"card.capabilities.unavailable": "Пространство имён настроек llm-pi-ai недоступно.",
			"card.capabilities.none": "(нет моделей)",
			"card.capabilities.search": "Поиск моделей по имени или ID…",
			"card.capabilities.noMatches": "Нет подходящих моделей",
			"card.capabilities.quickSettings": "Быстрые настройки",
			"card.capabilities.presetOfficial": "Применить ко всем: Off / High / Max (официальный стиль DeepSeek)",
			"card.capabilities.presetGeneric": "Применить ко всем: Off / Low / Medium / High (общий)",
			"card.capabilities.vendor": "Провайдер",
			"card.capabilities.developerRole": "Шлюз отклоняет роль developer",
			"card.capabilities.developerRoleHint": "Официальный переключатель совместимости (dsh ≥ v0.1.0-rc.8): записывает compat.supportsDeveloperRole: false на уровне маршрута, чтобы системный промпт отправлялся с ролью system — исправляет Unexpected message role 400 на шлюзах vLLM / SGLang. Снятие флажка удаляет поле и восстанавливает наследование.",
			"card.capabilities.takeover": "Сторонний перехват",
			"card.capabilities.takeoverHint": "Если включено, запросы модели этого маршрута направляются через транспорт dsh-llm-openai-completions (истинная мультимодальная отправка, шлюз модальностей, инъекция промпта), а pi-ai устраняется. Записывает список providers самого транспорта; снятие флажка убирает маршрут. Требуется установленный транспорт.",
			"card.capabilities.takeoverHintAbsent": "Транспорт dsh-llm-openai-completions не установлен — установите и включите его для перехвата по маршрутам.",
			"card.capabilities.expandProvider": "Развернуть провайдер",
			"card.capabilities.collapseProvider": "Свернуть провайдер",
			"card.capabilities.openModelSettings": "Открыть настройки модели",
			"card.capabilities.closeModelSettings": "Свернуть настройки модели",
			"card.capabilities.vision": "Модель с vision",
			"card.capabilities.video": "Видеовход",
			"card.capabilities.audio": "Аудиовход",
			"card.capabilities.pdf": "Вход PDF",
			"card.capabilities.mediaHint": "Объявления видео/аудио записываются в extraInputs перехваченного транспорта (перечисление input строки модели хоста допускает только text|image). Действует, только пока маршрут перехвачен; иначе соответствующие блоки отклоняются или маскируются согласно modalFallback.",
			"card.masterTakeover": "Мастер перехвата",
			"card.masterTakeoverHint": "Главный выключатель: состояние зеркалится в enabled транспорта при каждом запуске (единственный писатель). Галочки стороннего перехвата у маршрутов управляют только членством; при выключенном мастере отметка маршрута автоматически включает его.",
			"card.capabilities.thinking": "Модель с мышлением",
			"card.capabilities.supportsEffort": "Поддерживает think effort",
			"card.capabilities.efforts": "Уровни мышления (отметьте, затем введите значение wire)",
			"card.capabilities.wirePlaceholder": "Значение wire, напр. ultra",
			"card.capabilities.offPlaceholder": "Пусто = не отправлять",
			"card.capabilities.atLeastThinking": "Выберите хотя бы один уровень мышления (кроме off)",
			"card.capabilities.applyLevel": "Применить уровни",
			"card.capabilities.restoreDefault": "Восстановить значения по умолчанию",
			"card.capabilities.applySuggested": "Применить рекомендацию",
			"card.capabilities.appliedSuggested": "Рекомендуемые уровни записаны",
			"card.capabilities.suggestedLevels": "Рекомендуемые уровни: %s",
			"card.capabilities.suggestedUnrecognized": "Семейство уровней этой модели не распознано",
			"card.capabilities.suggestedLowConfidence": "Уровни этого семейства не подтверждены из первых рук; ничего не записано",
			"card.capabilities.suggestedToggle": "Эта модель поддерживает только включение мышления, без градации уровней",
			"card.capabilities.suggestedNoEffort": "Эта модель не поддерживает reasoning_effort",
			"card.capabilities.unsaved": "Не сохранено",
			"card.capabilities.saveChanges": "Сохранить изменения",
			"card.capabilities.saved": "Сохранено",
			"card.capabilities.thinkingFormat": "Формат мышления",
			"card.capabilities.thinkingFormat.inherit": "Наследовать",
			"card.capabilities.contextWindow": "Лимит контекстного окна",
			"card.capabilities.contextCustomPlaceholder": "Пользовательское целое число, напр. 256000",
			"card.capabilities.contextClear": "Очистить",
			"card.capabilities.contextInteger": "Длина контекста должна быть целым числом (2000-1000000)",
			"card.capabilities.contextRange": "Длина контекста должна быть от 2000 до 1000000",
			"card.capabilities.contextHint": "Выберите пресет или введите целое число (2000–1000000); записывается в llm-pi-ai для давления/сжатия контекста и применяется к следующему запросу без перезапуска.",
			"card.sampling.title": "Параметры сэмплинга (только перехваченные маршруты)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "не задано",
			"card.sampling.clear": "Очистить",
			"card.sampling.invalid": "Вне диапазона",
			"card.sampling.hint": "Записывается в таблицу `sampling` транспорта, действует со следующего запроса. topK не отправляется в протоколе openai-responses, а minP — только в openai-completions. repetition_penalty / presence_penalty: 1.0 / 0.0 = выкл.; заданное значение — нижняя граница, а защита только повышает её; отправляются только на грани openai-completions (транспорт отбрасывает их по протоколу — это не ошибка записи).",
			"card.sampling.inactive": "Этот маршрут не под сторонним перехватом: сэмплинг внедряется только после перехвата, поэтому блок отключён.",
			"card.sampling.inherited": "У этой строки нет собственной записи, она наследует значение уровня провайдера (показано в подсказке).",
			"card.sampling.presetGreedy": "Пресет: жадный",
			"card.sampling.presetMinP": "Пресет: сохранить сэмплинг",
			"input.context.title": "Контекстное окно",
			"input.context.globalHint": "Применяется глобально ко всем сессиям с этой моделью (Очистить восстанавливает значение по умолчанию)",
			"input.context.unset": "Не задано",
			"input.context.custom": "Пользовательское",
			"input.context.noModel": "Модель сессии ещё не выбрана",
			"input.context.customPlaceholder": "Пользовательское целое число, напр. 256000",
			"input.context.apply": "Применить",
			"input.context.clear": "Очистить",
			"input.context.integer": "Длина контекста должна быть целым числом (2000-1000000)",
			"input.context.range": "Длина контекста должна быть от 2000 до 1000000",
			"model.panel.choose": "Выбрать модель",
			"model.panel.loading": "Загрузка каталога моделей…",
			"model.panel.empty": "Нет доступных моделей",
			"model.panel.window": "Окно",
			"model.panel.noTarget": "Нет записываемой записи конфигурации для этой модели",
			"model.panel.unavailable": "Каталог моделей недоступен для этой сессии",
			"model.panel.family": "Семейство уровней",
			"model.panel.familyUnknown": "Не распознано",
			"model.panel.suggested": "Рекомендуемо %f: %e",
			"sync.title": "Синхронизировать уровни",
			"sync.note": "Данные каталога от %d; только предложения. Ваши объявления не перезаписываются, если не включено перезаписывание.",
			"sync.overwrite": "Перезаписать существующие",
			"sync.run": "Синхронизировать всё",
			"sync.empty": "Нет моделей для синхронизации",
			"sync.done": "Синхронизация завершена",
			"sync.error": "Часть записей не выполнена",
			"sync.catalog": "Известные уровни моделей (%d семейств)",
			"sync.catalog.levels": "Уровни",
			"sync.catalog.toggle": "Только вкл/выкл",
			"sync.catalog.none": "Effort не поддерживается",
			"comp.title": "Пороги сжатия",
			"comp.note": "Соотношения запуска/сохранения (глобальные %t / %r). Только отредактированные модели получают запись modelPolicies; переключатель auto не трогается.",
			"comp.threshold": "Запуск",
			"comp.retain": "Сохранение",
			"comp.apply": "Применить пороги",
			"skip.declared": "Пропуск (уже объявлено)",
			"skip.host-managed": "Пропуск (управляется хостом)",
			"skip.unrecognized": "Пропуск (не распознано)",
			"skip.low-confidence": "Пропуск (не проверено)",
			"skip.no-wire": "Пропуск (нет отображения)",
			"input.effort.title": "Усилие рассуждения",
			"panel.search.placeholder": "Поиск моделей…",
			"panel.team.label": "Командная работа агентов",
			"panel.team.on": "Вкл.",
			"panel.team.off": "Выкл.",
			"panel.team.description": "Командная работа агентов для этого сеанса",
			"panel.team.failed": "Не удалось переключить: ",
			"panel.team.disable": "Остановить команду агентов?",
			"panel.team.disableWarning": "Сеанс больше не будет использовать команду.",
			"panel.team.cancel": "Отмена",
			"panel.team.confirmDisable": "Подтвердить остановку",
			"subagentMaxDepth": "Максимальная глубина рекурсии",
			"subagentMaxActive": "Предел параллельных субагентов",
			"saveFailed": "Не удалось сохранить",
			"card.takeoverUi": "Перехват UI модели",
			"card.takeoverUiHint": "Включено: этот плагин заменяет выбор модели в композиторе собственной панелью (редакторы контекста/уровня в строках + поиск). Выключено (по умолчанию) остаётся официальное popup-окно — уровень auto по-прежнему виден, поиск и загрузка обеспечиваются штатным селектором. Изменения применяются сразу, без перезагрузки.",
			"card.contextRing": "Показывать кольцо контекста",
			"card.contextRingHint": "Вкл. (по умолчанию): показывает кольцо заполнения контекста этого плагина рядом с выбором модели. Выкл.: кольцо не отображается, остаётся только встроенный индикатор контекста хоста. Действует только при включённом перехвате UI модели.",
			"card.capabilities.apiUnsupported": "Этот провайдер использует протокол, отличный от openai-completions: thinkingFormat / supportsReasoningEffort доступны только на openai-completions и здесь не предлагаются (запись с ними отклоняется хостом целиком). Переключатель thinking не затронут: он пишет протоколонезависимый reasoningEfforts, который pi-ai транслирует нативно.",
			"card.capabilities.thinkingNative": "Переключатель thinking доступен на всех протоколах: он пишет протоколонезависимый reasoningEfforts, который pi-ai транслирует нативно (бюджет thinking Anthropic / reasoning effort Responses). thinkingFormat / supportsReasoningEffort доступны только на openai-completions и появляются лишь после того, как модель объявлена thinking на этом протоколе.",
			"card.capabilities.staleCompat": "поля, доступные только на openai-completions, которые старая версия принудительно записала в эту строку модели",
			"card.capabilities.stripStaleCompat": "Удалить эти остатки",
			"card.dsContextTitle": "Лимиты контекста официальных моделей DeepSeek",
			"input.effort.default": "Значение провайдера по умолчанию",
			"input.effort.reset": "Вернуть значение провайдера по умолчанию",
			"card.capabilities.failed": "Ошибка сохранения: значение отклонено или конфликтует. Проверьте его.",
			"trace.label": "Трасса усилий",
			"trace.empty": "В этой сессии ещё нет зафиксированных уровней запросов.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "вручную",
			"trace.title": "Трасса усилий",
			"trace.subtitle": "Уровень, с которым реально ушёл каждый запрос этой сессии; одинаковые подряд уровни схлопнуты в один отрезок (сверху новее).",
			"trace.summary.requests": "запросов",
			"trace.summary.runs": "отрезков",
			"trace.summary.autoRuns": "отрезков выбрал auto",
			"trace.summary.peak": "пик",
			"trace.summary.hint": "T=ход · S=шаг",
			"trace.note.attribution": "Примечание: с 0.2.2 хост запрещает менять уровень на этапе запроса, поэтому плагин (строгая линия) сам пишет `model/selection` на шаг вперёд. Метка «вручную» означает лишь то, что последний выбор в журнале был конкретным уровнем, а не обязательно клик человека.",
			"trace.intent.default": "по умолчанию",
			"trace.intent.unknown": "не записано",
			"trace.intent.scheduler": "планировщик",
			"trace.intent.unknownHint": "Для этого изменения уровня в журнале нет соответствующего выбора (с 0.2.2 плагин сам пишет model/selection, и эти записи не попадают в журнал)",
			"trace.summary.switches": "смен модели",
			"trace.dir.up": "повышение относительно прошлого отрезка, %n запрос(ов)",
			"trace.dir.down": "понижение относительно прошлого отрезка, %n запрос(ов)",
			"trace.dir.flat": "уровень тот же, выбор другой, %n запрос(ов)",
			"trace.dir.start": "первый уровень сессии, %n запрос(ов)",
			"ring.title": "Проверка контекста",
			"ring.used": "Использовано",
			"ring.remaining": "Осталось",
			"ring.window": "Окно контекста",
			"ring.percent": "Заполнено",
			"ring.system": "Системный промпт",
			"ring.tools": "Определения инструментов",
			"ring.messages": "Сообщения",
			"ring.warning": "Контекст почти заполнен — сожмите контекст или начните новый сеанс.",
			"ring.aria": "Использовано %n контекста",
			"ring.unset": "В этом ходе расхода ещё нет",
			"ring.billing": "Расчёт кэша",
			"ring.bill.step": "Текущий шаг",
			"ring.bill.turn": "Текущий ход",
			"ring.bill.session": "Итого по сеансу",
			"ring.bill.cacheRead": "Чтение из кэша",
			"ring.bill.cacheMiss": "Промах кэша",
			"ring.bill.output": "Вывод",
			"ring.bill.fullMiss": "Полные промахи",
			"ring.bill.rounds": "шаг(ов)",
			"ring.bill.peak": "Пиковые тарифы",
			"ring.bill.offPeak": "Внепиковые тарифы",
			"ring.bill.flat": "Фиксированный тариф",
			"ring.bill.unpriced": "Без оплаты",
			"ring.bill.custom": "по собственному тарифу",
			"ring.bill.pricedAs": "по тарифу %n",
			"ring.bill.priced": "по тарифу каталога",
			"ring.bill.estimate": "оценка вне каталога",
			"ring.bill.uncalibrated": "без калибровки — только справка"
		};
		/** Spanish dictionary (keys mirror zh). */
		const es = {
			"card.title": "Niveles de razonamiento",
			"family.title": "Configuración de plugins Qizi",
			"card.description": "Elige Auto en el selector de modelo: el plugin planifica low / high / max según el historial de llamadas de herramientas antes de enviar el effort a la API. Aquí configuras el nivel predeterminado, los límites del planificador y las capacidades por modelo (nivel → valor wire enviado al gateway).",
			"card.level": "Nivel predeterminado",
			"card.level.off": "off — desactivar razonamiento (solo manual, nunca seleccionado automáticamente)",
			"card.level.on": "on — activar razonamiento (solo modelos de conmutación; envía enable_thinking, nunca un effort)",
			"card.level.minimal": "minimal — mínimo (tareas muy ligeras)",
			"card.level.low": "low — bajo (las rondas económicas siguen siendo económicas)",
			"card.level.medium": "medium — medio",
			"card.level.high": "high — alto (predeterminado oficial)",
			"card.level.xhigh": "xhigh — extra alto",
			"card.level.max": "max — máximo (tareas pesadas)",
			"card.level.auto": "auto — planificación desde el historial de herramientas (predeterminado)",
			"card.subagentLevel": "Nivel del subagente",
			"card.subagentLevel.inherit": "Heredar del padre",
			"card.subagentLevelHint": "Nivel aparte para subagentes delegados; \"Heredar del padre\" mantiene el nivel predeterminado. Inerte si el host no expone agent.options.subagentDepth.",
			"card.enabled": "Activado",
			"card.allowDowngrade": "Permitir degradación (auto puede bajar a low)",
			"card.allowUpgrade": "Permitir mejora (auto puede subir a max)",
			"card.defaultPricing": "Precio fuera del catálogo",
			"card.simpleTools": "Lista de herramientas simples (degradación auto)",
			"card.simpleToolsHint": "Nombres de herramientas separados por comas o espacios, añadidos al conjunto interno de \"herramientas baratas y deterministas\" (p. ej. shell, pwsh, web_fetch). En modo auto, un paso compuesto solo por estas llamadas cortas baja a low. El conjunto interno ya cubre bash/terminal/shell/pwsh; use este campo para nombres propios del host.",
			"card.simpleToolsRegex": "Lista regex de herramientas simples (bajada auto)",
			"card.simpleToolsRegexHint": "Una expresión regular de JavaScript por entrada (sin anclaje automático — escriba su propio ^; insensible a mayúsculas), junto a la lista literal de arriba y contada en la misma proporción. Los patrones prueban tanto el nombre completo como el nombre sin ops_ — «^ops_.*» cubre toda la familia dsh-ops de una vez. Las entradas inválidas se omiten con un aviso único.",
			"card.defaultPricingHint": "Cómo facturar los modelos sin entrada en el catálogo (incluidos modelos de puerta de enlace de otros plugins); los modelos catalogados usan siempre sus precios. Los cambios solo afectan a registros nuevos.",
			"card.defaultPricing.estimate": "estimate — estimación a precio típico (sin calibrar, solo referencia; predeterminado)",
			"card.defaultPricing.cn": "cn — nivel calibrado en CNY (fuera del catálogo sigue siendo estimación a precio típico)",
			"card.defaultPricing.global": "global — nivel calibrado en USD (fuera del catálogo estimado hasta que lleguen las filas USD)",
			"card.defaultPricing.custom": "custom — precios introducidos (sin factura si falta la fila completa)",
			"card.defaultPricing.off": "off — no facturar (fuera del catálogo muestra «sin facturar»)",
			"card.unavailable": "Espacio de nombres de configuración no disponible: asegúrate de que dsh-thinking-levels esté ensamblado en este perfil.",
			"card.readonly": "Solo lectura",
			"card.capabilities": "Capacidades del modelo (proveedores personalizados llm-pi-ai)",
			"card.capabilities.hint": "Lee y escribe directamente la configuración de llm-pi-ai: marca un nivel e introduce el valor exacto enviado al gateway (ej. high → ultra); dejar off vacío significa «no enviar». Vision controla la entrada de imágenes; el interruptor de razonamiento gestiona enable_thinking; thinkingFormat elige la serialización wire.",
			"card.capabilities.empty": "Ningún proveedor personalizado tiene modelos configurados en llm-pi-ai. Añade primero un proveedor y modelos en Configuración → Modelos.",
			"card.capabilities.unavailable": "El espacio de nombres de configuración de llm-pi-ai no está disponible.",
			"card.capabilities.none": "(sin modelos)",
			"card.capabilities.search": "Buscar modelos por nombre o ID…",
			"card.capabilities.noMatches": "No hay modelos coincidentes",
			"card.capabilities.quickSettings": "Configuración rápida",
			"card.capabilities.presetOfficial": "Aplicar a todos: Off / High / Max (estilo oficial DeepSeek)",
			"card.capabilities.presetGeneric": "Aplicar a todos: Off / Low / Medium / High (genérico)",
			"card.capabilities.vendor": "Proveedor",
			"card.capabilities.developerRole": "El gateway rechaza el rol developer",
			"card.capabilities.developerRoleHint": "Interruptor de compatibilidad oficial (dsh ≥ v0.1.0-rc.8): escribe compat.supportsDeveloperRole: false a nivel de ruta para que el prompt del sistema se envíe con rol system — corrige el error Unexpected message role 400 en gateways vLLM / SGLang. Desmarcar elimina el campo y restaura la herencia.",
			"card.capabilities.takeover": "Toma de control de terceros",
			"card.capabilities.takeoverHint": "Al marcarlo, las peticiones de modelo de esta ruta se envian a traves del transporte dsh-llm-openai-completions (envio multimodal real, puerta de modalidad, inyeccion de prompt) y pi-ai sale. Escribe la lista providers del propio transporte; desmarcar elimina la ruta. Requiere el transporte instalado.",
			"card.capabilities.takeoverHintAbsent": "El transporte dsh-llm-openai-completions no esta instalado — instalalo y activalo para la toma de control por ruta.",
			"card.capabilities.expandProvider": "Expandir proveedor",
			"card.capabilities.collapseProvider": "Contraer proveedor",
			"card.capabilities.openModelSettings": "Abrir configuración del modelo",
			"card.capabilities.closeModelSettings": "Contraer configuración del modelo",
			"card.capabilities.vision": "Modelo de visión",
			"card.capabilities.video": "Entrada de video",
			"card.capabilities.audio": "Entrada de audio",
			"card.capabilities.pdf": "Entrada de PDF",
			"card.capabilities.mediaHint": "Las declaraciones de vídeo/audio se escriben en los extraInputs del transport tomado (la enumeración input de la fila de modelo del host solo acepta text|image). Efectivo solo mientras la ruta esté tomada; si no, los bloques correspondientes se rechazan o se enmascaran según modalFallback.",
			"card.masterTakeover": "Maestro de toma de control",
			"card.masterTakeoverHint": "Interruptor maestro: su estado se refleja en el enabled del transport en cada arranque (único escritor). Las casillas de toma de control de terceros por ruta solo gestionan pertenencia; con el maestro apagado, marcar una ruta lo enciende automáticamente.",
			"card.capabilities.thinking": "Modelo de razonamiento",
			"card.capabilities.supportsEffort": "Soporta think effort",
			"card.capabilities.efforts": "Niveles de razonamiento (marca, luego introduce el valor wire)",
			"card.capabilities.wirePlaceholder": "Valor wire, ej. ultra",
			"card.capabilities.offPlaceholder": "Vacío = no enviar",
			"card.capabilities.atLeastThinking": "Selecciona al menos un nivel de razonamiento (distinto de off)",
			"card.capabilities.applyLevel": "Aplicar niveles",
			"card.capabilities.restoreDefault": "Restaurar valores predeterminados",
			"card.capabilities.applySuggested": "Aplicar sugerencia",
			"card.capabilities.appliedSuggested": "Niveles sugeridos aplicados",
			"card.capabilities.suggestedLevels": "Niveles sugeridos: %s",
			"card.capabilities.suggestedUnrecognized": "La familia de niveles de este modelo no está reconocida",
			"card.capabilities.suggestedLowConfidence": "Los niveles de esta familia no están confirmados de primera mano; no se escribió nada",
			"card.capabilities.suggestedToggle": "Este modelo solo admite un interruptor de pensamiento, sin gradación de niveles",
			"card.capabilities.suggestedNoEffort": "Este modelo no admite reasoning_effort",
			"card.capabilities.unsaved": "Sin guardar",
			"card.capabilities.saveChanges": "Guardar cambios",
			"card.capabilities.saved": "Guardado",
			"card.capabilities.thinkingFormat": "Formato de razonamiento",
			"card.capabilities.thinkingFormat.inherit": "Heredar",
			"card.capabilities.contextWindow": "Límite de ventana de contexto",
			"card.capabilities.contextCustomPlaceholder": "Entero personalizado, ej. 256000",
			"card.capabilities.contextClear": "Borrar",
			"card.capabilities.contextInteger": "La longitud del contexto debe ser un entero (2000-1000000)",
			"card.capabilities.contextRange": "La longitud del contexto debe estar entre 2000 y 1000000",
			"card.capabilities.contextHint": "Elige un ajuste predefinido o introduce un entero (2000–1000000); se escribe en llm-pi-ai para la presión/compresión del contexto y se aplica a la siguiente solicitud sin reiniciar.",
			"card.sampling.title": "Parámetros de muestreo (solo rutas asumidas)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "sin definir",
			"card.sampling.clear": "Borrar",
			"card.sampling.invalid": "Fuera de rango",
			"card.sampling.hint": "Se escribe en la tabla `sampling` del transporte y se aplica en la siguiente solicitud. topK no se envía en el protocolo openai-responses y minP solo en openai-completions. repetition_penalty / presence_penalty: 1.0 / 0.0 = desactivado; el valor configurado es el mínimo y la guardia solo lo sube; se envían solo en la cara openai-completions (el transporte los descarta según el protocolo — no es un fallo de escritura).",
			"card.sampling.inactive": "Esta ruta no está bajo toma de control de terceros: el muestreo solo se inyecta tras la toma, así que este bloque está desactivado.",
			"card.sampling.inherited": "Esta línea no tiene entrada propia y hereda el valor de reserva del proveedor (mostrado en el marcador).",
			"card.sampling.presetGreedy": "Preajuste: codicioso",
			"card.sampling.presetMinP": "Preajuste: mantener muestreo",
			"input.context.title": "Ventana de contexto",
			"input.context.globalHint": "Se aplica globalmente a todas las sesiones que usan este modelo (Borrar restaura el valor predeterminado)",
			"input.context.unset": "Sin definir",
			"input.context.custom": "Personalizado",
			"input.context.noModel": "Aún no hay modelo de sesión",
			"input.context.customPlaceholder": "Entero personalizado, ej. 256000",
			"input.context.apply": "Aplicar",
			"input.context.clear": "Borrar",
			"input.context.integer": "La longitud del contexto debe ser un entero (2000-1000000)",
			"input.context.range": "La longitud del contexto debe estar entre 2000 y 1000000",
			"model.panel.choose": "Elegir modelo",
			"model.panel.loading": "Cargando el directorio de modelos…",
			"model.panel.empty": "No hay modelos disponibles",
			"model.panel.window": "Ventana",
			"model.panel.noTarget": "No hay entrada de configuración escribible para este modelo",
			"model.panel.unavailable": "El directorio de modelos no está disponible para esta sesión",
			"model.panel.family": "Familia de niveles",
			"model.panel.familyUnknown": "No reconocido",
			"model.panel.suggested": "%f sugerido: %e",
			"sync.title": "Sincronizar niveles",
			"sync.note": "Datos del catálogo del %d; solo sugerencias. Tus declaraciones no se sobrescriben salvo que marques la opción.",
			"sync.overwrite": "Sobrescribir existentes",
			"sync.run": "Sincronizar todo",
			"sync.empty": "No hay modelos para sincronizar",
			"sync.done": "Sincronización completa",
			"sync.error": "Fallo en algunas escrituras",
			"sync.catalog": "Niveles de modelos conocidos (%d familias)",
			"sync.catalog.levels": "Niveles",
			"sync.catalog.toggle": "Solo interruptor",
			"sync.catalog.none": "Sin soporte de effort",
			"comp.title": "Umbrales de compactación",
			"comp.note": "Ratio de activación/retención (valores globales %t / %r). Solo los modelos editados reciben una entrada modelPolicies; el interruptor auto no se toca.",
			"comp.threshold": "Activación",
			"comp.retain": "Retención",
			"comp.apply": "Aplicar umbrales",
			"skip.declared": "Omitir (ya declarado)",
			"skip.host-managed": "Omitir (gestionado por el host)",
			"skip.unrecognized": "Omitir (no reconocido)",
			"skip.low-confidence": "Omitir (sin verificar)",
			"skip.no-wire": "Omitir (sin asignación)",
			"input.effort.title": "Esfuerzo de razonamiento",
			"panel.search.placeholder": "Buscar modelos…",
			"panel.team.label": "Colaboración del equipo de agentes",
			"panel.team.on": "Activada",
			"panel.team.off": "Desactivada",
			"panel.team.description": "Colaboración del equipo de agentes para esta sesión",
			"panel.team.failed": "No se pudo cambiar: ",
			"panel.team.disable": "¿Detener el equipo de agentes?",
			"panel.team.disableWarning": "La sesión dejará de usar el equipo de agentes.",
			"panel.team.cancel": "Cancelar",
			"panel.team.confirmDisable": "Confirmar parada",
			"subagentMaxDepth": "Profundidad máxima de recursión",
			"subagentMaxActive": "Límite de paralelismo de subagentes",
			"saveFailed": "Error al guardar",
			"card.takeoverUi": "Relevo de la UI de modelo",
			"card.takeoverUiHint": "Si está activo, este plugin sustituye el selector de modelos del compositor por un panel propio (editores de contexto/nivel por línea + búsqueda). Si está desactivado (predeterminado) se mantiene el popup oficial: el nivel auto sigue apareciendo y la búsqueda y la carga corresponden al selector nativo. El cambio se aplica de inmediato, sin recargar.",
			"card.contextRing": "Mostrar anillo de contexto",
			"card.contextRingHint": "Activado (predeterminado): muestra el anillo de capacidad de contexto de este plugin junto al selector de modelos. Desactivado: el anillo no se dibuja y el indicador de contexto nativo del host queda como única lectura. Solo se aplica con el relevo de la UI de modelo activo.",
			"card.capabilities.apiUnsupported": "Este proveedor usa un protocolo distinto de openai-completions: thinkingFormat / supportsReasoningEffort son campos exclusivos de openai-completions y aquí no se ofrecen (una escritura que los lleve es rechazada en bloque por el host). El interruptor de thinking no se ve afectado: escribe reasoningEfforts, neutral respecto al protocolo, que pi-ai traduce de forma nativa.",
			"card.capabilities.thinkingNative": "El interruptor de thinking está disponible en todos los protocolos: escribe reasoningEfforts, neutral respecto al protocolo, que pi-ai traduce de forma nativa (presupuesto de thinking de Anthropic / reasoning effort de Responses). thinkingFormat / supportsReasoningEffort son exclusivos de openai-completions y solo aparecen cuando el modelo se declara de thinking en ese protocolo.",
			"card.capabilities.staleCompat": "campos exclusivos de openai-completions que una versión anterior forzó en esta fila de modelo",
			"card.capabilities.stripStaleCompat": "Eliminar estos restos",
			"card.dsContextTitle": "Ventana de contexto de los modelos DeepSeek oficiales",
			"input.effort.default": "Predeterminado del proveedor",
			"input.effort.reset": "Restaurar el valor predeterminado del proveedor",
			"card.capabilities.failed": "Error al guardar: el valor fue rechazado o está en conflicto. Verifícalo.",
			"trace.label": "Trazado de esfuerzo",
			"trace.empty": "Aún no hay niveles de solicitud confirmados en esta sesión.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "manual",
			"trace.title": "Trazado de esfuerzo",
			"trace.subtitle": "El nivel con el que realmente salió cada solicitud de esta sesión; los niveles idénticos consecutivos se agrupan (lo más reciente arriba).",
			"trace.summary.requests": "solicitudes",
			"trace.summary.runs": "tramos",
			"trace.summary.autoRuns": "tramos planificados por auto",
			"trace.summary.peak": "pico",
			"trace.summary.hint": "T=turno · S=paso",
			"trace.note.attribution": "Nota: desde 0.2.2 el host prohíbe cambiar el nivel en el momento de la solicitud, así que este plugin (línea estricta) escribe `model/selection` por sí mismo un paso antes. La etiqueta «manual» solo significa que la última selección del registro era un nivel concreto, no necesariamente un clic humano.",
			"trace.intent.default": "predeterminado",
			"trace.intent.unknown": "sin registro",
			"trace.intent.scheduler": "planificador",
			"trace.intent.unknownHint": "Este cambio de nivel no tiene una selección correspondiente en el registro (desde 0.2.2 el plugin escribe model/selection por sí mismo y esas escrituras no llegan al registro)",
			"trace.summary.switches": "cambios de modelo",
			"trace.dir.up": "subió respecto al tramo anterior, %n solicitud(es)",
			"trace.dir.down": "bajó respecto al tramo anterior, %n solicitud(es)",
			"trace.dir.flat": "mismo nivel, elección distinta, %n solicitud(es)",
			"trace.dir.start": "primer nivel de la sesión, %n solicitud(es)",
			"ring.title": "Comprobación de contexto",
			"ring.used": "Usado",
			"ring.remaining": "Restante",
			"ring.window": "Ventana de contexto",
			"ring.percent": "Ocupación",
			"ring.system": "Mensaje de sistema",
			"ring.tools": "Definiciones de herramientas",
			"ring.messages": "Mensajes",
			"ring.warning": "El contexto está casi lleno: compacta el contexto o inicia una sesión nueva.",
			"ring.aria": "%n del contexto usado",
			"ring.unset": "Aún no hay consumo en este turno",
			"ring.billing": "Facturación de caché",
			"ring.bill.step": "Este paso",
			"ring.bill.turn": "Este turno",
			"ring.bill.session": "Total de la sesión",
			"ring.bill.cacheRead": "Lectura de caché",
			"ring.bill.cacheMiss": "Fallo de caché",
			"ring.bill.output": "Salida",
			"ring.bill.fullMiss": "Fallos completos",
			"ring.bill.rounds": "pasos",
			"ring.bill.peak": "Tarifas punta",
			"ring.bill.offPeak": "Tarifas valle",
			"ring.bill.flat": "Tarifa plana",
			"ring.bill.unpriced": "Sin facturar",
			"ring.bill.custom": "facturado a tarifa propia",
			"ring.bill.pricedAs": "facturado como %n",
			"ring.bill.priced": "facturado a tarifa de catálogo",
			"ring.bill.estimate": "estimado fuera de catálogo",
			"ring.bill.uncalibrated": "sin calibrar — solo orientativo"
		};
		/** Portuguese (pt-BR) dictionary (keys mirror zh). */
		const pt = {
			"card.title": "Níveis de raciocínio",
			"family.title": "Configurações dos plugins Qizi",
			"card.description": "Escolha Auto no seletor de modelo: o plugin programa low / high / max conforme o histórico de chamadas de ferramentas antes de enviar o effort à API. Aqui você configura o nível padrão, os limites do agendador e as capacidades por modelo (nível → valor wire enviado ao gateway).",
			"card.level": "Nível padrão",
			"card.level.off": "off — desativar o raciocínio (somente manual, nunca selecionado automaticamente)",
			"card.level.on": "on — ativar o raciocínio (somente modelos de alternância; envia enable_thinking, nunca um effort)",
			"card.level.minimal": "minimal — mínimo (tarefas muito leves)",
			"card.level.low": "low — baixo (rodadas baratas continuam baratas)",
			"card.level.medium": "medium — médio",
			"card.level.high": "high — alto (padrão oficial)",
			"card.level.xhigh": "xhigh — extra alto",
			"card.level.max": "max — máximo (tarefas pesadas)",
			"card.level.auto": "auto — programação a partir do histórico de ferramentas (padrão)",
			"card.subagentLevel": "Nível do subagente",
			"card.subagentLevel.inherit": "Herdar do pai",
			"card.subagentLevelHint": "Nível separado para subagentes delegados; \"Herdar do pai\" mantém o nível padrão. Inerte se o host não expõe agent.options.subagentDepth.",
			"card.enabled": "Ativado",
			"card.allowDowngrade": "Permitir rebaixamento (auto pode descer para low)",
			"card.allowUpgrade": "Permitir elevação (auto pode subir para max)",
			"card.defaultPricing": "Preço fora do catálogo",
			"card.simpleTools": "Lista de ferramentas simples (rebaixamento automático)",
			"card.simpleToolsHint": "Nomes de ferramentas separados por vírgula ou espaço, adicionados ao conjunto interno de \"ferramentas baratas e determinísticas\" (por exemplo shell, pwsh, web_fetch). No modo auto, uma etapa composta apenas por essas chamadas curtas desce para low. O conjunto interno já cobre bash/terminal/shell/pwsh; use este campo para nomes próprios do host.",
			"card.simpleToolsRegex": "Lista regex de ferramentas simples (rebaixamento auto)",
			"card.simpleToolsRegexHint": "Uma expressão regular JavaScript por entrada (sem âncora automática — escreva o seu ^; insensível a maiúsculas), ao lado da lista literal acima e contada na mesma razão. Os padrões testam tanto o nome completo quanto o nome sem ops_ — «^ops_.*» cobre toda a família dsh-ops de uma vez. Entradas inválidas são ignoradas com um aviso único.",
			"card.defaultPricingHint": "Como cobrar modelos sem entrada no catálogo (incluindo modelos de gateway de outros plugins); modelos catalogados usam sempre os próprios preços. Alterações afetam apenas registros novos.",
			"card.defaultPricing.estimate": "estimate — estimativa a preço típico (não calibrado, só referência; padrão)",
			"card.defaultPricing.cn": "cn — nível calibrado em CNY (fora do catálogo continua sendo estimativa a preço típico)",
			"card.defaultPricing.global": "global — nível calibrado em USD (fora do catálogo estimado até chegarem as linhas USD)",
			"card.defaultPricing.custom": "custom — preços informados (sem cobrança se faltar a linha completa)",
			"card.defaultPricing.off": "off — não cobrar (fora do catálogo mostra \"sem cobrança\")",
			"card.unavailable": "Namespace de configurações indisponível: confirme que dsh-thinking-levels está montado neste perfil.",
			"card.readonly": "Somente leitura",
			"card.capabilities": "Capacidades do modelo (provedores personalizados llm-pi-ai)",
			"card.capabilities.hint": "Lê e grava diretamente a configuração do llm-pi-ai: marque um nível e informe o valor exato enviado ao gateway (por exemplo high → ultra); deixar off vazio significa \"não enviar\". Vision controla a entrada de imagens; o interruptor de raciocínio gerencia enable_thinking; thinkingFormat escolhe a serialização wire.",
			"card.capabilities.empty": "Nenhum provedor personalizado tem modelos configurados no llm-pi-ai. Adicione primeiro um provedor e modelos em Configurações → Modelos.",
			"card.capabilities.unavailable": "O namespace de configurações do llm-pi-ai não está disponível.",
			"card.capabilities.none": "(sem modelos)",
			"card.capabilities.search": "Buscar modelos por nome ou ID…",
			"card.capabilities.noMatches": "Nenhum modelo correspondente",
			"card.capabilities.quickSettings": "Configuração rápida",
			"card.capabilities.presetOfficial": "Aplicar a todos: Off / High / Max (estilo oficial DeepSeek)",
			"card.capabilities.presetGeneric": "Aplicar a todos: Off / Low / Medium / High (genérico)",
			"card.capabilities.vendor": "Provedor",
			"card.capabilities.developerRole": "O gateway rejeita a função developer",
			"card.capabilities.developerRoleHint": "Interruptor de compatibilidade oficial (dsh ≥ v0.1.0-rc.8): grava compat.supportsDeveloperRole: false no nível da rota para que o prompt de sistema seja enviado com a função system — corrige o erro Unexpected message role 400 em gateways vLLM / SGLang. Desmarcar remove o campo e restaura a herança.",
			"card.capabilities.takeover": "Assunção por terceiros",
			"card.capabilities.takeoverHint": "Ao marcar, as requisições de modelo desta rota passam a ser enviadas pela camada de transporte dsh-llm-openai-completions (envio multimodal real, porta de modalidade e injeção de prompt) e o pi-ai sai de cena. Grava na própria lista providers do transporte; desmarcar remove a rota. Requer o transporte instalado.",
			"card.capabilities.takeoverHintAbsent": "O transporte dsh-llm-openai-completions não está instalado — instale-o e ative-o para permitir a assunção por rota.",
			"card.capabilities.expandProvider": "Expandir provedor",
			"card.capabilities.collapseProvider": "Recolher provedor",
			"card.capabilities.openModelSettings": "Abrir configurações do modelo",
			"card.capabilities.closeModelSettings": "Recolher configurações do modelo",
			"card.capabilities.vision": "Modelo de visão",
			"card.capabilities.video": "Entrada de vídeo",
			"card.capabilities.audio": "Entrada de áudio",
			"card.capabilities.pdf": "Entrada de PDF",
			"card.capabilities.mediaHint": "As declarações de vídeo/áudio são gravadas em extraInputs do transporte assumido (a enumeração input da linha de modelo do host aceita apenas text|image). Valem apenas enquanto a rota estiver assumida; caso contrário os blocos correspondentes são rejeitados ou mascarados conforme modalFallback.",
			"card.masterTakeover": "Assunção mestre",
			"card.masterTakeoverHint": "Interruptor geral: o estado é espelhado no enabled do transporte a cada inicialização (único escritor). As caixas de assunção por terceiros gerenciam apenas a pertença à lista; com o mestre desligado, marcar uma rota acende este interruptor automaticamente.",
			"card.capabilities.thinking": "Modelo de raciocínio",
			"card.capabilities.supportsEffort": "Suporta think effort",
			"card.capabilities.efforts": "Níveis de raciocínio (marque e informe o valor wire)",
			"card.capabilities.wirePlaceholder": "Valor wire, por exemplo ultra",
			"card.capabilities.offPlaceholder": "Vazio = não enviar",
			"card.capabilities.atLeastThinking": "Selecione pelo menos um nível de raciocínio (exceto off)",
			"card.capabilities.applyLevel": "Aplicar níveis",
			"card.capabilities.restoreDefault": "Restaurar valores padrão",
			"card.capabilities.applySuggested": "Aplicar sugestão",
			"card.capabilities.appliedSuggested": "Níveis sugeridos aplicados",
			"card.capabilities.suggestedLevels": "Níveis sugeridos: %s",
			"card.capabilities.suggestedUnrecognized": "A família de níveis deste modelo não é reconhecida",
			"card.capabilities.suggestedLowConfidence": "Os níveis desta família não são confirmados em primeira mão; nada foi gravado",
			"card.capabilities.suggestedToggle": "Este modelo só oferece um interruptor de pensamento, sem gradação de níveis",
			"card.capabilities.suggestedNoEffort": "Este modelo não suporta reasoning_effort",
			"card.capabilities.unsaved": "Não salvo",
			"card.capabilities.saveChanges": "Salvar alterações",
			"card.capabilities.saved": "Salvo",
			"card.capabilities.thinkingFormat": "Formato de raciocínio",
			"card.capabilities.thinkingFormat.inherit": "Herdar",
			"card.capabilities.contextWindow": "Limite da janela de contexto",
			"card.capabilities.contextCustomPlaceholder": "Inteiro personalizado, por exemplo 256000",
			"card.capabilities.contextClear": "Limpar",
			"card.capabilities.contextInteger": "O comprimento do contexto deve ser um inteiro (2000-1000000)",
			"card.capabilities.contextRange": "O comprimento do contexto deve estar entre 2000 e 1000000",
			"card.capabilities.contextHint": "Escolha um predefinido ou informe um inteiro (2000–1000000); é gravado em llm-pi-ai para a pressão/compactação de contexto e vale para a próxima requisição, sem reiniciar.",
			"card.sampling.title": "Parâmetros de amostragem (apenas rotas assumidas)",
			"card.sampling.temperature": "temperature",
			"card.sampling.topP": "top_p",
			"card.sampling.topK": "top_k",
			"card.sampling.minP": "min_p",
			"card.sampling.repetitionPenalty": "repetition_penalty",
			"card.sampling.presencePenalty": "presence_penalty",
			"card.sampling.placeholder": "não definido",
			"card.sampling.clear": "Limpar",
			"card.sampling.invalid": "Fora do intervalo",
			"card.sampling.hint": "É gravado na tabela `sampling` do transporte e vale na próxima requisição. topK não é enviado no protocolo openai-responses e minP apenas em openai-completions. repetition_penalty / presence_penalty: 1.0 / 0.0 = desligado; o valor configurado é o piso e a guarda só o eleva; enviados apenas na face openai-completions (o transporte os descarta por protocolo — não é falha de gravação).",
			"card.sampling.inactive": "Esta rota não está sob tomada de controle de terceiros: a amostragem só é injetada após a tomada, então este bloco fica desativado.",
			"card.sampling.inherited": "Esta linha não tem entrada própria e herda o valor de fallback do provedor (mostrado no placeholder).",
			"card.sampling.presetGreedy": "Predefinição: ganancioso",
			"card.sampling.presetMinP": "Predefinição: manter amostragem",
			"input.context.title": "Janela de contexto",
			"input.context.globalHint": "Vale globalmente para todas as sessões que usam este modelo (Limpar restaura o padrão)",
			"input.context.unset": "Não definido",
			"input.context.custom": "Personalizado",
			"input.context.noModel": "Ainda não há modelo de sessão",
			"input.context.customPlaceholder": "Inteiro personalizado, por exemplo 256000",
			"input.context.apply": "Aplicar",
			"input.context.clear": "Limpar",
			"input.context.integer": "O comprimento do contexto deve ser um inteiro (2000-1000000)",
			"input.context.range": "O comprimento do contexto deve estar entre 2000 e 1000000",
			"model.panel.choose": "Escolher modelo",
			"model.panel.loading": "Carregando o diretório de modelos…",
			"model.panel.empty": "Nenhum modelo disponível",
			"model.panel.window": "Janela",
			"model.panel.noTarget": "Não há entrada de configuração gravável para este modelo",
			"model.panel.unavailable": "O diretório de modelos não está disponível para esta sessão",
			"model.panel.family": "Família de níveis",
			"model.panel.familyUnknown": "Não reconhecido",
			"model.panel.suggested": "%f sugerido: %e",
			"sync.title": "Sincronizar níveis",
			"sync.note": "Dados do catálogo de %d; apenas sugestões. Suas declarações não são sobrescritas, a menos que você marque a opção.",
			"sync.overwrite": "Sobrescrever existentes",
			"sync.run": "Sincronizar tudo",
			"sync.empty": "Nenhum modelo para sincronizar",
			"sync.done": "Sincronização concluída",
			"sync.error": "Falha em algumas gravações",
			"sync.catalog": "Níveis de modelos conhecidos (%d famílias)",
			"sync.catalog.levels": "Níveis",
			"sync.catalog.toggle": "Só interruptor",
			"sync.catalog.none": "Sem suporte a effort",
			"comp.title": "Limiares de compactação",
			"comp.note": "Razões de gatilho/retenção (padrões globais %t / %r). Apenas os modelos editados recebem uma entrada modelPolicies; a chave auto fica intacta.",
			"comp.threshold": "Gatilho",
			"comp.retain": "Retenção",
			"comp.apply": "Aplicar limiares",
			"skip.declared": "Pular (já declarado)",
			"skip.host-managed": "Pular (gerenciado pelo host)",
			"skip.unrecognized": "Pular (não reconhecido)",
			"skip.low-confidence": "Pular (não verificado)",
			"skip.no-wire": "Pular (sem mapeamento)",
			"input.effort.title": "Esforço de raciocínio",
			"panel.search.placeholder": "Buscar modelos…",
			"panel.team.label": "Colaboração da equipe de agentes",
			"panel.team.on": "Ativada",
			"panel.team.off": "Desativada",
			"panel.team.description": "Colaboração da equipe de agentes nesta sessão",
			"panel.team.failed": "Falha ao alternar: ",
			"panel.team.disable": "Parar a equipe de agentes?",
			"panel.team.disableWarning": "A sessão deixará de usar a equipe de agentes.",
			"panel.team.cancel": "Cancelar",
			"panel.team.confirmDisable": "Confirmar parada",
			"subagentMaxDepth": "Profundidade máxima de recursão",
			"subagentMaxActive": "Limite de paralelismo de subagentes",
			"saveFailed": "Falha ao salvar",
			"card.takeoverUi": "Assunção da interface de modelo",
			"card.takeoverUiHint": "Quando ativo, este plugin substitui o seletor de modelos do compositor por um painel próprio (editores de contexto/nível por linha + busca). Quando desativado (padrão), o pop-up oficial permanece: o nível auto continua aparecendo e a busca e o carregamento ficam a cargo do seletor nativo. A mudança vale imediatamente, sem recarregar.",
			"card.contextRing": "Mostrar anel de contexto",
			"card.contextRingHint": "Ativado (padrão): mostra o anel de capacidade de contexto deste plugin ao lado do seletor de modelos. Desativado: o anel não é renderizado e o indicador de contexto nativo do host permanece como única leitura. Aplica-se apenas com a assunção da interface de modelo ativa.",
			"card.capabilities.apiUnsupported": "Este provedor usa um protocolo diferente de openai-completions: thinkingFormat / supportsReasoningEffort são campos exclusivos de openai-completions e não aparecem aqui (uma gravação que os leve é rejeitada em bloco pelo host). O interruptor de thinking não é afetado: grava reasoningEfforts, neutro quanto ao protocolo, que o pi-ai traduz nativamente.",
			"card.capabilities.thinkingNative": "O interruptor de thinking está disponível em todos os protocolos: grava reasoningEfforts, neutro quanto ao protocolo, que o pi-ai traduz nativamente (orçamento de thinking da Anthropic / reasoning effort do Responses). thinkingFormat / supportsReasoningEffort são exclusivos de openai-completions e só aparecem quando o modelo é declarado de thinking nesse protocolo.",
			"card.capabilities.staleCompat": "campos exclusivos de openai-completions que uma versão anterior forçou nesta linha de modelo",
			"card.capabilities.stripStaleCompat": "Remover esses resíduos",
			"card.dsContextTitle": "Janela de contexto dos modelos DeepSeek oficiais",
			"input.effort.default": "Padrão do provedor",
			"input.effort.reset": "Restaurar o padrão do provedor",
			"card.capabilities.failed": "Falha ao salvar: o valor foi rejeitado ou está em conflito. Verifique-o.",
			"trace.label": "Trilha de esforço",
			"trace.empty": "Ainda não há níveis de solicitação confirmados nesta sessão.",
			"trace.intent.auto": "auto",
			"trace.intent.manual": "manual",
			"trace.title": "Trilha de esforço",
			"trace.subtitle": "O nível com que cada requisição desta sessão realmente saiu; níveis idênticos consecutivos são agrupados (mais recente no topo).",
			"trace.summary.requests": "requisições",
			"trace.summary.runs": "trechos",
			"trace.summary.autoRuns": "trechos agendados pelo auto",
			"trace.summary.peak": "pico",
			"trace.summary.hint": "T=turno · S=passo",
			"trace.note.attribution": "Nota: desde 0.2.2 o host proíbe mudar o nível no momento da requisição, então este plugin (linha estrita) escreve `model/selection` por conta própria um passo antes. O rótulo «manual» significa apenas que a última seleção no log era um nível concreto, não necessariamente um clique humano.",
			"trace.intent.default": "padrão",
			"trace.intent.unknown": "não registrado",
			"trace.intent.scheduler": "agendador",
			"trace.intent.unknownHint": "Esta mudança de nível não tem seleção correspondente no log (desde 0.2.2 o plugin escreve model/selection por conta própria e essas escrituras não chegam ao log)",
			"trace.summary.switches": "trocas de modelo",
			"trace.dir.up": "subiu em relação ao trecho anterior, %n requisição(ões)",
			"trace.dir.down": "desceu em relação ao trecho anterior, %n requisição(ões)",
			"trace.dir.flat": "mesmo nível, escolha diferente, %n requisição(ões)",
			"trace.dir.start": "primeiro nível da sessão, %n requisição(ões)",
			"ring.title": "Verificação de contexto",
			"ring.used": "Usado",
			"ring.remaining": "Restante",
			"ring.window": "Janela de contexto",
			"ring.percent": "Ocupação",
			"ring.system": "Prompt de sistema",
			"ring.tools": "Definições de ferramentas",
			"ring.messages": "Mensagens",
			"ring.warning": "O contexto está quase cheio — compacte o contexto ou inicie uma nova sessão.",
			"ring.aria": "%n do contexto usado",
			"ring.unset": "Ainda sem consumo neste turno",
			"ring.billing": "Cobrança de cache",
			"ring.bill.step": "Este passo",
			"ring.bill.turn": "Este turno",
			"ring.bill.session": "Total da sessão",
			"ring.bill.cacheRead": "Leitura de cache",
			"ring.bill.cacheMiss": "Falha de cache",
			"ring.bill.output": "Saída",
			"ring.bill.fullMiss": "Falhas completas",
			"ring.bill.rounds": "passos",
			"ring.bill.peak": "Tarifas de pico",
			"ring.bill.offPeak": "Tarifas fora de pico",
			"ring.bill.flat": "Tarifa fixa",
			"ring.bill.unpriced": "Não cobrado",
			"ring.bill.custom": "cobrado a tarifa personalizada",
			"ring.bill.pricedAs": "cobrado como %n",
			"ring.bill.priced": "cobrado a tarifa de catálogo",
			"ring.bill.estimate": "estimado fora do catálogo",
			"ring.bill.uncalibrated": "não calibrado — apenas referência"
		};
		/**
		* The selectable-language catalog this plugin contributes. `label` is written in
		* the represented language (the host's `LanguageRegistration` contract: "Display
		* name written in the represented language"). Order is the display order.
		*/
		const LOCALE_PACKS = [
			{
				id: "zh",
				label: "简体中文",
				fallback: "en"
			},
			{
				id: "ja",
				label: "日本語",
				fallback: "en"
			},
			{
				id: "ko",
				label: "한국어",
				fallback: "en"
			},
			{
				id: "fr",
				label: "Français",
				fallback: "en"
			},
			{
				id: "de",
				label: "Deutsch",
				fallback: "en"
			},
			{
				id: "it",
				label: "Italiano",
				fallback: "en"
			},
			{
				id: "ru",
				label: "Русский",
				fallback: "en"
			},
			{
				id: "es",
				label: "Español",
				fallback: "en"
			},
			{
				id: "pt",
				label: "Português",
				fallback: "en"
			}
		];
		//#endregion
		//#region src/client/context-ring.tsx
		/**
		* Context-capacity check ring for the composer tool row
		* (`conversation.input.right`, the seat just left of the send button —
		* the same seat the retired context-window pill used, and the same side of
		* the composer where the shipped ContextMeter lived).
		*
		* Why this exists: the model-seat panel replaced the shipped `ModelSelect`
		* trigger and popup, and with them went the shipped context meter — the
		* "how full is this window" read. The editor part moved into the model
		* panel's per-model lines; the CHECK part (used vs. window, pressure, a
		* breakdown, a warning before you run out) is what this ring restores.
		* Layout language follows better-er/dsh-cache-billing (rows with a color
		* swatch, token counts right-aligned, a muted footer note), which itself
		* pins into the shipped meter's popup.
		*
		* Data: the session projection seats. `useProjection('contextPressure')`
		* is the same feed the shipped meter consumes (`{ usedTokens, contextWindow,
		* percent }`), `useProjection('contextBreakdown')` the three-way split
		* (`{ systemTokens, toolsTokens, messageTokens }`). Both are optional on the
		* props and defensively read: a harness without the projection seat, or a
		* session before its first request, renders nothing here instead of a dead
		* control (the retired pill's discipline). Values refresh live while the
		* projection pushes — no polling.
		*
		* Zero host coupling beyond react + the injected seats: plain SVG + HTML
		* with token-based inline styling; copy comes from the plugin dictionary
		* (`ring.*`), delivered as the `t` thunk from the model panel — a ru/es host
		* then reads its own language instead of the old inline zh/en pair.
		*/
		const RING_SIZE = 18;
		const RING_STROKE = 2.5;
		const triggerStyle$1 = {
			display: "inline-flex",
			alignItems: "center",
			gap: "5px",
			height: "24px",
			padding: "0 6px",
			background: "transparent",
			border: "none",
			borderRadius: "6px",
			cursor: "pointer",
			color: "var(--dsw-alias-label-secondary, inherit)",
			fontFamily: "var(--ds-font-family-code, monospace)",
			fontSize: "11px",
			lineHeight: "16px",
			whiteSpace: "nowrap"
		};
		const popStyle$1 = {
			position: "absolute",
			bottom: "calc(100% + 8px)",
			right: 0,
			zIndex: 1200,
			minWidth: "264px",
			padding: "10px 12px",
			background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.05))",
			color: "var(--dsw-alias-label-primary, inherit)",
			border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.25))",
			borderRadius: "10px",
			boxShadow: "0 8px 24px rgba(0,0,0,0.14)",
			fontSize: "12px",
			lineHeight: "18px"
		};
		const headStyle$1 = {
			display: "flex",
			alignItems: "baseline",
			gap: "8px",
			fontWeight: 600,
			marginBottom: "4px"
		};
		const figureStyle = {
			fontVariantNumeric: "tabular-nums",
			fontFamily: "var(--ds-font-family-code, monospace)"
		};
		const rowStyle$6 = {
			display: "flex",
			alignItems: "center",
			gap: "12px",
			padding: "2px 0"
		};
		const rowLabelStyle = {
			display: "flex",
			alignItems: "center",
			color: "var(--dsw-alias-label-secondary, inherit)"
		};
		const rowValueStyle = {
			marginLeft: "auto",
			fontVariantNumeric: "tabular-nums",
			fontWeight: 500,
			textAlign: "right"
		};
		const swatchStyle = (color) => ({
			display: "inline-block",
			width: "8px",
			height: "8px",
			borderRadius: "2px",
			marginRight: "6px",
			flex: "none",
			background: color
		});
		const warnStyle = {
			marginTop: "6px",
			color: "#f43f5e",
			fontSize: "11px",
			lineHeight: "16px"
		};
		const footStyle = {
			marginTop: "6px",
			color: "var(--dsw-alias-label-caption, inherit)",
			fontSize: "11px",
			lineHeight: "16px"
		};
		const BREAKDOWN_COLORS = {
			system: "#8b5cf6",
			tools: "#0ea5e9",
			messages: "#10b981"
		};
		/** Pressure color: calm → amber → red (cache-billing's foot/warn palette). */
		function pressureColor(percent) {
			if (percent >= 85) return "#f43f5e";
			if (percent >= 70) return "#f59e0b";
			return "var(--dsw-alias-label-secondary, currentColor)";
		}
		/** Format a token count compactly (12.3k / 1.24M). */
		function formatTokens(n) {
			if (n >= 1e6) return `${Math.round(n / 1e6 * 100) / 100}M`;
			if (n >= 1e3) return `${Math.round(n / 1e3 * 10) / 10}k`;
			return String(Math.round(n));
		}
		const BILL_COLORS = {
			hit: "#10b981",
			miss: "#f59e0b",
			output: "#3b82f6"
		};
		/** One nested billing sub-row (cache-billing's indented swatch row). */
		function BillSubRow({ label, tokens, amount, color }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					...rowStyle$6,
					paddingLeft: "16px"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", {
					style: rowLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: swatchStyle(color) }), label]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
					style: {
						...rowValueStyle,
						margin: 0
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: {
							color: "var(--dsw-alias-label-caption, inherit)",
							fontWeight: 400,
							marginRight: "6px"
						},
						children: [formatTokens(tokens), " tok"]
					}), amount]
				})]
			});
		}
		/** 币种符号：目录原样不折算；未知币种回退 ISO 码。 */
		function currencySymbol(currency) {
			if (currency === "USD") return "$";
			if (currency !== void 0 && currency !== "CNY") return `${currency} `;
			return "¥";
		}
		/** Format an amount: four decimals for a step, fewer for the totals. */
		function formatMoney(amount, digits, currency) {
			return `${currencySymbol(currency)}${amount.toFixed(digits)}`;
		}
		let store = {};
		const listeners = /* @__PURE__ */ new Set();
		/** Immutable replacement — useSyncExternalStore compares snapshots by
		* reference, so in-place mutation would never re-render subscribers. */
		function publish(patch) {
			store = {
				...store,
				...patch
			};
			for (const listener of listeners) listener();
		}
		function subscribeStore(listener) {
			listeners.add(listener);
			return () => {
				listeners.delete(listener);
			};
		}
		function getStore() {
			return store;
		}
		/**
		* The zero-size data hook: props delivered by the slot renderer carry the
		* session projection hook; every push lands in the module store.
		*/
		function ProjectionDataHook(props) {
			const pressure = props.useProjection?.("contextPressure");
			const breakdown = props.useProjection?.("contextBreakdown");
			const billing = props.useProjection?.("tlCacheBilling");
			(0, react.useEffect)(() => {
				publish({
					seatMounted: true,
					pressure,
					breakdown,
					billing
				});
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				"data-dsh-thinking-levels": "projection-hook",
				style: { display: "none" }
			});
		}
		/** The SVG ring: one background track + one pressure arc. */
		function Ring({ percent, color }) {
			const r = 15.5 / 2;
			const c = 2 * Math.PI * r;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("svg", {
				width: RING_SIZE,
				height: RING_SIZE,
				viewBox: `0 0 ${RING_SIZE} ${RING_SIZE}`,
				"aria-hidden": "true",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: RING_SIZE / 2,
					cy: RING_SIZE / 2,
					r,
					fill: "none",
					stroke: "var(--dsw-alias-border-l2, rgba(127,127,127,0.3))",
					strokeWidth: RING_STROKE
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: RING_SIZE / 2,
					cy: RING_SIZE / 2,
					r,
					fill: "none",
					stroke: color,
					strokeWidth: RING_STROKE,
					strokeLinecap: "round",
					strokeDasharray: `${c * Math.max(0, Math.min(100, percent)) / 100} ${c}`,
					transform: `rotate(-90 ${RING_SIZE / 2} ${RING_SIZE / 2})`
				})]
			});
		}
		/** One breakdown row (cache-billing's swatch-row layout). */
		function BreakdownRow({ label, value, color }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: rowStyle$6,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", {
					style: rowLabelStyle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: swatchStyle(color) }), label]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
					style: {
						...rowValueStyle,
						margin: 0
					},
					children: formatTokens(value)
				})]
			});
		}
		/**
		* The cache-billing block (catalog era). 未计价（priced===false）时保留 token
		* 读数、金额位换「未计价」文案；旧 view 缺 priced 字段 → 按历史行为计价。
		* 混币种会话不给跨币种合计，改按币种分行。
		*/
		function BillingBlock({ billing, t }) {
			/** `ring.*` 读取（字典里只有一个 `%n` 占位符，有值就填）。 */
			const c = (key, value) => {
				const text = t(key);
				return value === void 0 ? text : text.replace("%n", value);
			};
			const cur = billing.currency;
			const priced = billing.priced !== false;
			const money = (amount, digits) => priced ? formatMoney(amount ?? 0, digits, cur) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				style: { color: "var(--dsw-alias-label-caption, inherit)" },
				children: c("ring.bill.unpriced")
			});
			const dash = priced ? void 0 : "—";
			const buckets = Array.isArray(billing.sessionByCurrency) ? billing.sessionByCurrency : [];
			const sessionTotal = !priced ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
				style: { color: "var(--dsw-alias-label-caption, inherit)" },
				children: c("ring.bill.unpriced")
			}) : billing.mixedCurrency === true && buckets.length > 1 ? buckets.map((b) => `${currencySymbol(b.currency)}${(b.hitCost + b.missCost + b.outputCost).toFixed(2)}`).join(" + ") : formatMoney((billing.sessionCacheHitCost ?? 0) + (billing.sessionMissCost ?? 0) + (billing.sessionOutputCost ?? 0), 2, cur);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dl", {
				style: {
					margin: "4px 0 0",
					padding: "6px 0 0",
					borderTop: "1px solid var(--dsw-alias-border-l3, rgba(127,127,127,0.18))"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: rowStyle$6,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", {
							style: {
								...rowLabelStyle,
								color: "#a78bfa"
							},
							children: c("ring.bill.step")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
							style: {
								...rowValueStyle,
								margin: 0
							},
							children: [
								formatTokens((billing.totalInputTokens ?? 0) + (billing.outputTokens ?? 0)),
								" tok ",
								money(billing.cost, 4)
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.cacheRead"),
						tokens: billing.cacheReadTokens ?? 0,
						amount: dash ?? formatMoney(billing.cost ?? 0, 4, cur),
						color: BILL_COLORS.hit
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.cacheMiss"),
						tokens: (billing.totalInputTokens ?? 0) - (billing.cacheReadTokens ?? 0),
						amount: dash ?? formatMoney(billing.missCost ?? 0, 4, cur),
						color: BILL_COLORS.miss
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.output"),
						tokens: billing.outputTokens ?? 0,
						amount: dash ?? formatMoney(billing.outputCost ?? 0, 4, cur),
						color: BILL_COLORS.output
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: rowStyle$6,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", {
							style: {
								...rowLabelStyle,
								color: "#22d3ee"
							},
							children: c("ring.bill.turn")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
							style: {
								...rowValueStyle,
								margin: 0
							},
							children: [
								formatTokens(billing.turnTokens ?? 0),
								" tok ",
								money(billing.turnCost, 3)
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.cacheRead"),
						tokens: billing.turnCacheReadTokens ?? 0,
						amount: dash ?? formatMoney(billing.turnHitCost ?? 0, 3, cur),
						color: BILL_COLORS.hit
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.cacheMiss"),
						tokens: (billing.turnInputTokens ?? 0) - (billing.turnCacheReadTokens ?? 0),
						amount: dash ?? formatMoney(billing.turnMissCost ?? 0, 3, cur),
						color: BILL_COLORS.miss
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.output"),
						tokens: billing.turnOutputTokens ?? 0,
						amount: dash ?? formatMoney(billing.turnOutputCost ?? 0, 3, cur),
						color: BILL_COLORS.output
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: rowStyle$6,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dt", {
							style: {
								...rowLabelStyle,
								color: "#f472b6"
							},
							children: [c("ring.bill.session"), billing.sessionRounds ? ` · ${billing.sessionRounds} ${c("ring.bill.rounds")}` : ""]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
							style: {
								...rowValueStyle,
								margin: 0
							},
							children: [
								formatTokens((billing.sessionInputTokens ?? 0) + (billing.sessionOutputTokens ?? 0)),
								" tok ",
								sessionTotal
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.cacheRead"),
						tokens: billing.sessionCacheReadTokens ?? 0,
						amount: dash ?? formatMoney(billing.sessionCacheHitCost ?? 0, 2, cur),
						color: BILL_COLORS.hit
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.cacheMiss"),
						tokens: (billing.sessionInputTokens ?? 0) - (billing.sessionCacheReadTokens ?? 0),
						amount: dash ?? formatMoney(billing.sessionMissCost ?? 0, 2, cur),
						color: BILL_COLORS.miss
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillSubRow, {
						label: c("ring.bill.output"),
						tokens: billing.sessionOutputTokens ?? 0,
						amount: dash ?? formatMoney(billing.sessionOutputCost ?? 0, 2, cur),
						color: BILL_COLORS.output
					}),
					(billing.sessionFullMissSteps ?? 0) > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: rowStyle$6,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", {
							style: {
								...rowLabelStyle,
								color: "#f43f5e"
							},
							children: c("ring.bill.fullMiss")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
							style: {
								...rowValueStyle,
								margin: 0
							},
							children: billing.sessionFullMissSteps
						})]
					})
				]
			});
		}
		/**
		* The ring entry: pressure arc trigger + the check popover. Renders nothing
		* without a projection seat or before the session has any reading.
		*/
		function ContextRing(props) {
			const live = (0, react.useSyncExternalStore)(subscribeStore, getStore);
			const hasSeat = live.seatMounted === true;
			const [open, setOpen] = (0, react.useState)(false);
			const rootRef = (0, react.useRef)(null);
			const pressure = live.pressure;
			const breakdown = live.breakdown;
			const billing = live.billing;
			const used = typeof pressure?.projectedTokens === "number" ? pressure.projectedTokens : typeof pressure?.pressureTokens === "number" ? pressure.pressureTokens : void 0;
			const window_ = typeof pressure?.contextWindow === "number" && pressure.contextWindow > 0 ? pressure.contextWindow : typeof props.contextWindowFallback === "number" && props.contextWindowFallback > 0 ? props.contextWindowFallback : void 0;
			const hasReading = used !== void 0 && window_ !== void 0 && window_ > 0;
			/** Dictionary thunk: the model panel passes `locale.bind(NS)`; without it keys render. */
			const t = props.t ?? ((key) => key);
			/** `ring.*` 读取（字典里只有一个 `%n` 占位符，有值就填）。 */
			const c = (key, value) => {
				const text = t(key);
				return value === void 0 ? text : text.replace("%n", value);
			};
			const percent = hasReading ? Math.min(100, Math.round(used / window_ * 100)) : 0;
			const color = pressureColor(percent);
			const remaining = hasReading ? Math.max(0, window_ - used) : 0;
			const rows = !hasReading || breakdown === void 0 ? [] : [
				{
					label: c("ring.system"),
					value: breakdown.systemTokens,
					color: BREAKDOWN_COLORS.system
				},
				{
					label: c("ring.tools"),
					value: breakdown.toolsTokens,
					color: BREAKDOWN_COLORS.tools
				},
				{
					label: c("ring.messages"),
					value: breakdown.messageTokens,
					color: BREAKDOWN_COLORS.messages
				}
			];
			if (!hasSeat) return null;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				style: {
					position: "relative",
					display: "inline-flex",
					flex: "0 0 auto"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					style: hasReading ? triggerStyle$1 : {
						...triggerStyle$1,
						opacity: .55
					},
					"aria-label": hasReading ? c("ring.aria", `${percent}%`) : c("ring.unset"),
					"aria-haspopup": hasReading ? "dialog" : void 0,
					"aria-expanded": open,
					onClick: () => {
						if (hasReading) setOpen((state) => !state);
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Ring, {
						percent,
						color
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: {
							...figureStyle,
							color: hasReading ? color : "var(--dsw-alias-label-caption, inherit)"
						},
						children: hasReading ? `${percent}%` : "–"
					})]
				}), open && hasReading && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: popStyle$1,
					role: "dialog",
					"aria-label": c("ring.title"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: headStyle$1,
							children: [c("ring.title"), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: {
									...rowValueStyle,
									...figureStyle
								},
								children: [
									"~",
									formatTokens(used),
									" / ",
									formatTokens(window_)
								]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: rowStyle$6,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", {
								style: rowLabelStyle,
								children: c("ring.percent")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("dd", {
								style: {
									...rowValueStyle,
									margin: 0,
									color
								},
								children: [percent, "%"]
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: rowStyle$6,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("dt", {
								style: rowLabelStyle,
								children: c("ring.remaining")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dd", {
								style: {
									...rowValueStyle,
									margin: 0
								},
								children: formatTokens(remaining)
							})]
						}),
						rows.every((row) => typeof row.value === "number") && rows.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("dl", {
							style: {
								margin: "4px 0 0",
								padding: "6px 0 0",
								borderTop: "1px solid var(--dsw-alias-border-l3, rgba(127,127,127,0.18))"
							},
							children: rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BreakdownRow, {
								label: row.label,
								value: row.value,
								color: row.color
							}, row.label))
						}),
						billing?.available === true && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BillingBlock, {
							billing,
							t
						}),
						percent >= 85 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: warnStyle,
							children: c("ring.warning")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: footStyle,
							children: [
								c("ring.window"),
								": ",
								hasReading ? window_.toLocaleString() : c("ring.unset"),
								billing?.available === true ? ` · ${billing.tier === "peak" ? c("ring.bill.peak") : billing.tier === "offPeak" ? c("ring.bill.offPeak") : billing.tier === "flat" ? c("ring.bill.flat") : c("ring.bill.unpriced")} · ${billing.priced === false ? c("ring.bill.unpriced") : billing.estimated === true ? c("ring.bill.uncalibrated") : typeof billing.catalogLabel === "string" ? c("ring.bill.pricedAs", billing.catalogLabel) : billing.pricingSource === "custom" ? c("ring.bill.custom") : billing.modelMatched === false ? c("ring.bill.estimate") : c("ring.bill.priced")}` : ""
							]
						})
					]
				})]
			});
		}
		//#endregion
		//#region src/thinking-level.ts
		/**
		* Display rank of the effort slider stops: `auto` is the scheduler sentinel and
		* sits LEFTMOST regardless of whether the model allows disabling thinking;
		* `off` / `on` follow, then the strength gradient. Ids outside the standard set
		* (custom gateway wire values such as `ultra`) rank last, in arrival order.
		*/
		const EFFORT_SLIDER_RANK = {
			auto: 0,
			off: 1,
			on: 2,
			minimal: 3,
			low: 4,
			medium: 5,
			high: 6,
			xhigh: 7,
			max: 8
		};
		/** Fallback rank for ids outside the standard table. */
		const EFFORT_SLIDER_RANK_TAIL = 100;
		/**
		* Order a model's advertised efforts for the slider track (left → right).
		* Stable sort: unknown ids keep their relative arrival order after the known
		* ranks, so a gateway's custom wire values are never dropped or reordered
		* against each other.
		*/
		function orderEffortsForSlider(efforts) {
			return [...efforts].sort((a, b) => {
				return (EFFORT_SLIDER_RANK[a.id] ?? EFFORT_SLIDER_RANK_TAIL) - (EFFORT_SLIDER_RANK[b.id] ?? EFFORT_SLIDER_RANK_TAIL);
			});
		}
		/**
		* Map the line's effective effort to a stop index of the ordered track: exact
		* id match wins; an unmatched id (e.g. a defaultEffort the track does not
		* advertise) parks on the nearest stop by display rank, ties resolving to the
		* stronger level (higher index); an absent value parks on stop 0 (the neutral
		* left end — `auto` when advertised) and an empty track always yields 0, so the
		* caller never faces an out-of-range thumb.
		*/
		function nearestEffortStopIndex(stops, value) {
			if (stops.length === 0) return 0;
			if (value === void 0) return 0;
			const exact = stops.findIndex((stop) => stop.id === value);
			if (exact >= 0) return exact;
			const rank = EFFORT_SLIDER_RANK[value] ?? EFFORT_SLIDER_RANK_TAIL;
			let best = 0;
			let bestDistance = Number.POSITIVE_INFINITY;
			stops.forEach((stop, index) => {
				const stopRank = EFFORT_SLIDER_RANK[stop.id] ?? EFFORT_SLIDER_RANK_TAIL;
				const distance = Math.abs(stopRank - rank);
				if (distance <= bestDistance) {
					bestDistance = distance;
					best = index;
				}
			});
			return best;
		}
		//#endregion
		//#region src/client/whale-mascot.ts
		/**
		* Whale-girl runner strip (鲸鱼娘侧面奔跑立绘, original left-facing
		* orientation — she rides the thumb looking back along the track),
		* inlined as a palette PNG data URL — the client bundle purity gate
		* forbids non-inline assets. Source: HanaAyane/dsh-reasoning-effort
		* assets/chibi-runner-strip.png (community whale-girl derivative);
		* regenerate via `python tools/whale-mascot.py`.
		*/
		const WHALE_RUN_STRIP_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const WHALE_RUN_STRIP = {
			frames: 8,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/geometry.ts
		/**
		* Shared layout metrics (CSS px) and class tokens for the effort slider.
		*
		* Every number here is part of the slider's geometry contract: the zone is
		* `ZONE_H` tall, the track sits `TRACK_B` above the 14px label row, thumbs
		* stay fully visible at both endpoint stops (`PAD_*`), and `at()` maps a
		* 0..1 rail fraction onto the padded rail.
		*/
		/** Thumb metrics. */
		const GIRL_W = WHALE_RUN_STRIP.frameW / 2;
		const GIRL_H = WHALE_RUN_STRIP.frameH / 2;
		/** Strip footprint in CSS px (asset is 2x). */
		const STRIP_CSS_W = WHALE_RUN_STRIP.frameW * WHALE_RUN_STRIP.frames / 2;
		const STRIP_CSS_H = WHALE_RUN_STRIP.frameH / 2;
		const ZONE_CLASS = "dsh-tl-zone";
		const RUN_CLASS = "dsh-tl-run";
		const GIRL_CLASS = "dsh-tl-girl";
		const KNOB_CLASS = "dsh-tl-knob";
		const TRACK_CLASS = "dsh-tl-track";
		const FILL_CLASS = "dsh-tl-fill";
		const CANVAS_CLASS = "dsh-tl-canvas";
		const FLARE_CLASS = "dsh-tl-flare";
		const RUN_KEYFRAMES = "dsh-tl-whale-run-keyframes";
		/**
		* Tick/label/thumb x position inside the padded rail (percent of the zone).
		*/
		function at(fraction, pad) {
			return `calc(${pad}px + ${fraction} * (100% - ${2 * pad}px))`;
		}
		//#endregion
		//#region src/client/effort-slider/themes/radiation.tsx
		const RADIATION_THEME_ID = "radiation";
		const RADIATION_CSS = `
.${ZONE_CLASS}:focus-visible { outline: 2px solid var(--dsw-alias-state-business-primary); outline-offset: 2px; }
.${TRACK_CLASS} {
  border-radius: 999px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(100deg, #03040a 0%, #071126 22%, #101d4c 45%, #302262 70%, #5d35a0 100%);
  box-shadow:
    inset 0 1px 0 rgba(189, 199, 255, .15),
    inset 0 -1px 0 rgba(0, 0, 0, .55),
    0 3px 10px rgba(12, 17, 55, .34);
}
body[data-ds-dark-theme] .${TRACK_CLASS}::after {
  content: "";
  position: absolute;
  inset: 0;
  pointer-events: none;
  background:
    radial-gradient(circle at 18% 45%, rgba(82, 130, 255, .12), transparent 24%),
    linear-gradient(90deg, rgba(0, 0, 0, .28), transparent 42%, rgba(168, 113, 255, .12));
}
body:not([data-ds-dark-theme]) .${TRACK_CLASS} {
  /* Gradient base even at 0% progress: LIGHT blue at the left deepening
     toward DARK blue at the right (matches the progress direction). */
  background: linear-gradient(90deg, #d9eafc 0%, #b3d3f5 40%, #6ba6e8 78%, #4080d8 100%);
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .9),
    inset 0 0 0 1px rgba(80, 133, 194, .14),
    0 3px 10px rgba(48, 101, 165, .13);
}
.${FILL_CLASS} {
  position: absolute;
  top: 0;
  bottom: 0;
  left: 0;
  width: var(--dsh-tl-progress, 0%);
  border-radius: inherit;
  background: linear-gradient(90deg, #ffffff 0%, #d7eaff 18%, #75afea 54%, #0751ad 100%);
  transition: width 190ms cubic-bezier(.22, 1, .36, 1);
  display: none;
}
body:not([data-ds-dark-theme]) .${FILL_CLASS} { display: block; }
.${CANVAS_CLASS} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  image-rendering: pixelated;
  mix-blend-mode: screen;
  pointer-events: none;
  transition: filter 140ms ease;
}
/* Screen only LIGHTENS — over the pale light-theme track it would wash the
   radiation out; paint it directly there. */
body:not([data-ds-dark-theme]) .${CANVAS_CLASS} { mix-blend-mode: normal; }
.${FLARE_CLASS} {
  position: absolute;
  width: 60px;
  height: 36px;
  border-radius: 50%;
  background: radial-gradient(ellipse at 100% 50%, rgba(255,255,255,.96) 0 4%, rgba(188,189,255,.8) 11%, rgba(106,87,255,.5) 28%, rgba(105,31,255,.2) 49%, transparent 74%);
  filter: blur(1.5px) saturate(1.25);
  mix-blend-mode: screen;
  transform: translate(-100%, -50%);
  transition: left 70ms linear, filter 140ms ease;
  pointer-events: none;
}
.${FLARE_CLASS}::before,
.${FLARE_CLASS}::after {
  content: "";
  position: absolute;
  inset: 50% auto auto 100%;
  border-radius: 999px;
  transform: translate(-50%, -50%);
}
.${FLARE_CLASS}::before {
  width: 52px;
  height: 1px;
  background: linear-gradient(90deg, transparent, rgba(100,160,255,.42), #f1ecff, rgba(193,82,255,.65), transparent);
  box-shadow: 0 0 7px #9b7cff, 0 0 13px rgba(72,132,255,.64);
}
.${FLARE_CLASS}::after {
  width: 1px;
  height: 20px;
  background: linear-gradient(180deg, transparent, rgba(196,190,255,.84), transparent);
  box-shadow: 0 0 7px #9c7cff;
}
.${ZONE_CLASS}[data-drag="1"] .${CANVAS_CLASS} { filter: saturate(1.45) brightness(1.28) contrast(1.06); }
.${ZONE_CLASS}[data-drag="1"] .${FLARE_CLASS} { filter: blur(1.5px) saturate(1.6) brightness(1.42); transition: none; }
.${KNOB_CLASS} {
  border-radius: 50%;
  background: #fff;
  border: 1px solid rgba(255, 255, 255, .94);
  box-shadow:
    0 0 0 2px rgba(92, 105, 255, .12),
    0 0 14px rgba(121, 82, 255, .48),
    0 2px 7px rgba(0, 0, 0, .3);
  transition: left 190ms cubic-bezier(.22, 1, .36, 1), transform 160ms ease, box-shadow 180ms ease;
}
.${ZONE_CLASS}[data-drag="1"] .${KNOB_CLASS} {
  transform: translateX(-50%) scale(1.07);
  transition: none;
  box-shadow:
    0 0 0 3px rgba(113, 115, 255, .25),
    0 0 20px rgba(74, 145, 255, .86),
    0 0 31px rgba(171, 53, 255, .66),
    0 3px 8px rgba(0, 0, 0, .32);
}
.${ZONE_CLASS}[data-top="1"] .${TRACK_CLASS} { animation: dsh-tl-dark-breathe 1.9s ease-in-out infinite; }
@keyframes dsh-tl-dark-breathe {
  0%, 100% { box-shadow: inset 0 1px 0 rgba(196,204,255,.16), 0 3px 10px rgba(18,25,72,.4); }
  50% { box-shadow: inset 0 1px 0 rgba(220,214,255,.24), 0 0 21px rgba(111,66,255,.5); }
}
body:not([data-ds-dark-theme]) .${ZONE_CLASS}[data-top="1"] .${TRACK_CLASS} { animation-name: dsh-tl-light-breathe; }
@keyframes dsh-tl-light-breathe {
  0%, 100% { box-shadow: inset 0 1px 0 rgba(255,255,255,.9), inset 0 0 0 1px rgba(67,124,193,.16), 0 3px 10px rgba(48,101,165,.13); }
  50% { box-shadow: inset 0 1px 0 rgba(255,255,255,.95), inset 0 0 0 1px rgba(67,124,193,.22), 0 3px 10px rgba(31,102,190,.22), 0 0 19px rgba(31,105,201,.24); }
}
.${RUN_CLASS} { animation: ${RUN_KEYFRAMES} 0.72s steps(8, end) infinite alternate; }
@keyframes ${RUN_KEYFRAMES} {
  from { background-position-x: 0; }
  to { background-position-x: -${STRIP_CSS_W}px; }
}
.${GIRL_CLASS} {
  filter: drop-shadow(0 1px 1px rgba(0, 0, 0, .28)) drop-shadow(0 0 5px rgba(92, 105, 255, .34));
  transform-origin: 50% 68%;
  transition: left 190ms cubic-bezier(.22, 1, .36, 1);
}
.${ZONE_CLASS}[data-drag="1"] .${GIRL_CLASS} {
  animation-duration: 0.42s;
  transition: none;
  filter: drop-shadow(0 2px 1px rgba(0, 0, 0, .28)) drop-shadow(0 0 8px rgba(87, 137, 255, .68));
}
@media (prefers-reduced-motion: reduce) {
  .${ZONE_CLASS}[data-top="1"] .${TRACK_CLASS} { animation: none; }
  .${RUN_CLASS} { animation: none; }
  .${FLARE_CLASS}, .${FILL_CLASS}, .${KNOB_CLASS} { transition: none; }
}
`;
		function drawRadiationFrame(context, width, height, time, state) {
			const origin = state.origin;
			const isDark = document.body.hasAttribute("data-ds-dark-theme");
			const cell = 4;
			const speed = state.dragging ? 2.8 : 1;
			context.clearRect(0, 0, width, height);
			if (origin <= 0) return;
			context.save();
			context.beginPath();
			context.rect(0, 0, origin, height);
			context.clip();
			for (let x = 0; x < origin; x += cell) {
				const delta = x + cell * .5 - origin;
				const distance = Math.abs(delta);
				const phaseA = distance / 10 - time * .0074 * speed;
				const phaseB = distance / 23 - time * .0041 * speed + 1.7;
				const phaseC = distance / 40 - time * .0022 * speed + 3.4;
				const sinA = Math.max(0, Math.sin(phaseA));
				const sinB = Math.max(0, Math.sin(phaseB));
				const sinC = Math.max(0, Math.sin(phaseC));
				const waveA = Math.pow(sinA, 2.6);
				const waveB = Math.pow(sinB, 3.2);
				const waveC = Math.pow(sinC, 4);
				const crest = Math.pow(sinA, 15) + Math.pow(sinB, 18) * .78;
				const wave = Math.min(1, waveA * .76 + waveB * .58 + waveC * .32);
				const trail = .38 + .62 * Math.exp(-distance / Math.max(55, width * .72));
				const pillar = Math.pow(Math.max(0, Math.sin(x / 20 + time * .0016)), 3) * .27;
				const columnEnergy = trail * (wave * 1.04 + pillar + crest * .32);
				if (columnEnergy > .012) {
					const nearness = Math.max(0, 1 - distance / Math.max(1, width * .78));
					context.fillStyle = `rgba(${isDark ? Math.round(42 + 124 * nearness + 75 * wave) : Math.round(28 + 58 * nearness + 15 * wave)}, ${isDark ? Math.round(56 + 58 * nearness + 44 * crest) : Math.round(88 + 72 * nearness + 30 * crest)}, ${isDark ? Math.round(175 + 72 * nearness + 8 * wave) : Math.round(182 + 62 * nearness)}, ${isDark ? Math.min(.88, columnEnergy * .72) : Math.min(.9, columnEnergy * .85)})`;
					context.fillRect(x, 0, 3, height);
				}
				for (let y = 0; y < height; y += cell) {
					const deltaY = y + cell * .5 - height * .5;
					const radial = Math.hypot(delta / 38, deltaY / 11);
					const halo = Math.exp(-radial * .96) * 1.08;
					const verticalShape = .58 + .42 * Math.cos(deltaY / height * Math.PI);
					const grain = .72 + .28 * Math.sin(x * .73 + y * 1.31 + time * .006);
					const alpha = Math.min(.96, (columnEnergy * .88 + halo + crest * .19) * verticalShape * grain);
					if (alpha < .035) continue;
					const hot = Math.max(0, 1 - radial / 2.4);
					context.fillStyle = `rgba(${isDark ? Math.round(54 + 148 * hot + 42 * wave + 35 * crest) : Math.round(20 + 92 * hot + 18 * wave)}, ${isDark ? Math.round(68 + 78 * hot + 46 * crest) : Math.round(78 + 80 * hot + 30 * crest)}, ${isDark ? Math.round(186 + 64 * hot) : Math.round(188 + 62 * hot)}, ${isDark ? alpha : alpha * .95})`;
					context.fillRect(x, y, 3, 3);
				}
			}
			for (let i = 0; i < 14; i += 1) {
				const particleX = origin - (time * (state.dragging ? .16 : .065) * (.78 + i % 5 * .09) + i * 23) % Math.max(30, origin + 64);
				if (particleX < -24 || particleX > width + 16) continue;
				const particleY = 3 + (i * 13 + Math.sin(time * .003 + i) * 5) % Math.max(7, height - 6);
				const length = 4 + i % 4 * 4 + (state.dragging ? 6 : 0);
				const alpha = .28 + i % 5 * .1;
				const streak = context.createLinearGradient(particleX, 0, particleX + length, 0);
				streak.addColorStop(0, isDark ? "rgba(72,118,255,0)" : "rgba(24,94,184,0)");
				streak.addColorStop(.68, isDark ? `rgba(112,135,255,${alpha})` : `rgba(36,108,202,${alpha * .72})`);
				streak.addColorStop(1, isDark ? `rgba(236,222,255,${Math.min(1, alpha + .26)})` : `rgba(103,175,248,${Math.min(.82, alpha + .18)})`);
				context.fillStyle = streak;
				context.fillRect(particleX, particleY, length, i % 3 === 0 ? 2 : 1);
			}
			const glow = context.createRadialGradient(origin, height / 2, 0, origin, height / 2, 24);
			glow.addColorStop(0, isDark ? "rgba(255,255,255,.82)" : "rgba(255,255,255,.86)");
			glow.addColorStop(.14, isDark ? "rgba(183,190,255,.54)" : "rgba(162,210,255,.48)");
			glow.addColorStop(.44, isDark ? "rgba(103,74,255,.28)" : "rgba(37,112,207,.22)");
			glow.addColorStop(1, isDark ? "rgba(86,31,210,0)" : "rgba(25,91,181,0)");
			context.fillStyle = glow;
			context.fillRect(origin - 26, 0, 52, height);
			context.restore();
		}
		/**
		* Theme painter: maps the live `ThemeDrawState` onto the radiation frame.
		* The canvas fills the padded track, so the thumb's fraction maps directly
		* onto the canvas width (no extra pad offset).
		*/
		function drawRadiation(context, width, height, time, state) {
			drawRadiationFrame(context, width, height, time, {
				origin: state.fraction * width,
				dragging: state.dragging
			});
		}
		/**
		* The radiation track DOM: light-theme progress fill, the screen-blended
		* radiation canvas, the flare pill, and interior stop dots.
		*/
		function RadiationTrack({ stops, fraction, shownIndex, count, pad, canvasRef }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TRACK_CLASS,
				style: {
					position: "absolute",
					left: `${pad}px`,
					right: `${pad}px`,
					bottom: `16px`,
					height: `24px`,
					"--dsh-tl-progress": `${fraction * 100}%`
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: FILL_CLASS }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: CANVAS_CLASS
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: FLARE_CLASS,
						style: {
							left: `${fraction * 100}%`,
							top: "50%"
						}
					}),
					stops.slice(1, -1).map((stop, offset) => {
						const index = offset + 1;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
							position: "absolute",
							bottom: `8.5px`,
							left: `${index / Math.max(1, count - 1) * 100}%`,
							width: "7px",
							height: "7px",
							borderRadius: "50%",
							background: "#fff",
							border: "1px solid var(--dsw-alias-border-l2)",
							boxSizing: "border-box",
							transform: "translateX(-50%)",
							pointerEvents: "none",
							zIndex: 2,
							opacity: index <= shownIndex ? 1 : .65
						} }, stop.id);
					})
				]
			});
		}
		/** The default theme: radiation track FX + the pale-knob/flare kit. */
		const RADIATION_THEME = {
			id: RADIATION_THEME_ID,
			css: RADIATION_CSS,
			Track: RadiationTrack,
			draw: drawRadiation,
			animate: true
		};
		//#endregion
		//#region src/client/effort-slider/themes/index.ts
		/** Registered track themes keyed by id. RS-1 ships the default only. */
		const THEMES = { [RADIATION_THEME_ID]: RADIATION_THEME };
		const STYLE_PREFIX = "dsh-thinking-levels-effort-slider";
		const injected = /* @__PURE__ */ new Set();
		/** The `<style>` element id used for a theme (radiation keeps the legacy id). */
		function themeStyleId(theme) {
			return theme.id === "radiation" ? STYLE_PREFIX : `${STYLE_PREFIX}-${theme.id}`;
		}
		/** Inject the theme stylesheet once per document. */
		function ensureThemeStyle(theme) {
			if (injected.has(theme.id) || document.getElementById(themeStyleId(theme)) !== null) {
				injected.add(theme.id);
				return;
			}
			const style = document.createElement("style");
			style.id = themeStyleId(theme);
			style.textContent = theme.css;
			document.head.appendChild(style);
			injected.add(theme.id);
		}
		//#endregion
		//#region src/client/effort-slider/index.tsx
		/**
		* Segment slider for one model line's reasoning effort (the 改造 of the retired
		* per-line `<select>`). Moved into `effort-slider/` with the geometry helpers
		* and the default `radiation` theme extracted; behavior is unchanged.
		*
		* Interaction follows the approved dsh-reasoning-effort visual spec: the thumb
		* follows the pointer CONTINUOUSLY and snaps to a stop on release (one
		* `directory.select` per gesture), the plain thumb is pure white in every
		* theme, the full thumb stays visible at both track endpoints, and
		* reduced-motion freezes motion. Deviations requested for this plugin: the
		* stop count adapts to the model's advertised efforts (not a fixed triple),
		* `auto` is pinned leftmost (see `orderEffortsForSlider`), and the whale-girl
		* runner thumb is per-line — DeepSeek lines run the 8-frame strip, every other
		* model gets the plain knob.
		*
		* The track is drawn by a theme from `./themes/` (default: the procedural
		* radiation canvas). Inline styling only (no CSS modules in the client
		* bundle); each theme stylesheet is injected once into `document.head` under a
		* plugin-prefixed id. All math is defensive: a render throw here would
		* abdicate the whole model-seat entry back to the shipped selector.
		*/
		const zoneStyle = {
			position: "relative",
			flex: "1 1 auto",
			minWidth: "100px",
			height: `74px`,
			isolation: "isolate",
			zIndex: 1,
			touchAction: "none",
			userSelect: "none",
			WebkitUserSelect: "none"
		};
		const zoneDisabledStyle = {
			...zoneStyle,
			opacity: .55,
			cursor: "default"
		};
		const zoneActiveStyle = {
			...zoneStyle,
			cursor: "pointer"
		};
		const girlStyle = {
			position: "absolute",
			width: `${GIRL_W}px`,
			height: `${GIRL_H}px`,
			backgroundImage: `url(${WHALE_RUN_STRIP_SRC})`,
			backgroundSize: `${STRIP_CSS_W}px ${STRIP_CSS_H}px`,
			backgroundRepeat: "no-repeat",
			transform: "translateX(-50%)",
			pointerEvents: "none"
		};
		const knobStyle$1 = {
			position: "absolute",
			width: `28px`,
			height: `28px`,
			transform: "translateX(-50%)",
			pointerEvents: "none",
			boxSizing: "border-box"
		};
		const labelStyle$4 = {
			position: "absolute",
			bottom: "0",
			height: `14px`,
			lineHeight: `14px`,
			fontSize: "10px",
			color: "var(--dsw-alias-label-tertiary)",
			whiteSpace: "nowrap",
			transform: "translateX(-50%)",
			pointerEvents: "none"
		};
		const labelActiveStyle = {
			...labelStyle$4,
			color: "var(--dsw-alias-state-business-primary)",
			fontWeight: 600
		};
		/**
		* The effort slider for one model line. Renders `null` for an empty stop list —
		* a thrown render would abdicate the whole model-seat entry.
		*/
		function EffortSlider({ stops, value, mascot, disabled, onCommit, t }) {
			const [dragPos, setDragPos] = (0, react.useState)(null);
			const dragRef = (0, react.useRef)(null);
			const [keyIndex, setKeyIndex] = (0, react.useState)(null);
			const canvasRef = (0, react.useRef)(null);
			const fxRef = (0, react.useRef)({
				fraction: 0,
				index: 0,
				count: 0,
				top: false,
				dragging: false,
				reducedMotion: false
			});
			const redrawRef = (0, react.useRef)(null);
			const theme = THEMES.radiation;
			const Track = theme.Track;
			(0, react.useEffect)(() => {
				redrawRef.current?.();
			});
			/**
			* The track canvas loop: dpr-aware resize, theme-following redraws, one rAF
			* frame per tick — or static single frames when the user prefers reduced
			* motion. Everything dies with the effect (the editor row unmount). Mounted
			* before the empty-stops early return: hooks must run unconditionally (with
			* no stops the canvas never renders and the effect no-ops).
			*/
			(0, react.useEffect)(() => {
				const canvas = canvasRef.current;
				const drawFrame = theme.draw;
				if (canvas === null || drawFrame === void 0) return;
				const context = canvas.getContext("2d");
				if (context === null) return;
				const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
				let width = 1;
				let height = 1;
				let frame = 0;
				const resize = () => {
					const bounds = canvas.getBoundingClientRect();
					const ratio = Math.min(window.devicePixelRatio || 1, 2);
					width = Math.max(1, bounds.width);
					height = Math.max(1, bounds.height);
					canvas.width = Math.max(1, Math.round(width * ratio));
					canvas.height = Math.max(1, Math.round(height * ratio));
					context.setTransform(ratio, 0, 0, ratio, 0, 0);
				};
				const draw = (time = performance.now()) => {
					drawFrame(context, width, height, time, {
						...fxRef.current,
						reducedMotion: reducedMotion.matches
					});
				};
				const loop = (time) => {
					draw(time);
					frame = window.requestAnimationFrame(loop);
				};
				const redraw = () => {
					if (reducedMotion.matches) draw();
				};
				const resizeObserver = new ResizeObserver(() => {
					resize();
					draw();
				});
				const themeObserver = new MutationObserver(() => draw());
				resizeObserver.observe(canvas);
				themeObserver.observe(document.body, {
					attributes: true,
					attributeFilter: ["data-ds-dark-theme"]
				});
				redrawRef.current = redraw;
				resize();
				draw();
				if (!reducedMotion.matches && theme.animate) frame = window.requestAnimationFrame(loop);
				return () => {
					window.cancelAnimationFrame(frame);
					resizeObserver.disconnect();
					themeObserver.disconnect();
					redrawRef.current = null;
				};
			}, [theme]);
			if (stops.length === 0) return null;
			ensureThemeStyle(theme);
			const pad = mascot ? 18 : 14;
			const count = stops.length;
			const indexOf = (fraction) => count <= 1 ? 0 : Math.min(count - 1, Math.max(0, Math.round(fraction * (count - 1))));
			const fractionOf = (index) => count <= 1 ? 0 : index / (count - 1);
			const committedIndex = nearestEffortStopIndex(stops, value);
			const shownFraction = dragPos ?? fractionOf(keyIndex ?? committedIndex);
			const shownIndex = indexOf(shownFraction);
			const dragging = dragPos !== null;
			fxRef.current = {
				fraction: shownFraction,
				index: shownIndex,
				count,
				top: shownIndex === count - 1,
				dragging,
				reducedMotion: fxRef.current.reducedMotion
			};
			/** Pointer → 0..1 fraction within the padded rail of the zone's box. */
			const fractionFromEvent = (event) => {
				const rect = event.currentTarget.getBoundingClientRect();
				if (rect.width <= 2 * pad) return 0;
				return clamp01((event.clientX - rect.left - pad) / (rect.width - 2 * pad));
			};
			const onPointerDown = (event) => {
				if (disabled) return;
				event.preventDefault();
				event.stopPropagation();
				event.currentTarget.setPointerCapture(event.pointerId);
				const fraction = fractionFromEvent(event);
				dragRef.current = fraction;
				setDragPos(fraction);
			};
			const onPointerMove = (event) => {
				if (disabled || dragRef.current === null) return;
				event.stopPropagation();
				const fraction = fractionFromEvent(event);
				dragRef.current = fraction;
				setDragPos(fraction);
			};
			const settle = (event) => {
				if (disabled || dragRef.current === null) return;
				event.stopPropagation();
				const index = indexOf(dragRef.current);
				dragRef.current = null;
				setDragPos(null);
				const id = stops[index]?.id;
				if (id !== void 0 && id !== value) onCommit(id);
			};
			const onKeyDown = (event) => {
				if (disabled) return;
				const current = keyIndex ?? committedIndex;
				let next;
				if (event.key === "ArrowLeft" || event.key === "ArrowDown") next = Math.max(0, current - 1);
				else if (event.key === "ArrowRight" || event.key === "ArrowUp") next = Math.min(count - 1, current + 1);
				else if (event.key === "Home") next = 0;
				else if (event.key === "End") next = count - 1;
				else return;
				event.preventDefault();
				event.stopPropagation();
				setKeyIndex(next);
			};
			const onKeyUp = (event) => {
				if (disabled || keyIndex === null) return;
				const moved = event.key === "ArrowLeft" || event.key === "ArrowRight" || event.key === "ArrowUp" || event.key === "ArrowDown" || event.key === "Home" || event.key === "End";
				event.stopPropagation();
				if (!moved) return;
				const id = stops[keyIndex]?.id;
				setKeyIndex(null);
				if (id !== void 0 && id !== value) onCommit(id);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "slider",
				className: ZONE_CLASS,
				"data-theme": theme.id,
				tabIndex: disabled ? -1 : 0,
				"aria-label": t("input.effort.title"),
				"aria-valuemin": 0,
				"aria-valuemax": count - 1,
				"aria-valuenow": shownIndex,
				"aria-valuetext": stops[shownIndex]?.name ?? stops[committedIndex]?.id ?? "",
				"data-drag": dragging ? "1" : "0",
				"data-top": shownIndex === count - 1 ? "1" : "0",
				style: disabled ? zoneDisabledStyle : zoneActiveStyle,
				onPointerDown,
				onPointerMove,
				onPointerUp: settle,
				onPointerCancel: settle,
				onKeyDown,
				onKeyUp,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Track, {
						stops,
						fraction: shownFraction,
						shownIndex,
						count,
						dragging,
						pad,
						canvasRef
					}),
					mascot ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: `${RUN_CLASS} ${GIRL_CLASS}`,
						style: {
							...girlStyle,
							left: at(shownFraction, pad),
							bottom: `24px`
						}
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: KNOB_CLASS,
						style: {
							...knobStyle$1,
							left: at(shownFraction, pad),
							bottom: `14px`
						}
					}),
					count <= 6 && stops.map((stop, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							...index === shownIndex ? labelActiveStyle : labelStyle$4,
							left: at(fractionOf(index), pad)
						},
						children: stop.name
					}, stop.id))
				]
			});
		}
		const clamp01 = (value) => Math.min(1, Math.max(0, value));
		/** The multi-level context-window presets, in ascending order. */
		const CONTEXT_WINDOW_PRESETS = [
			{
				label: "64K",
				value: 64e3
			},
			{
				label: "128K",
				value: 131072
			},
			{
				label: "256K",
				value: 256e3
			},
			{
				label: "400K",
				value: 4e5
			},
			{
				label: "512K",
				value: 524288
			},
			{
				label: "1M",
				value: 1e6
			}
		];
		/** Format a token count as a readable label (exact presets keep their label). */
		function formatContextWindow(value) {
			const preset = CONTEXT_WINDOW_PRESETS.find((candidate) => candidate.value === value);
			if (preset !== void 0) return preset.label;
			if (value >= 1e6) return "1M";
			if (value >= 1024) return `${Math.round(value / 1024)}K`;
			return String(value);
		}
		/**
		* Validate a context-window candidate (number or numeric string). Accepts only
		* base-10 integers inside [CONTEXT_WINDOW_MIN, CONTEXT_WINDOW_MAX]; anything
		* else (float, 'abc', '1e3', out-of-range) is rejected with a reason.
		*/
		function validateContextWindow(value) {
			const raw = typeof value === "string" ? value.trim() : value;
			const asString = typeof raw === "string" ? raw : String(raw);
			if (!/^\d+$/.test(asString)) return {
				ok: false,
				reason: "integer"
			};
			const numeric = Number(asString);
			if (!Number.isSafeInteger(numeric)) return {
				ok: false,
				reason: "integer"
			};
			if (numeric < 2e3 || numeric > 1e6) return {
				ok: false,
				reason: "range"
			};
			return {
				ok: true,
				value: numeric
			};
		}
		//#endregion
		//#region src/client/team-mode-row.tsx
		/**
		* The agent-team collaboration row at the bottom of the takeover model panel.
		*
		* Why a re-draw instead of importing the official component: the shipped
		* `ui-agent-team` summary row lives in the harness client packages, which the
		* plugin neither value-imports (bundle purity gate) nor can depend on (its
		* primitives root package is a stub on the supported lines). So this row
		* reproduces the official behaviour over the same two host surfaces, without
		* leaving the plugin:
		*
		* - state: the session's `agentTeam` projection (`enabled`), read through the
		*   session standard seat's `useProjection` hook — the same read the official
		*   row performs (`useProjection('agentTeam')`);
		* - change: `remote.agentTeams.setEnabled(sessionId, enabled)`, surfaced into
		*   this component as a `TeamSwitchFace` (string error or null);
		* - visibility: root sessions only — an addressed sub-session
		*   (`useSession(s => s.subagent !== null)`) or a session listed with
		*   `origin === 'subagent'` renders nothing at all;
		* - close protection: when `modelSelection.lastUsed !== null` the official UI
		*   asks first; here the confirmation replaces the row inline (the takeover
		*   popup is a plain absolutely-positioned div, no primitives Modal), same copy
		*   and the same cancel/confirm pair;
		* - failure: the host message is shown inline and the switch stays clickable —
		*   never an optimistic flip, the projection is the only source of truth.
		*
		* Capability gate — a pure capability probe, never a version check: the
		* session standard seat's `useProjection` hook is simply absent on harness
		* lines that ship no `ui-session` client half, and `useProjection('agentTeam')`
		* is `undefined` while the host's `agent-team` row is not loaded/disabled.
		* One gate covers both: no projection → no row.
		*
		* Hook-order discipline: the three session hooks are resolved to module-level
		* no-op fallbacks BEFORE the gate, so every render calls the same hook count in
		* the same order — an early return never precedes a hook.
		*/
		const useNoProjection = (_key) => void 0;
		const useNoSession = (_select) => void 0;
		const useNoSessions = (_select) => void 0;
		/** Read one projection snapshot into a record, tolerating both the bare state
		* and the `{ value }` wrapper (the settings-handle shape; patched/older host
		* wrappers and test doubles must not turn a cosmetic read into a dead one). */
		function projectionRecord(snapshot) {
			if (typeof snapshot !== "object" || snapshot === null) return void 0;
			const record = snapshot;
			const inner = record["value"];
			return typeof inner === "object" && inner !== null && !("enabled" in record) && !("lastUsed" in record) ? inner : record;
		}
		const rowStyle$5 = {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			paddingTop: "8px",
			marginTop: "2px",
			borderTop: "1px solid var(--dsw-alias-border-l2)"
		};
		const copyStyle = {
			flex: "1 1 auto",
			minWidth: 0,
			display: "flex",
			flexDirection: "column",
			gap: "1px"
		};
		const labelStyle$3 = {
			color: "var(--dsw-alias-label-primary)",
			fontSize: "12px",
			lineHeight: "18px"
		};
		const descriptionStyle = {
			color: "var(--dsw-alias-label-tertiary)",
			fontSize: "11px",
			lineHeight: "15px"
		};
		const switchStyle = {
			flex: "0 0 auto",
			position: "relative",
			width: "36px",
			height: "20px",
			padding: "0",
			border: "1px solid var(--dsw-alias-border-l3, rgba(118, 128, 150, 0.55))",
			borderRadius: "10px",
			background: "var(--dsw-alias-bg-layer-3, rgba(118, 128, 150, 0.32))",
			cursor: "pointer",
			transition: "background 120ms ease, border-color 120ms ease",
			boxShadow: "inset 0 1px 2px rgba(15, 20, 35, 0.16)"
		};
		const switchOnStyle = {
			...switchStyle,
			background: "var(--dsw-alias-state-business-primary, #4d6bfe)",
			borderColor: "var(--dsw-alias-state-business-primary, #4d6bfe)",
			boxShadow: "inset 0 1px 2px rgba(15, 20, 35, 0.22)"
		};
		const switchDisabledStyle = {
			opacity: .45,
			cursor: "default"
		};
		const stateStyle = {
			flex: "0 0 auto",
			minWidth: "18px",
			textAlign: "right",
			color: "var(--dsw-alias-label-tertiary)",
			fontSize: "11px",
			lineHeight: "16px",
			fontVariantNumeric: "tabular-nums"
		};
		const stateOnStyle = {
			...stateStyle,
			color: "var(--dsw-alias-state-business-primary, #4d6bfe)"
		};
		const knobStyle = {
			position: "absolute",
			top: "1px",
			left: "1px",
			width: "16px",
			height: "16px",
			borderRadius: "50%",
			background: "#fff",
			boxShadow: "0 1px 3px rgba(15, 20, 35, 0.45)",
			transition: "transform 120ms ease"
		};
		const knobOnStyle = {
			...knobStyle,
			transform: "translateX(16px)"
		};
		const confirmStyle = {
			display: "flex",
			flexDirection: "column",
			gap: "6px"
		};
		const confirmCopyStyle = {
			color: "var(--dsw-alias-label-primary)",
			fontSize: "12px",
			lineHeight: "17px"
		};
		const confirmWarningStyle = {
			color: "var(--dsw-alias-label-tertiary)",
			fontSize: "11px",
			lineHeight: "15px"
		};
		const confirmActionsStyle = {
			display: "flex",
			gap: "6px",
			justifyContent: "flex-end"
		};
		const secondaryButtonStyle = {
			height: "22px",
			padding: "0 8px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "6px",
			background: "transparent",
			color: "var(--dsw-alias-label-secondary)",
			font: "inherit",
			fontSize: "12px",
			cursor: "pointer"
		};
		const dangerButtonStyle = {
			...secondaryButtonStyle,
			borderColor: "var(--dsw-alias-state-error-primary)",
			color: "var(--dsw-alias-state-error-primary)"
		};
		const errorStyle$2 = {
			color: "var(--dsw-alias-state-error-primary)",
			fontSize: "11px",
			lineHeight: "15px"
		};
		/**
		* The agent-team collaboration row.
		*
		* Renders nothing (root sessions only, capability-gated) unless every surface
		* is present; otherwise it keeps three local flags: `pending` (a write is in
		* flight), `confirming` (the close confirmation replaced the row) and `error`
		* (the last host message, cleared by the next attempt).
		*/
		function TeamModeRow(props) {
			const { sessionId, locked, team, useProjection, useSession, useSessions, t } = props;
			const readProjection = useProjection ?? useNoProjection;
			const readSession = useSession ?? useNoSession;
			const readSessions = useSessions ?? useNoSessions;
			const [pending, setPending] = (0, react.useState)(false);
			const [confirming, setConfirming] = (0, react.useState)(false);
			const [error, setError] = (0, react.useState)(null);
			const teamState = projectionRecord(readProjection("agentTeam"));
			const enabled = teamState?.enabled === true;
			const lastUsed = projectionRecord(readProjection("modelSelection"))?.lastUsed;
			const addressed = readSession((session) => typeof session === "object" && session !== null && "subagent" in session && session.subagent !== null) === true;
			const listed = readSessions((state) => typeof state === "object" && state !== null && state.byId?.[sessionId]?.origin === "subagent") === true;
			if (team === void 0) return null;
			if (teamState === void 0) return null;
			if (addressed || listed) return null;
			const disabled = locked === true || pending;
			/** Push one state to the host. No local write: the projection reports back. */
			const commit = (next) => {
				setPending(true);
				setError(null);
				team.setEnabled(sessionId, next).then((message) => {
					setError(message);
				}).catch((reason) => {
					setError(reason instanceof Error ? reason.message : String(reason));
				}).then(() => {
					setPending(false);
				});
			};
			/** One tap on the switch: closing asks first when the team was used. */
			const toggle = () => {
				if (disabled) return;
				if (enabled && lastUsed !== null && lastUsed !== void 0) {
					setConfirming(true);
					setError(null);
					return;
				}
				commit(!enabled);
			};
			const toggleAria = enabled ? t("panel.team.on") : t("panel.team.off");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: confirmStyle,
				children: [confirming ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: confirmStyle,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: confirmCopyStyle,
							children: t("panel.team.disable")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: confirmWarningStyle,
							children: t("panel.team.disableWarning")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: confirmActionsStyle,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								style: secondaryButtonStyle,
								onClick: () => {
									setConfirming(false);
								},
								children: t("panel.team.cancel")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: pending,
								style: dangerButtonStyle,
								onClick: () => {
									setConfirming(false);
									commit(false);
								},
								children: t("panel.team.confirmDisable")
							})]
						})
					]
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					style: rowStyle$5,
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: copyStyle,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: labelStyle$3,
								children: t("panel.team.label")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: descriptionStyle,
								children: t("panel.team.description")
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: enabled ? stateOnStyle : stateStyle,
							"data-team-state": enabled ? "on" : "off",
							children: enabled ? t("panel.team.on") : t("panel.team.off")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							role: "switch",
							"aria-checked": enabled,
							"aria-label": t("panel.team.label"),
							title: toggleAria,
							disabled,
							"data-team-switch": enabled ? "on" : "off",
							style: {
								...enabled ? switchOnStyle : switchStyle,
								...disabled ? switchDisabledStyle : void 0
							},
							onClick: toggle,
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: enabled ? knobOnStyle : knobStyle,
								"aria-hidden": "true"
							})
						})
					]
				}), error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					style: errorStyle$2,
					role: "status",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("panel.team.failed") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: error })]
				})]
			});
		}
		//#endregion
		//#region src/client/subagent-limits-row.tsx
		/**
		* Subagent delegation limits row in the takeover model panel.
		*
		* Sits directly below the agent-team row and edits the host `subagent`
		* namespace's two numeric limits (maximum recursion depth and subagent
		* parallelism). Visibility is capability-gated: no scope handle or a scope
		* status other than `ready` renders nothing, so hosts that serve no
		* `subagent` namespace (or carry no effective integers) keep the panel
		* unchanged.
		*
		* Writes are gesture-committed: dragging or holding a range key only updates
		* local draft state; pointer release or key release commits one `set` through
		* the namespace handle, which carries the host revision fence. A refused write
		* reports through the panel toast and the display returns to the authoritative
		* snapshot. Stored values outside the slider band display as-is and are never
		* clamped on open.
		*/
		const FIELDS = ["maxDepth", "maxActiveSubagents"];
		/**
		* Slider bounds per limit. The settings page still accepts larger values; the
		* slider only produces a value inside its own band, so an out-of-band stored
		* value shows as itself and is never silently clamped on open.
		*/
		const RANGE = {
			maxDepth: {
				min: 0,
				max: 5
			},
			maxActiveSubagents: {
				min: 1,
				max: 16
			}
		};
		const LABEL_KEY = {
			maxDepth: "subagentMaxDepth",
			maxActiveSubagents: "subagentMaxActive"
		};
		/** Keys the range handles itself; they commit once on release. */
		const COMMIT_KEYS = /* @__PURE__ */ new Set([
			"ArrowLeft",
			"ArrowRight",
			"ArrowUp",
			"ArrowDown",
			"Home",
			"End",
			"PageUp",
			"PageDown"
		]);
		const clamp = (value, field) => Math.min(RANGE[field].max, Math.max(RANGE[field].min, value));
		/** Stable snapshot used while the scope handle is absent. */
		const ABSENT_SNAPSHOT = Object.freeze({
			status: "unavailable",
			value: void 0,
			revision: void 0,
			writable: false,
			base: void 0,
			user: void 0,
			mode: "memory"
		});
		const noopUnsubscribe = () => {};
		function readLimits(snapshot) {
			if (snapshot.status !== "ready") return void 0;
			const value = snapshot.value;
			if (value === void 0) return void 0;
			const maxDepth = value.maxDepth;
			const maxActiveSubagents = value.maxActiveSubagents;
			if (typeof maxDepth !== "number" || !Number.isSafeInteger(maxDepth) || maxDepth < 0) return void 0;
			if (typeof maxActiveSubagents !== "number" || !Number.isSafeInteger(maxActiveSubagents) || maxActiveSubagents < 1) return;
			return {
				maxDepth,
				maxActiveSubagents,
				writable: snapshot.writable === true
			};
		}
		const rowStyle$4 = {
			display: "flex",
			flexDirection: "column",
			gap: "4px",
			paddingTop: "8px",
			marginTop: "2px",
			borderTop: "1px solid var(--dsw-alias-border-l2)"
		};
		const cellsStyle = {
			display: "grid",
			gridTemplateColumns: "1fr 1fr",
			gap: "6px"
		};
		const cellStyle = {
			display: "flex",
			flexDirection: "column",
			gap: "2px",
			minWidth: 0,
			padding: "6px 8px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "6px",
			background: "transparent",
			color: "var(--dsw-alias-label-primary)",
			font: "inherit",
			textAlign: "start",
			cursor: "pointer"
		};
		const cellExpandedStyle = { borderColor: "var(--dsw-alias-state-business-primary)" };
		const cellDisabledStyle = {
			opacity: .6,
			cursor: "default"
		};
		const labelStyle$2 = {
			overflow: "hidden",
			color: "var(--dsw-alias-label-secondary)",
			fontSize: "12px",
			lineHeight: "18px",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		};
		const valueStyle$1 = {
			display: "flex",
			alignItems: "center",
			gap: "4px",
			fontSize: "14px",
			lineHeight: "20px",
			fontVariantNumeric: "tabular-nums"
		};
		const bandStyle = {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			padding: "2px 4px 4px"
		};
		const rangeStyle = {
			flex: "1 1 auto",
			minWidth: 0,
			accentColor: "var(--dsw-alias-state-business-primary)"
		};
		const bandValueStyle = {
			flex: "0 0 auto",
			minWidth: "2ch",
			color: "var(--dsw-alias-label-secondary)",
			fontSize: "12px",
			lineHeight: "18px",
			fontVariantNumeric: "tabular-nums",
			textAlign: "end"
		};
		/**
		* Render the delegation-limits row, or nothing while the host serves no
		* readable `subagent` limits.
		* @param props - subagent scope, composer lock, locale copy and failure reporter.
		* @returns The two-cell row with at most one expanded slider band, or null.
		*/
		function SubagentLimitsRow({ scope, locked, t, reportFailure }) {
			const snapshot = (0, react.useSyncExternalStore)((listener) => scope?.subscribe(listener) ?? noopUnsubscribe, () => scope?.getSnapshot() ?? ABSENT_SNAPSHOT);
			const [openField, setOpenField] = (0, react.useState)(null);
			const [draft, setDraft] = (0, react.useState)(null);
			const [pending, setPending] = (0, react.useState)(null);
			const limits = readLimits(snapshot);
			if (scope === void 0 || limits === void 0) return null;
			const form = scope;
			const busy = limits.writable !== true || locked === true || pending !== null;
			const toggle = (field) => {
				if (busy) return;
				setOpenField((previous) => previous === field ? null : field);
				setDraft(null);
			};
			const commit = (field, value) => {
				if (value === limits[field]) {
					setDraft(null);
					return;
				}
				setPending(field);
				const fail = () => {
					reportFailure?.(t("saveFailed"));
				};
				let request;
				try {
					request = form.set(field, value);
				} catch {
					setPending(null);
					setDraft(null);
					fail();
					return;
				}
				request.then((accepted) => {
					if (accepted === false) fail();
				}, fail).then(() => {
					setPending(null);
					setDraft(null);
				});
			};
			const sliderValue = (field) => clamp(draft !== null && openField === field ? draft : limits[field], field);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: rowStyle$4,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: cellsStyle,
					children: FIELDS.map((field) => {
						const expanded = openField === field;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							"data-limit-field": field,
							"aria-expanded": expanded,
							"aria-label": `${t(LABEL_KEY[field])} ${String(limits[field])}`,
							disabled: busy,
							style: {
								...cellStyle,
								...expanded ? cellExpandedStyle : void 0,
								...busy ? cellDisabledStyle : void 0
							},
							onClick: () => {
								toggle(field);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: labelStyle$2,
								children: t(LABEL_KEY[field])
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: valueStyle$1,
								"data-limit-value": String(limits[field]),
								children: String(limits[field])
							})]
						}, field);
					})
				}), openField !== null ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					"data-limit-band": openField,
					style: bandStyle,
					onKeyDown: (event) => {
						if (event.key === "ArrowUp" || event.key === "ArrowDown") event.stopPropagation();
					},
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						type: "range",
						"data-limit-slider": openField,
						"aria-label": t(LABEL_KEY[openField]),
						min: RANGE[openField].min,
						max: RANGE[openField].max,
						step: 1,
						value: sliderValue(openField),
						disabled: busy,
						style: rangeStyle,
						onChange: (event) => {
							setDraft(Number(event.currentTarget.value));
						},
						onInput: (event) => {
							setDraft(Number(event.currentTarget.value));
						},
						onPointerUp: () => {
							if (draft !== null) commit(openField, draft);
						},
						onKeyUp: (event) => {
							if (COMMIT_KEYS.has(event.key) && draft !== null) commit(openField, draft);
						}
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: bandValueStyle,
						"data-limit-readout": openField,
						children: String(sliderValue(openField))
					})]
				}) : null]
			});
		}
		//#endregion
		//#region src/client/model-panel.tsx
		/**
		* Model-seat panel for the composer (`conversation.input.model`).
		*
		* Why this seat: the shipped `ModelSelect` renders no slots inside its popup,
		* so a plugin can never contribute *into* that panel — the working pattern
		* (proven by dsh-reasoning-effort) is to occupy the model seat itself: one
		* registered entry named after the seat with `priority: -1` replaces the
		* shipped trigger and popup outright. This component then renders its own
		* picker over the harness's shared model directory (`modelDirectories`
		* service), so model switching keeps working, and adds what the official
		* popup cannot offer: a context-window editor on every model line.
		*
		* Per-line context window (the "max context window" moved into each line):
		* each model row carries a compact chip showing the model's effective
		* `contextWindow`; clicking it opens an inline editor row (preset slider,
		* custom-integer input, Clear). Writes follow the same two-family discipline
		* the retired composer pill used (both consumed live by
		* `resolveModelInfo(...).context.contextWindow`, effective on the next
		* request without a restart):
		* - Custom gateways (`llm-pi-ai` providers): writes the model entry's
		*   `contextWindow` under `providers[provider].models[i]`; a gateway model
		*   missing from the config has no write target and renders the chip disabled.
		* - Official DeepSeek (`deepseek-official`, the `llm-deepseek` entry): writes
		*   the catalog model's `contextWindow` when listed, otherwise caps via
		*   `defaultContextWindow`.
		*
		* Per-line reasoning effort (the 改造 panel): the retired per-line `<select>`
		* became an effort chip that expands an inline segment slider
		* (`EffortSlider`) under the model line — stop count adapts to the model's
		* advertised efforts, `auto` sits leftmost, the thumb follows the pointer and
		* snaps on release. DeepSeek lines run the whale-girl runner strip as the
		* thumb (`isDeepSeekLine`); every other model gets the plain white knob. The
		* select's "provider default" reset survives as the ↺ button of the slider
		* row (submits the declared `defaultEffort`).
		*
		* Graceful degradation: when the harness provides no `modelDirectories`
		* service (older lines) the registration is skipped entirely and the shipped
		* model selector stays untouched.
		*/
		/** The official DeepSeek provider route owned by the llm-deepseek adapter. */
		const DEEPSEEK_PROVIDER = "deepseek-official";
		/** llm-deepseek's native default context capacity (DEFAULT_CONTEXT_WINDOW).
		* exported for the settings-card editor (4.4.0, takeoverUi off). */
		const DEEPSEEK_DEFAULT_WINDOW = 1e6;
		/** Slider stop an unset window parks on: the thumb needs a position, the readout stays "unset". */
		const UNSET_STOP_INDEX = CONTEXT_WINDOW_PRESETS.findIndex((preset) => preset.value === 256e3);
		/**
		* Whether one model line gets the whale-girl runner thumb: the official
		* DeepSeek route plus any gateway model whose id or display name says
		* deepseek (custom "DeepSeek"-named providers). Every other line gets the
		* plain white knob.
		*/
		const isDeepSeekLine = (provider, modelId, name) => provider === DEEPSEEK_PROVIDER || /deepseek/i.test(modelId) || /deepseek/i.test(name ?? "");
		/** Snapshot shown when the session's directory face is unavailable. */
		const UNAVAILABLE_STATE = {
			status: "loading",
			groups: [],
			current: null,
			error: null
		};
		/**
		* The absent-own-settings-scope snapshot: a module-level CONSTANT —
		* `useSyncExternalStore` demands a stable getSnapshot value, an inline
		* literal re-renders forever (the #185 pattern proven on the capability
		* card's transport face).
		*/
		const TL_ABSENT_SNAPSHOT = Object.freeze({
			status: "unavailable",
			value: void 0,
			revision: void 0,
			writable: false,
			base: void 0,
			user: void 0,
			mode: "memory"
		});
		const rootStyle = {
			position: "relative",
			display: "inline-flex",
			flexWrap: "wrap",
			alignItems: "center",
			justifyContent: "flex-end",
			minWidth: 0,
			flex: "0 1 auto",
			maxWidth: "100%"
		};
		const triggerStyle = {
			display: "inline-flex",
			alignItems: "center",
			gap: "6px",
			height: "26px",
			padding: "0 10px",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-primary)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "8px",
			fontSize: "12px",
			lineHeight: "18px",
			cursor: "pointer",
			whiteSpace: "nowrap",
			maxWidth: "220px",
			flex: "1 1 160px",
			minWidth: 0
		};
		const triggerNameStyle = {
			minWidth: 0,
			overflow: "hidden",
			textOverflow: "ellipsis"
		};
		const triggerEffortStyle = {
			flex: "0 0 auto",
			maxWidth: "72px",
			overflow: "hidden",
			textOverflow: "ellipsis",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const chevronStyle = {
			flex: "0 0 auto",
			fontSize: "9px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const popStyle = {
			position: "absolute",
			bottom: "calc(100% + 8px)",
			left: "0",
			zIndex: 1300,
			width: "min(320px, calc(100vw - 24px))",
			padding: "8px",
			background: "var(--dsw-alias-bg-layer-3)",
			color: "var(--dsw-alias-label-primary)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "10px",
			boxShadow: "0 8px 28px rgba(0,0,0,0.18)",
			display: "flex",
			flexDirection: "column",
			gap: "4px"
		};
		const backdropStyle = {
			position: "fixed",
			inset: 0,
			zIndex: 1299
		};
		const modelsStyle = {
			maxHeight: "320px",
			overflowY: "auto",
			display: "flex",
			flexDirection: "column",
			gap: "2px"
		};
		const providerToggleStyle = {
			display: "flex",
			alignItems: "center",
			gap: "6px",
			width: "100%",
			padding: "6px 8px",
			border: "none",
			borderRadius: "6px",
			background: "transparent",
			color: "var(--dsw-alias-label-secondary)",
			font: "inherit",
			fontSize: "12px",
			cursor: "pointer",
			textAlign: "left"
		};
		const providerNameStyle$1 = {
			flex: "1 1 auto",
			fontWeight: 600
		};
		const providerMetaStyle = {
			flex: "0 0 auto",
			color: "var(--dsw-alias-label-tertiary)",
			fontSize: "11px"
		};
		/** The model-line row CONTAINER: highlight surface + flex parent of pick/select/chip.
		* Wraps so the inline window editor (a flex item too) takes its own full line. */
		const modelRowStyle$1 = {
			display: "flex",
			flexWrap: "wrap",
			alignItems: "center",
			gap: "6px",
			width: "100%",
			borderRadius: "6px"
		};
		const modelRowActiveStyle = {
			...modelRowStyle$1,
			background: "var(--dsw-alias-state-business-primary-weak, var(--dsw-alias-interactive-bg-hover, transparent))"
		};
		/** The pick button inside the row: name/description/✓, keeps the row's old padding. */
		const modelPickStyle = {
			flex: "1 1 auto",
			minWidth: 0,
			display: "flex",
			alignItems: "center",
			gap: "6px",
			padding: "6px 4px 6px 18px",
			border: "none",
			background: "transparent",
			color: "var(--dsw-alias-label-primary)",
			font: "inherit",
			fontSize: "12px",
			cursor: "pointer",
			textAlign: "left"
		};
		const modelCopyStyle = {
			flex: "1 1 auto",
			minWidth: 0,
			display: "flex",
			flexDirection: "column",
			gap: "1px"
		};
		const modelNameStyle = {
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		};
		const checkStyle = {
			flex: "0 0 auto",
			color: "var(--dsw-alias-state-business-primary)"
		};
		const chipStyle = {
			flex: "0 0 auto",
			height: "18px",
			padding: "0 6px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "5px",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-secondary)",
			fontSize: "11px",
			lineHeight: "16px",
			fontFamily: "var(--ds-font-family-code, monospace)",
			fontVariantNumeric: "tabular-nums",
			cursor: "pointer",
			whiteSpace: "nowrap",
			marginRight: "8px"
		};
		const chipDisabledStyle = {
			...chipStyle,
			cursor: "default",
			opacity: .55
		};
		/** The per-line effort chip (ex-select): shows the line's effective level name. */
		const effortChipStyle = {
			flex: "0 0 auto",
			height: "18px",
			maxWidth: "96px",
			padding: "0 6px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "5px",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-secondary)",
			fontSize: "11px",
			lineHeight: "16px",
			cursor: "pointer",
			whiteSpace: "nowrap",
			overflow: "hidden",
			textOverflow: "ellipsis",
			userSelect: "none"
		};
		const editorRowStyle = {
			flex: "1 1 100%",
			display: "flex",
			alignItems: "center",
			gap: "6px",
			margin: "2px 8px 6px 18px",
			padding: "6px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "6px",
			background: "var(--dsw-alias-bg-layer-1)",
			fontSize: "12px",
			position: "relative",
			zIndex: 2
		};
		const labelStyle$1 = {
			flex: "0 0 auto",
			color: "var(--dsw-alias-label-tertiary)",
			whiteSpace: "nowrap"
		};
		const sliderStyle = {
			flex: "1 1 auto",
			minWidth: "48px",
			maxWidth: "170px",
			height: "14px",
			margin: "0",
			padding: "0",
			accentColor: "var(--dsw-alias-state-business-primary)",
			cursor: "pointer"
		};
		const valueStyle = {
			flex: "0 0 auto",
			minWidth: "24px",
			textAlign: "right",
			color: "var(--dsw-alias-label-primary)",
			fontFamily: "var(--ds-font-family-code, monospace)",
			fontVariantNumeric: "tabular-nums"
		};
		const actionButtonStyle = {
			flex: "0 0 auto",
			height: "18px",
			padding: "0 6px",
			border: "1px solid transparent",
			borderRadius: "4px",
			background: "transparent",
			color: "var(--dsw-alias-label-secondary)",
			font: "inherit",
			cursor: "pointer"
		};
		const inputStyle$1 = {
			flex: "1 1 auto",
			minWidth: "0",
			boxSizing: "border-box",
			padding: "2px 6px",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "5px",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-primary)",
			font: "inherit"
		};
		const errorStyle$1 = {
			flex: "0 0 auto",
			color: "var(--dsw-alias-state-error-primary)",
			fontSize: "11px"
		};
		const statusStyle = {
			padding: "10px 8px",
			fontSize: "12px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const errorBannerStyle = {
			padding: "6px 8px",
			borderRadius: "6px",
			background: "var(--dsw-alias-interactive-bg-hover-danger)",
			color: "var(--dsw-alias-state-error-primary)",
			fontSize: "11px"
		};
		const toastStyle = {
			padding: "6px 8px",
			borderRadius: "6px",
			background: "var(--dsw-alias-interactive-bg-hover-danger)",
			color: "var(--dsw-alias-state-error-primary)",
			fontSize: "11px",
			lineHeight: "16px"
		};
		/** The user-layer `providers` value of the llm-pi-ai namespace, when present. */
		function providersOf$3(snapshot) {
			if (typeof snapshot !== "object" || snapshot === null) return {};
			const user = snapshot.user ?? snapshot.value;
			if (typeof user !== "object" || user === null || Array.isArray(user)) return {};
			const providers = user["providers"];
			return typeof providers === "object" && providers !== null && !Array.isArray(providers) ? providers : {};
		}
		/** The user-layer `models`/`defaultContextWindow` of the llm-deepseek namespace. */
		function deepseekSectionOf(snapshot) {
			if (typeof snapshot !== "object" || snapshot === null) return {};
			const user = snapshot.user;
			if (typeof user !== "object" || user === null || Array.isArray(user)) return {};
			const section = user;
			const models = Array.isArray(section.models) ? section.models.filter((model) => typeof model === "object" && model !== null && !Array.isArray(model)) : void 0;
			const defaultContextWindow = typeof section.defaultContextWindow === "number" ? section.defaultContextWindow : void 0;
			return {
				...models === void 0 ? {} : { models },
				...defaultContextWindow === void 0 ? {} : { defaultContextWindow }
			};
		}
		/** One model entry's declared contextWindow, when present. */
		function contextWindowOf(model) {
			const value = model["contextWindow"];
			return typeof value === "number" && Number.isFinite(value) && value > 0 ? value : void 0;
		}
		/** A provider's model entry in the llm-pi-ai user layer, when present. */
		function piModelEntry(providers, provider, model) {
			const profile = providers[provider];
			return profile !== void 0 && Array.isArray(profile.models) ? profile.models.find((candidate) => typeof candidate === "object" && candidate !== null && candidate["id"] === model) : void 0;
		}
		/** The slider stop nearest to a committed token count. */
		function stopIndexOf(value) {
			if (value === void 0) return Math.max(0, UNSET_STOP_INDEX);
			let best = 0;
			let bestDistance = Number.POSITIVE_INFINITY;
			CONTEXT_WINDOW_PRESETS.forEach((preset, index) => {
				const distance = Math.abs(preset.value - value);
				if (distance < bestDistance) {
					bestDistance = distance;
					best = index;
				}
			});
			return best;
		}
		/**
		* The model-seat panel: replaces the shipped model selector on this seat and
		* renders one picker whose every model line carries a context-window chip
		* (the "max context window" editor moved into each line).
		* @param props - injected directory + config forms, session seat, copy.
		*/
		function ModelPanel({ directory, piAiScope, deepseekScope, tlScope, sessionId, lastEffectiveEffort, t, team, subagentScope, locked, useProjection, useSession, useSessions }) {
			const state = (0, react.useSyncExternalStore)((listener) => directory?.store.subscribe(listener) ?? (() => {}), () => directory?.store.getSnapshot() ?? UNAVAILABLE_STATE);
			const piSnapshot = (0, react.useSyncExternalStore)((listener) => piAiScope.subscribe(listener), () => piAiScope.getSnapshot());
			const dsSnapshot = (0, react.useSyncExternalStore)((listener) => deepseekScope.subscribe(listener), () => deepseekScope.getSnapshot());
			const tlSnapshot = (0, react.useSyncExternalStore)((listener) => tlScope?.subscribe(listener) ?? (() => {}), () => tlScope === void 0 ? TL_ABSENT_SNAPSHOT : tlScope.getSnapshot());
			/** The configured default level: the chip's user-intent fallback (issue #5). */
			const configLevel = (tlSnapshot.status === "ready" ? tlSnapshot.value?.level : void 0) ?? "auto";
			/**
			* Issue #16: the plugin's own context ring is opt-out — the host already
			* renders its shipped ContextMeter in the composer dock. Default true keeps
			* the previous behaviour; false removes the ring from this row entirely.
			*/
			const showContextRing = (tlSnapshot.status === "ready" ? tlSnapshot.value?.contextRing : void 0) ?? true;
			/**
			* The effort explicitly picked in THIS mount — the authoritative intent
			* until the session changes (issue #5). The directory's merged `current`
			* cannot tell a persisted `auto` pending from a scheduler-resolved wire
			* level apart; a local pick can, so it wins whenever it exists.
			*/
			const selectedEffortRef = (0, react.useRef)(void 0);
			const [open, setOpen] = (0, react.useState)(false);
			const [expanded, setExpanded] = (0, react.useState)(() => /* @__PURE__ */ new Set());
			const [editing, setEditing] = (0, react.useState)(null);
			const [draft, setDraft] = (0, react.useState)(null);
			const [custom, setCustom] = (0, react.useState)(false);
			const [raw, setRaw] = (0, react.useState)("");
			const [error, setError] = (0, react.useState)(null);
			const [busy, setBusy] = (0, react.useState)(false);
			const [toast, setToast] = (0, react.useState)(null);
			const toastSeq = (0, react.useRef)(0);
			const [query, setQuery] = (0, react.useState)("");
			const rootRef = (0, react.useRef)(null);
			(0, react.useEffect)(() => {
				if (!open) return;
				directory?.load().catch(() => {});
			}, [directory, open]);
			(0, react.useEffect)(() => {
				selectedEffortRef.current = void 0;
			}, [sessionId]);
			const close = (0, react.useCallback)(() => {
				setOpen(false);
				setEditing(null);
				setError(null);
				setQuery("");
				setToast(null);
			}, []);
			/** Report one limits-row write failure through the panel toast. */
			const reportFailure = (0, react.useCallback)((text) => {
				toastSeq.current += 1;
				setToast({
					seq: toastSeq.current,
					text
				});
			}, []);
			(0, react.useEffect)(() => {
				if (toast === null) return;
				const timer = setTimeout(() => {
					setToast((current) => current?.seq === toast.seq ? null : current);
				}, 4e3);
				return () => {
					clearTimeout(timer);
				};
			}, [toast]);
			(0, react.useEffect)(() => {
				if (!open) return;
				const onOutside = (event) => {
					const target = event.target;
					if (target instanceof Node && rootRef.current?.contains(target)) return;
					close();
				};
				document.addEventListener("mousedown", onOutside);
				return () => document.removeEventListener("mousedown", onOutside);
			}, [close, open]);
			const writable = piSnapshot.status === "ready" && piSnapshot.writable && dsSnapshot.status === "ready" && dsSnapshot.writable;
			const current = (0, react.useMemo)(() => {
				if (state.current === null) return void 0;
				for (const group of state.groups) {
					if (group.id !== state.current.provider) continue;
					const model = group.models.find((candidate) => candidate.id === state.current?.model);
					if (model !== void 0) return {
						model,
						name: model.name,
						provider: group.id
					};
				}
			}, [state]);
			const providers = (0, react.useMemo)(() => providersOf$3(piSnapshot), [piSnapshot]);
			const dsSection = (0, react.useMemo)(() => deepseekSectionOf(dsSnapshot), [dsSnapshot]);
			const needle = query.trim().toLowerCase();
			const showSearch = (0, react.useMemo)(() => state.groups.reduce((count, group) => count + group.models.length, 0), [state.groups]) > 4;
			const visibleGroups = (0, react.useMemo)(() => needle === "" ? state.groups : state.groups.map((group) => ({
				...group,
				models: group.models.filter((model) => model.name.toLowerCase().includes(needle) || model.id.toLowerCase().includes(needle))
			})).filter((group) => group.models.length > 0), [state.groups, needle]);
			/** The effective window of one model line, resolved against its family.
			* Declared BEFORE activeWindow: the ring's window-fallback memo calls this
			* in its factory, and a const arrow below the first caller would be a
			* temporal-dead-zone ReferenceError on every mount with a selected model
			* (the seat then abdicates and the shipped selector takes over). */
			const windowOf = (provider, model) => {
				if (provider === DEEPSEEK_PROVIDER) {
					const models = dsSection.models ?? [];
					const index = models.findIndex((entry) => entry["id"] === model);
					return index >= 0 ? contextWindowOf(models[index]) : dsSection.defaultContextWindow;
				}
				const entry = piModelEntry(providers, provider, model);
				return entry === void 0 ? void 0 : contextWindowOf(entry);
			};
			/** The active model's declared capacity — the ring's window fallback. */
			const activeWindow = (0, react.useMemo)(() => {
				if (current === void 0) return void 0;
				return windowOf(current.provider, current.model.id ?? current.model.name ?? "");
			}, [
				current,
				providers,
				dsSection
			]);
			/** Whether one model line has a config write target. */
			const writableLine = (provider, model) => {
				if (!writable) return false;
				if (provider === DEEPSEEK_PROVIDER) return true;
				return piModelEntry(providers, provider, model) !== void 0;
			};
			/** Commit (or delete) one model line's context window. */
			const commitWindow = (provider, model, value) => {
				setBusy(true);
				const done = () => {
					setBusy(false);
					setDraft(null);
				};
				if (provider === DEEPSEEK_PROVIDER) {
					const models = (deepseekSectionOf(dsSnapshot).models ?? []).map((entry) => ({ ...entry }));
					const index = models.findIndex((entry) => entry["id"] === model);
					(index >= 0 ? deepseekScope.set("models", models.map((entry, at) => {
						if (at !== index) return entry;
						if (value === void 0) {
							const rest = { ...entry };
							delete rest["contextWindow"];
							return rest;
						}
						return {
							...entry,
							contextWindow: value
						};
					})) : deepseekScope.set("defaultContextWindow", value === void 0 ? DEEPSEEK_DEFAULT_WINDOW : value)).then(done, done);
					return;
				}
				const next = structuredClone(providers);
				const entry = piModelEntry(next, provider, model);
				if (entry === void 0) {
					setBusy(false);
					setDraft(null);
					return;
				}
				if (value === void 0) delete entry["contextWindow"];
				else entry["contextWindow"] = value;
				piAiScope.set("providers", next).then(done, done);
			};
			/** Validate and commit the custom input; empty clears. */
			const applyCustom = () => {
				if (editing === null) return;
				const trimmed = raw.trim();
				if (trimmed === "") {
					setError(null);
					commitWindow(editing.provider, editing.model, void 0);
					return;
				}
				const validation = validateContextWindow(trimmed);
				if (!validation.ok) {
					setError(t(validation.reason === "integer" ? "input.context.integer" : "input.context.range"));
					return;
				}
				setError(null);
				commitWindow(editing.provider, editing.model, validation.value);
			};
			const openEditor = (provider, model) => {
				setEditing({
					provider,
					model,
					kind: "context"
				});
				setDraft(null);
				setCustom(false);
				setRaw("");
				setError(null);
			};
			/** Toggle one line's inline effort slider (the ex-select). */
			const toggleEffortEditor = (provider, model) => {
				setEditing((previous) => previous !== null && previous.provider === provider && previous.model === model && previous.kind === "effort" ? null : {
					provider,
					model,
					kind: "effort"
				});
			};
			const toggleProvider = (provider) => {
				setExpanded((previous) => {
					const next = new Set(previous);
					if (next.has(provider)) next.delete(provider);
					else next.add(provider);
					return next;
				});
			};
			const chooseModel = (provider, model) => {
				if (busy || directory === void 0) return;
				setBusy(true);
				directory.select({
					provider,
					model
				}).then(() => {
					setBusy(false);
					close();
				}).catch(() => {
					setBusy(false);
				});
			};
			/** Commit one model line's reasoning effort; empty string = provider default (omit the field). */
			const chooseEffort = (provider, model, effort) => {
				if (busy || directory === void 0) return;
				setBusy(true);
				selectedEffortRef.current = effort === "" ? void 0 : effort;
				directory.select({
					provider,
					model,
					...effort === "" ? {} : { reasoningEffort: effort }
				}).then(() => {
					setBusy(false);
				}).catch(() => {
					setBusy(false);
				});
			};
			const triggerLabel = current?.name ?? state.current?.model ?? t("model.panel.choose");
			const currentReasoning = current?.model.reasoning;
			const resolvedEffort = state.current?.reasoningEffort;
			/**
			* Issue #11: what the last request ACTUALLY carried.
			*
			* `resolvedEffort` above is the host's `modelSelection.next` — the user's
			* intent — so with `auto` picked it stays `'auto'` and the `→ level` hint
			* could never appear. The projection's `lastEffective` is the committed
			* header's resolved level. Fall back to `resolvedEffort` for hosts without the
			* projection so a non-auto pick keeps its previous hint behaviour.
			*/
			const actualEffort = lastEffectiveEffort ?? resolvedEffort;
			const autoAdvertised = currentReasoning?.efforts.some((effort) => effort.id === "auto") === true;
			const intentEffort = selectedEffortRef.current ?? (resolvedEffort === "auto" || autoAdvertised && configLevel === "auto" ? "auto" : resolvedEffort ?? currentReasoning?.defaultEffort);
			const effortName = (id) => currentReasoning?.efforts.find((level) => level.id === id)?.name ?? id;
			const effortLabel = currentReasoning === void 0 ? void 0 : intentEffort === void 0 ? t("input.effort.default") : effortName(intentEffort);
			const resolvedHint = currentReasoning !== void 0 && intentEffort === "auto" && actualEffort !== void 0 && actualEffort !== "auto" ? `→ ${effortName(actualEffort)}` : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				style: rootStyle,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						style: triggerStyle,
						"aria-expanded": open,
						"aria-haspopup": "dialog",
						"aria-label": t("model.panel.choose"),
						title: state.current === null ? triggerLabel : `${state.current.provider}/${triggerLabel}`,
						onClick: () => {
							if (open) close();
							else {
								setOpen(true);
								setError(null);
							}
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: triggerNameStyle,
								children: triggerLabel
							}),
							effortLabel !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: triggerEffortStyle,
								children: effortLabel
							}),
							resolvedHint !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: triggerEffortStyle,
								children: resolvedHint
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: chevronStyle,
								children: open ? "▲" : "▼"
							})
						]
					}),
					showContextRing && /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ContextRing, {
						contextWindowFallback: activeWindow,
						t
					}),
					open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: backdropStyle,
						onClick: close
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: popStyle,
						role: "dialog",
						"aria-label": t("model.panel.choose"),
						children: [
							showSearch && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "text",
								value: query,
								placeholder: t("panel.search.placeholder"),
								"aria-label": t("panel.search.placeholder"),
								style: {
									...inputStyle$1,
									width: "100%",
									boxSizing: "border-box",
									margin: "2px 0 6px"
								},
								onChange: (event) => setQuery(event.currentTarget.value)
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: modelsStyle,
								children: [
									directory === void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										style: statusStyle,
										children: t("model.panel.unavailable")
									}),
									directory !== void 0 && state.status === "loading" && state.groups.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										style: statusStyle,
										children: t("model.panel.loading")
									}),
									directory !== void 0 && visibleGroups.map((group) => {
										const isExpanded = needle !== "" || expanded.has(group.id);
										const name = group.name ?? group.label ?? group.id;
										const activeModel = state.current?.provider === group.id ? state.current.model : void 0;
										return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
											type: "button",
											style: providerToggleStyle,
											"aria-expanded": isExpanded,
											onClick: () => toggleProvider(group.id),
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													style: providerNameStyle$1,
													children: name
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													style: providerMetaStyle,
													children: group.models.length
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													style: chevronStyle,
													children: isExpanded ? "▼" : "▶"
												})
											]
										}), isExpanded && group.models.map((model) => {
											const active = activeModel === model.id;
											const lineWritable = writableLine(group.id, model.id);
											const lineWindow = windowOf(group.id, model.id);
											const isContextEditing = editing !== null && editing.provider === group.id && editing.model === model.id && editing.kind === "context";
											const isEffortEditing = editing !== null && editing.provider === group.id && editing.model === model.id && editing.kind === "effort";
											const lineEffort = active ? state.current?.reasoningEffort ?? model.reasoning?.defaultEffort : model.reasoning?.defaultEffort;
											const lineStops = model.reasoning === void 0 ? [] : orderEffortsForSlider(model.reasoning.efforts);
											const lineEffortName = lineEffort === void 0 ? t("input.effort.default") : lineStops.find((stop) => stop.id === lineEffort)?.name ?? lineEffort;
											return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												style: active ? modelRowActiveStyle : modelRowStyle$1,
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
														type: "button",
														role: "option",
														"aria-selected": active,
														style: modelPickStyle,
														disabled: busy,
														onClick: () => chooseModel(group.id, model.id),
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															style: modelCopyStyle,
															children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																style: modelNameStyle,
																children: model.name
															})
														}), active && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
															style: checkStyle,
															"aria-hidden": "true",
															children: "✓"
														})]
													}),
													(model.reasoning?.efforts.length ?? 0) > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														role: "button",
														tabIndex: 0,
														"aria-label": t("input.effort.title"),
														title: t("input.effort.title"),
														"aria-expanded": isEffortEditing,
														style: effortChipStyle,
														onClick: (event) => {
															event.stopPropagation();
															if (!busy) toggleEffortEditor(group.id, model.id);
														},
														onKeyDown: (event) => {
															if (event.key !== "Enter" && event.key !== " ") return;
															event.preventDefault();
															event.stopPropagation();
															if (!busy) toggleEffortEditor(group.id, model.id);
														},
														children: lineEffortName
													}),
													isEffortEditing && model.reasoning !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														style: editorRowStyle,
														onClick: (event) => event.stopPropagation(),
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																style: labelStyle$1,
																children: t("input.effort.title")
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)(EffortSlider, {
																stops: lineStops,
																value: lineEffort,
																mascot: isDeepSeekLine(group.id, model.id, model.name),
																disabled: busy,
																onCommit: (id) => chooseEffort(group.id, model.id, id),
																t
															}),
															model.reasoning.defaultEffort !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																"aria-label": t("input.effort.reset"),
																title: t("input.effort.reset"),
																style: actionButtonStyle,
																onClick: (event) => {
																	event.stopPropagation();
																	const target = model.reasoning?.defaultEffort;
																	if (target !== void 0) chooseEffort(group.id, model.id, target);
																},
																children: "↺"
															})
														]
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														role: "button",
														tabIndex: 0,
														"aria-label": t("input.context.title"),
														title: lineWritable ? t("input.context.globalHint") : t("model.panel.noTarget"),
														style: lineWritable && !busy ? chipStyle : chipDisabledStyle,
														onClick: (event) => {
															event.stopPropagation();
															if (!lineWritable || busy) return;
															if (isContextEditing) {
																setEditing(null);
																return;
															}
															openEditor(group.id, model.id);
														},
														onKeyDown: (event) => {
															if (event.key !== "Enter" && event.key !== " ") return;
															event.preventDefault();
															event.stopPropagation();
															if (!lineWritable || busy) return;
															openEditor(group.id, model.id);
														},
														children: lineWindow === void 0 ? t("input.context.unset") : formatContextWindow(lineWindow)
													}),
													isContextEditing && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														style: editorRowStyle,
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																style: labelStyle$1,
																title: t("input.context.globalHint"),
																children: t("model.panel.window")
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																type: "range",
																min: 0,
																max: CONTEXT_WINDOW_PRESETS.length - 1,
																step: 1,
																value: draft ?? stopIndexOf(lineWindow),
																disabled: busy,
																"aria-label": t("input.context.title"),
																style: sliderStyle,
																onChange: (event) => {
																	setDraft(Number(event.currentTarget.value));
																},
																onPointerUp: () => {
																	if (draft === null) return;
																	commitWindow(group.id, model.id, CONTEXT_WINDOW_PRESETS[draft]?.value);
																},
																onKeyUp: () => {
																	if (draft === null) return;
																	commitWindow(group.id, model.id, CONTEXT_WINDOW_PRESETS[draft]?.value);
																}
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																style: valueStyle,
																children: draft === null ? lineWindow === void 0 ? t("input.context.unset") : formatContextWindow(lineWindow) : formatContextWindow(CONTEXT_WINDOW_PRESETS[draft]?.value ?? 0)
															}),
															custom ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																type: "text",
																inputMode: "numeric",
																value: raw,
																disabled: busy,
																placeholder: t("input.context.customPlaceholder"),
																"aria-label": t("input.context.customPlaceholder"),
																style: inputStyle$1,
																onChange: (event) => {
																	setRaw(event.currentTarget.value);
																},
																onKeyDown: (event) => {
																	if (event.key === "Enter") applyCustom();
																}
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																style: actionButtonStyle,
																onClick: applyCustom,
																children: t("input.context.apply")
															})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy,
																"aria-label": t("input.context.custom"),
																title: t("input.context.custom"),
																style: actionButtonStyle,
																onClick: () => {
																	setCustom(true);
																	setError(null);
																},
																children: "⋯"
															}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: busy || lineWindow === void 0,
																style: {
																	...actionButtonStyle,
																	opacity: lineWindow === void 0 ? .55 : 1
																},
																onClick: () => {
																	setDraft(null);
																	setError(null);
																	commitWindow(group.id, model.id, void 0);
																},
																children: t("input.context.clear")
															})] }),
															error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																style: errorStyle$1,
																children: error
															})
														]
													})
												]
											}, group.id + ":" + model.id);
										})] }, group.id);
									}),
									directory !== void 0 && state.status !== "loading" && state.groups.length === 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										style: statusStyle,
										children: t("model.panel.empty")
									}),
									directory !== void 0 && needle !== "" && visibleGroups.length === 0 && state.groups.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										style: statusStyle,
										children: t("model.panel.empty")
									})
								]
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(TeamModeRow, {
								sessionId,
								locked,
								team,
								useProjection,
								useSession,
								useSessions,
								t
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SubagentLimitsRow, {
								scope: subagentScope,
								locked,
								t,
								reportFailure
							}),
							toast !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								role: "status",
								"data-model-toast": toast.seq,
								style: toastStyle,
								children: toast.text
							}, toast.seq),
							directory !== void 0 && state.error !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: errorBannerStyle,
								role: "status",
								children: state.error
							})
						]
					})] }) : null
				]
			});
		}
		//#endregion
		//#region src/client/projection-value.ts
		/**
		* One helper shared by every client read of a HOST projection face.
		*
		* The host's `ProjectionValueStore` face is built as
		* `{ getSnapshot: () => rows.get(key)?.value, subscribe }` — i.e. `getSnapshot()`
		* returns the projection STATE ITSELF, bare:
		*
		* ```ts
		* binding.session.projections.faceOf('tlAutoSchedule').getSnapshot()
		* // => { samples, userEffort, lastEffective, trace }
		* ```
		*
		* (`packages/api/session-controller/src/client/sessions/projection-store.ts`,
		* `channel()`; every in-tree consumer casts the snapshot straight to its
		* projection type — `faceOf('permissions').getSnapshot() as PermissionSelection`,
		* `faceOf('goal').getSnapshot() as GoalProjection | null | undefined`, ….)
		*
		* The `{ status, value }` wrapper belongs to a DIFFERENT API — the settings
		* handles (`configForms` / `settingsScope`), which is why `card.tsx` /
		* `model-panel.tsx` unwrap `.value` there. Reading a projection face with that
		* assumption yields `undefined` on every real host: the effort tab then renders
		* its empty state ("本会话还没有已提交的请求档位。") while the projection holds a
		* perfectly good trace, and the chip loses `lastEffective` (the issue #11
		* symptom coming back). Verified live on 4.6.0 against a session whose
		* `tlAutoSchedule` row had `[{high,manual,1},{low,manual,1}]`.
		*
		* Both shapes are still accepted, because a patched/older host wrapper or a
		* test double must not turn a cosmetic read into a dead one. The bare state is
		* recognized POSITIVELY — our projection always carries at least one of the
		* four known keys — so a wrapper is never mistaken for state and vice versa.
		*/
		/** The projection-state keys `tlAutoSchedule` always carries (any one identifies the bare value). */
		const STATE_KEYS = [
			"trace",
			"lastEffective",
			"userEffort",
			"samples"
		];
		/**
		* Unwrap one projection face's `getSnapshot()` result into the state record.
		*
		* @param snapshot - the face snapshot, as the host returns it.
		* @returns the projection state, or undefined for an absent/unrecognizable value.
		*/
		function projectionValueOf(snapshot) {
			if (typeof snapshot !== "object" || snapshot === null) return void 0;
			const record = snapshot;
			for (const key of STATE_KEYS) if (key in record) return record;
			const inner = record["value"];
			return typeof inner === "object" && inner !== null ? inner : void 0;
		}
		//#endregion
		//#region src/client/effort-trace.tsx
		/**
		* Effort-trace tab — the `conversation.view` face of dsh-thinking-levels,
		* following the conversation-view pattern dsh-perm-gate's history tab
		* demonstrates (runtime slot declared by the conversation UI package; the
		* typed SlotMap merge lives in `types/contracts.d.ts`).
		*
		* A run-length timeline of the effort levels this session's requests ACTUALLY
		* went out with — the `tlAutoSchedule` projection's `trace` (stateVersion 4),
		* the same durable fold the composer chip's `lastEffective` reads. Consecutive
		* requests with the same level AND intent collapse into one run, so even a
		* 95-step session reads as a handful of rows:
		*
		*   ↑ auto max ×1        T4·S7   14:03:22
		*   = auto high ×12      T3·S2   13:58:10
		*   ↓ auto low ×3        T1·S1   13:44:31
		*
		* The ↑/↓/= glyph is the transition against the escalation rank of the
		* previous (older) run; the run text shows the intent (`auto`/`manual`,
		* neutral when the session never picked and the configured default applied)
		* plus the repetition count and the turn·step the run STARTED in.
		*
		* ## Which "node" a run belongs to
		*
		* A run's position stamp is the `turn/start` / `step/start` pair preceding its
		* first `request/header`. The plugin's decision itself happens EARLIER — at
		* `agent/pre-step`, before the host appends `step/start` (agent-loop
		* `agent.ts`: `preStep()` then `session.append('step/start')`) — so the stamp
		* names the step the level was chosen FOR, which is exactly the node the user
		* sees in the timeline.
		*
		* Data source: the session's projection face — NO HTTP feed. The projection is
		* a pure fold over the session log, so a cold read rebuilds historical
		* sessions for free. Everything is best-effort: a missing projection face, an
		* empty trace or a throwing face read renders the empty state — a thrown
		* render would abdicate the whole tab, which is never acceptable for a
		* cosmetic view.
		*
		* Presentation mirrors perm-gate's approval history on purpose (title +
		* subtitle header, a summary strip, then one card per run with a circled glyph
		* on a connected rail, a colored intent tag, meta chips and a right-aligned
		* clock): the two tabs sit next to each other in the same tab row and must not
		* look like two different products.
		*/
		/** Transition glyph per direction (mirrors perm-gate's glyph table pattern). */
		const GLYPH = {
			up: "↑",
			down: "↓",
			flat: "=",
			start: "•"
		};
		/**
		* Rail/glyph color per DIRECTION — a rise is green, a drop is red, flat/start
		* are muted/blue.
		*
		* These are LITERAL colors, not theme tokens, on purpose. A direction is a
		* fixed semantic (up = more thinking, down = less), so it must read the same on
		* every theme; the token defaults were also what made it look washed out — the
		* active theme's `--dsw-alias-state-success-primary` / `-warn-*` resolve to
		* muted tints meant for large surfaces, not for an 18px ring and a one-glyph
		* rail. `down` is red rather than amber for the same reason: amber next to a
		* green up-arrow reads as "caution", while a downgrade is simply the opposite
		* direction and should be the opposite color.
		*/
		const TONE = {
			up: {
				color: "#18a058",
				bg: "rgba(24,160,88,0.12)"
			},
			down: {
				color: "#d03050",
				bg: "rgba(208,48,80,0.12)"
			},
			flat: {
				color: "var(--dsw-alias-label-tertiary, rgba(127,127,127,0.9))",
				bg: "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.06))"
			},
			start: {
				color: "#2b6cb0",
				bg: "rgba(43,108,176,0.10)"
			}
		};
		/**
		* Tag tone per ATTRIBUTION — deliberately separate from the direction tone.
		*
		* `unknown` is amber, never grey: it is not a verdict about the level, it says
		* the log does not explain the change, and that deserves attention. Colouring
		* it like a decision would be the same lie as labelling it "manual".
		*/
		const INTENT_TONE = {
			auto: {
				color: "#18a058",
				bg: "rgba(24,160,88,0.12)"
			},
			manual: {
				color: "#2b6cb0",
				bg: "rgba(43,108,176,0.10)"
			},
			default: {
				color: "var(--dsw-alias-label-tertiary, rgba(127,127,127,0.9))",
				bg: "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.06))"
			},
			unknown: {
				color: "#d48806",
				bg: "rgba(212,136,6,0.14)"
			},
			scheduler: {
				color: "#0e9f6e",
				bg: "rgba(14,159,110,0.16)"
			}
		};
		/** Unknown ids rank after the standard table (same tail semantics as the slider). */
		const rankOf = (level) => EFFORT_SLIDER_RANK[level] ?? 100;
		/** `HH:MM:SS` in the viewer's zone; empty for an absent stamp. */
		function clockOf(ms) {
			if (typeof ms !== "number" || !Number.isFinite(ms)) return "";
			const d = new Date(ms);
			const pad = (n) => String(n).padStart(2, "0");
			return `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
		}
		/** `T{turn}·S{step}` for a stamped run, empty when the run carries no position. */
		function positionOf(run) {
			if (typeof run.turn !== "number") return "";
			return typeof run.step === "number" ? `T${run.turn}·S${run.step}` : `T${run.turn}`;
		}
		/**
		* Build the display rows: newest run first, each carrying the transition
		* against its chronological predecessor. Pure — the component is a straight
		* map over this.
		* @param trace - the folded run-length trace, oldest run first.
		* @returns rows newest first; empty for an absent or empty trace.
		*/
		function traceRows(trace) {
			if (trace === void 0 || trace.length === 0) return [];
			const rows = [];
			for (let i = trace.length - 1; i >= 0; i -= 1) {
				const run = trace[i];
				const prev = i > 0 ? trace[i - 1] : void 0;
				if (prev === void 0) {
					rows.push({
						run,
						dir: "start"
					});
					continue;
				}
				const from = rankOf(prev.level);
				const to = rankOf(run.level);
				rows.push({
					run,
					dir: to > from ? "up" : to < from ? "down" : "flat"
				});
			}
			return rows;
		}
		/**
		* Summarize a trace for the header strip. Pure.
		* @param trace - the folded trace, oldest run first.
		* @param modelSwitches - route switches folded by the projection (0 when absent).
		* @returns the summary; zeroed for an absent trace.
		*/
		function summarize(trace, modelSwitches = 0) {
			if (trace === void 0 || trace.length === 0) return {
				requests: 0,
				runs: 0,
				highest: void 0,
				autoRuns: 0,
				unknownRuns: 0,
				switches: modelSwitches
			};
			let requests = 0;
			let highest;
			let autoRuns = 0;
			let unknownRuns = 0;
			for (const run of trace) {
				requests += run.count;
				if (run.intent === "auto") autoRuns += 1;
				if (run.intent === "unknown") unknownRuns += 1;
				if (highest === void 0 || rankOf(run.level) > rankOf(highest)) highest = run.level;
			}
			return {
				requests,
				runs: trace.length,
				highest,
				autoRuns,
				unknownRuns,
				switches: modelSwitches
			};
		}
		/**
		* Read the whole slice off the projection face. `undefined` — never a throw —
		* when the face or its trace is absent; a trace with no route bookkeeping still
		* renders (the older cached row simply has no switch count).
		*
		* ## Reference stability is mandatory here
		*
		* `useSyncExternalStore` requires `getSnapshot()` to return the SAME reference
		* until the underlying value changes. The projection face hands out the bare
		* state object and only swaps it on a real publish, so the slice is memoized on
		* that state identity: building a fresh `{ trace, … }` per call would make every
		* render look like a change and spin React into an infinite re-render.
		* @param sessions - the sessions face.
		* @param sessionId - the owning session.
		* @returns the slice, or undefined when there is nothing to render.
		*/
		function traceSliceOf(sessions, sessionId) {
			try {
				if (typeof sessionId !== "string" || sessionId.length === 0) return void 0;
				const face = sessions?.binding(sessionId)?.session?.projections?.faceOf?.("tlAutoSchedule");
				const state = projectionValueOf(typeof face?.getSnapshot === "function" ? face.getSnapshot() : void 0);
				if (state === void 0) return void 0;
				const raw = state["trace"];
				if (!Array.isArray(raw)) return void 0;
				const cached = sliceCache.get(state);
				if (cached !== void 0) return cached;
				const provider = state["lastProvider"];
				const model = state["lastModel"];
				const switches = state["modelSwitches"];
				const slice = {
					trace: raw,
					lastProvider: typeof provider === "string" && provider.length > 0 ? provider : null,
					lastModel: typeof model === "string" && model.length > 0 ? model : null,
					modelSwitches: typeof switches === "number" && Number.isFinite(switches) ? switches : 0
				};
				sliceCache.set(state, slice);
				return slice;
			} catch {
				return;
			}
		}
		/**
		* Memo for {@link traceSliceOf}: one slice per projection state identity. The
		* face is shared by every reader of this key (the chip and the tab), so the
		* memo lives at module level; entries die with the state objects themselves, so
		* it cannot grow without bound.
		*/
		const sliceCache = /* @__PURE__ */ new WeakMap();
		/**
		* Subscribe to the trace over the projection face's store when it offers one;
		* a one-shot read otherwise (the conversation re-renders around every request
		* anyway, so the one-shot cadence still tracks). `useSyncExternalStore` needs
		* a cached snapshot — the projection registry gates republishes on
		* `Object.is`, so the face's `value.trace` reference is stable between
		* publishes and the read wrapper stays honest.
		*/
		function useTrace(sessions, sessionId) {
			const id = typeof sessionId === "string" && sessionId.length > 0 ? sessionId : void 0;
			const face = (0, react.useMemo)(() => {
				try {
					return id === void 0 ? void 0 : sessions?.binding(id)?.session?.projections?.faceOf?.("tlAutoSchedule");
				} catch {
					return;
				}
			}, [sessions, id]);
			const getSnapshot = (0, react.useMemo)(() => () => traceSliceOf(sessions, id), [sessions, id]);
			const subscribe = (0, react.useMemo)(() => (listener) => {
				try {
					return typeof face?.subscribe === "function" ? face.subscribe(listener) : () => {};
				} catch {
					return () => {};
				}
			}, [face]);
			return (0, react.useSyncExternalStore)(subscribe, getSnapshot, getSnapshot);
		}
		const pageStyle = {
			boxSizing: "border-box",
			maxWidth: "720px",
			margin: "0 auto",
			padding: "8px 4px",
			display: "flex",
			flexDirection: "column",
			gap: "8px",
			font: "inherit",
			overflowY: "auto"
		};
		const titleStyle$2 = {
			fontSize: "14px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)"
		};
		const subtitleStyle = {
			marginTop: "2px",
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary))"
		};
		/** The summary strip: the same rounded bar perm-gate's snapshot inventory uses. */
		const barStyle = {
			display: "flex",
			alignItems: "center",
			gap: "10px",
			flexWrap: "wrap",
			padding: "6px 10px",
			borderRadius: "8px",
			background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.05))",
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const barStatStyle = {
			display: "inline-flex",
			alignItems: "baseline",
			gap: "4px"
		};
		const barValueStyle = {
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)",
			fontVariantNumeric: "tabular-nums"
		};
		const barSepStyle = {
			width: "1px",
			height: "10px",
			background: "var(--dsw-alias-border-l2, rgba(127,127,127,0.3))"
		};
		const rowStyle$3 = {
			display: "flex",
			gap: "10px",
			padding: "6px 10px",
			borderRadius: "8px",
			background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.05))"
		};
		const railStyle = {
			display: "flex",
			flexDirection: "column",
			alignItems: "center",
			flex: "0 0 auto",
			width: "20px"
		};
		const markStyle = {
			width: "18px",
			height: "18px",
			marginTop: "3px",
			display: "flex",
			alignItems: "center",
			justifyContent: "center",
			fontSize: "12px",
			lineHeight: "18px",
			fontWeight: 700,
			borderRadius: "999px",
			borderStyle: "solid",
			borderWidth: "1.5px",
			fontFamily: "var(--ds-font-family-code, monospace)"
		};
		const railLineStyle = {
			flex: "1 1 auto",
			width: "1px",
			minHeight: "10px",
			background: "var(--dsw-alias-border-l2, rgba(127,127,127,0.3))"
		};
		const bodyStyle = {
			flex: "1 1 auto",
			minWidth: 0,
			paddingBottom: "10px"
		};
		const headStyle = {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			flexWrap: "wrap"
		};
		const levelStyle = {
			font: "600 12px/18px var(--ds-font-family-code, monospace)",
			color: "var(--dsw-alias-label-primary)"
		};
		const tagStyle = {
			fontSize: "11px",
			lineHeight: "18px",
			padding: "0 8px",
			borderRadius: "9px",
			fontWeight: 600
		};
		const metaStyle = {
			fontSize: "11px",
			lineHeight: "18px",
			padding: "0 6px",
			borderRadius: "9px",
			color: "var(--dsw-alias-label-tertiary)",
			border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.3))",
			fontVariantNumeric: "tabular-nums"
		};
		const clockStyle = {
			marginLeft: "auto",
			flex: "0 0 auto",
			fontSize: "11px",
			color: "var(--dsw-alias-label-tertiary)",
			fontVariantNumeric: "tabular-nums"
		};
		const noteStyle = {
			marginTop: "2px",
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-secondary, inherit)",
			overflowWrap: "anywhere"
		};
		const emptyStyle = {
			padding: "16px 0",
			fontSize: "13px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		/** The summary strip above the timeline. */
		function SummaryBar(props) {
			const { t, summary } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: barStyle,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: barStatStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: barValueStyle,
							children: summary.requests
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trace.summary.requests") })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						style: barSepStyle
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: barStatStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: barValueStyle,
							children: summary.runs
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trace.summary.runs") })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						style: barSepStyle
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: barStatStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: barValueStyle,
							children: summary.autoRuns
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trace.summary.autoRuns") })]
					}),
					summary.unknownRuns === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						style: barSepStyle
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: {
							...barStatStyle,
							color: "#d48806"
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: barValueStyle,
							children: summary.unknownRuns
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trace.intent.unknown") })]
					})] }),
					summary.switches === 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						style: barSepStyle
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: barStatStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: barValueStyle,
							children: summary.switches
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trace.summary.switches") })]
					})] }),
					summary.highest === void 0 ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						"aria-hidden": true,
						style: barSepStyle
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						style: barStatStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("trace.summary.peak") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							style: {
								...barValueStyle,
								fontFamily: "var(--ds-font-family-code, monospace)"
							},
							children: summary.highest
						})]
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						style: { marginLeft: "auto" },
						children: t("trace.summary.hint")
					})
				]
			});
		}
		/** The tab body: summary strip + timeline rows newest first, or the empty state. */
		function EffortTrace(props) {
			const t = props.t ?? props.tFallback ?? ((key) => key);
			const slice = useTrace(props.sessions, props.sessionId);
			const trace = slice?.trace ?? [];
			const rows = traceRows(trace);
			if (slice === void 0 || rows.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: pageStyle,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: titleStyle$2,
					children: t("trace.title")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					style: subtitleStyle,
					children: t("trace.subtitle")
				})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					style: {
						...emptyStyle,
						fontSize: "13px"
					},
					children: t("trace.empty")
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: pageStyle,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: titleStyle$2,
						children: t("trace.title")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: subtitleStyle,
						children: t("trace.subtitle")
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SummaryBar, {
						t,
						summary: summarize(trace, slice.modelSwitches)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							fontSize: "11px",
							lineHeight: "16px",
							color: "var(--dsw-alias-label-tertiary)"
						},
						children: t("trace.note.attribution")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "6px"
						},
						children: rows.map((row, i) => {
							const tone = TONE[row.dir];
							const intentTone = INTENT_TONE[row.run.intent];
							const position = positionOf(row.run);
							const clock = clockOf(row.run.time);
							const intentLabel = t(`trace.intent.${row.run.intent}`);
							const route = row.run.model === void 0 ? "" : row.run.provider === void 0 ? row.run.model : `${row.run.provider}/${row.run.model}`;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: rowStyle$3,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: railStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										style: {
											...markStyle,
											borderColor: tone.color,
											color: tone.color
										},
										children: GLYPH[row.dir]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										"aria-hidden": true,
										style: railLineStyle
									})]
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: bodyStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										style: headStyle,
										children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("code", {
												style: levelStyle,
												children: row.run.level
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												style: {
													...tagStyle,
													color: intentTone.color,
													background: intentTone.bg
												},
												title: row.run.intent === "unknown" ? t("trace.intent.unknownHint") : void 0,
												children: intentLabel
											}),
											row.run.count > 1 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												style: metaStyle,
												children: `× ${row.run.count}`
											}) : null,
											position === "" ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												style: metaStyle,
												children: position
											}),
											route === "" ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												style: {
													...metaStyle,
													fontFamily: "var(--ds-font-family-code, monospace)"
												},
												children: route
											}),
											clock === "" ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												style: clockStyle,
												children: clock
											})
										]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
										style: noteStyle,
										children: t(`trace.dir.${row.dir}`).replace("%n", String(row.run.count))
									})]
								})]
							}, `${row.run.level}-${row.run.turn ?? "x"}-${row.run.step ?? "x"}-${trace.length - i}`);
						})
					})
				]
			});
		}
		//#endregion
		//#region src/client/guide.tsx
		/**
		* ⚠️ 生成副本 —— 请勿手改。真源：mine-dsh-plugins/_tools/guide-kit/guide.tsx
		* 重新同步：node _tools/guide-kit/sync.mjs
		*/
		/**
		* guide-kit —— 九插件共用的「首次使用引导」件（**生成副本，勿手改**）。
		*
		* 唯一真源：`mine-dsh-plugins/_tools/guide-kit/guide.tsx`
		* 同步命令：`node _tools/guide-kit/sync.mjs`（会覆盖本文件；改这里等于白改）
		*
		* 六条契约（见 .agents/plans/unified-i18n-onboarding/spec.md §2）：
		* 1. Skip 恒定可见，任何步骤都能退；
		* 2. 永远有字：引导外壳（标题/按钮/步进）自带 10 语词表，按 <html lang> 取词，
		*    认不出的一律落 en；步骤正文按「本语 → en → zh → 任意可用」逐级回退，绝不留空白；
		* 3. 重启入口：`GuideRestartButton`（或自己调 `resetGuide(ns)` + setOpen(true)）就地重开；
		* 4. 零依赖：只 react + localStorage，不 import 平台包，不抢宿主设置表单；
		* 5. 引导自己绝不能成为卡面渲染的失败点：样式注入与存储访问全部 try/catch + 能力探测；
		* 6. 外壳词表与步骤正文分离：外壳跨插件统一（本文件），正文每插件一份 `guide-steps.ts`。
		*/
		/** 生态通用的十个语言码（与各插件 `locale/*.json`、README 的十语镜像同口径）。 */
		const GUIDE_LOCALES = [
			"zh",
			"en",
			"ja",
			"ko",
			"fr",
			"de",
			"it",
			"ru",
			"es",
			"pt"
		];
		/**
		* 引导外壳词表（10 语）。
		*
		* 为什么不塞进各插件 locales：这七个词是**跨插件同一套**，塞进九个字典要重复翻译
		* 9×10 次，且一旦措辞调整就得动九个仓。外壳留在本文件，正文留各插件。
		*/
		const GUIDE_COPY = {
			zh: {
				title: "快速上手",
				skip: "跳过引导",
				next: "下一步",
				prev: "上一步",
				done: "开始使用",
				restart: "重新查看引导",
				stepOf: (current, total) => `第 ${current} / ${total} 步`
			},
			en: {
				title: "Quick start",
				skip: "Skip guide",
				next: "Next",
				prev: "Back",
				done: "Get started",
				restart: "Show guide again",
				stepOf: (current, total) => `Step ${current} of ${total}`
			},
			ja: {
				title: "クイックスタート",
				skip: "ガイドをスキップ",
				next: "次へ",
				prev: "戻る",
				done: "はじめる",
				restart: "ガイドをもう一度表示",
				stepOf: (current, total) => `ステップ ${current} / ${total}`
			},
			ko: {
				title: "빠른 시작",
				skip: "가이드 건너뛰기",
				next: "다음",
				prev: "이전",
				done: "시작하기",
				restart: "가이드 다시 보기",
				stepOf: (current, total) => `${current} / ${total} 단계`
			},
			fr: {
				title: "Démarrage rapide",
				skip: "Ignorer le guide",
				next: "Suivant",
				prev: "Retour",
				done: "Commencer",
				restart: "Revoir le guide",
				stepOf: (current, total) => `Étape ${current} sur ${total}`
			},
			de: {
				title: "Schnellstart",
				skip: "Anleitung überspringen",
				next: "Weiter",
				prev: "Zurück",
				done: "Loslegen",
				restart: "Anleitung erneut anzeigen",
				stepOf: (current, total) => `Schritt ${current} von ${total}`
			},
			it: {
				title: "Avvio rapido",
				skip: "Salta la guida",
				next: "Avanti",
				prev: "Indietro",
				done: "Inizia",
				restart: "Rivedi la guida",
				stepOf: (current, total) => `Passo ${current} di ${total}`
			},
			ru: {
				title: "Быстрый старт",
				skip: "Пропустить руководство",
				next: "Далее",
				prev: "Назад",
				done: "Начать",
				restart: "Показать руководство снова",
				stepOf: (current, total) => `Шаг ${current} из ${total}`
			},
			es: {
				title: "Inicio rápido",
				skip: "Omitir la guía",
				next: "Siguiente",
				prev: "Atrás",
				done: "Empezar",
				restart: "Ver la guía de nuevo",
				stepOf: (current, total) => `Paso ${current} de ${total}`
			},
			pt: {
				title: "Início rápido",
				skip: "Ignorar o guia",
				next: "Próximo",
				prev: "Voltar",
				done: "Começar",
				restart: "Ver o guia novamente",
				stepOf: (current, total) => `Passo ${current} de ${total}`
			}
		};
		/** 语言标签 → 语言码：只认主标签，认不出的落 null（由调用方回退 en）。 */
		function normalizeGuideLocale(tag) {
			const primary = tag.toLowerCase().trim().split(/[-_]/)[0] ?? "";
			return GUIDE_LOCALES.includes(primary) ? primary : null;
		}
		function htmlLang() {
			try {
				return typeof document === "undefined" ? "" : document.documentElement?.lang ?? "";
			} catch {
				return "";
			}
		}
		/**
		* 当前引导语言：以宿主 `<html lang>` 为准（语言切换会改写这个属性）。
		*
		* 认不出 → en：引导是「帮助」面，宁可给英文也不能给空白或中文硬串。
		*/
		function currentGuideLocale() {
			return normalizeGuideLocale(htmlLang()) ?? "en";
		}
		/** 引导外壳取词。 */
		function guideLabels(locale = currentGuideLocale()) {
			return GUIDE_COPY[locale] ?? GUIDE_COPY.en;
		}
		/**
		* 步骤正文取词：本语 → en → zh → 表里第一个可用。
		*
		* 为什么需要回退链：九插件分批补语种，某个插件可能只有 zh/en 而宿主是 ru；
		* 这时给英文是可用的，给空白等于「引导坏了」。`undefined` 步骤表按空表处理。
		*/
		function guideSteps(map) {
			if (map === void 0) return [];
			const order = [
				currentGuideLocale(),
				"en",
				"zh"
			];
			for (const key of order) {
				const hit = key === void 0 ? void 0 : map[key];
				if (hit !== void 0 && hit.length > 0) return hit;
			}
			for (const key of GUIDE_LOCALES) {
				const hit = map[key];
				if (hit !== void 0 && hit.length > 0) return hit;
			}
			return [];
		}
		function guideStorageKey(ns) {
			return `dsh.guide.${ns}.skipped`;
		}
		/** 是否已跳过（存储不可用时按「未跳过」处理：宁可多教一次，不要静默不教）。 */
		function isGuideSkipped(ns) {
			try {
				return typeof localStorage !== "undefined" && localStorage.getItem(guideStorageKey(ns)) === "1";
			} catch {
				return false;
			}
		}
		/** 记下跳过；写失败不抛（隐私模式 / 存储禁用）。 */
		function skipGuide(ns) {
			try {
				localStorage?.setItem(guideStorageKey(ns), "1");
			} catch {}
		}
		/** 清标记 = 允许重新教学。 */
		function resetGuide(ns) {
			try {
				localStorage?.removeItem(guideStorageKey(ns));
			} catch {}
		}
		const GUIDE_CSS = `
.sgGuide{border:1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.28));background:var(--dsw-alias-bg-layer-2, rgba(127,127,127,.06));border-radius:12px;padding:14px 16px;margin:0 0 12px}
.sgGuideHead{display:flex;align-items:center;gap:8px;margin:0 0 10px}
.sgGuideTitle{font-size:14px;font-weight:600;color:var(--dsw-alias-label-primary, currentColor)}
.sgGuideStep{font-size:12px;color:var(--dsw-alias-label-tertiary, rgba(127,127,127,.9));margin-left:auto}
.sgGuideBody{font-size:13px;line-height:1.6;color:var(--dsw-alias-label-secondary, currentColor);min-height:52px}
.sgGuideBody b{color:var(--dsw-alias-label-primary, currentColor);font-weight:600}
.sgGuideDots{display:flex;gap:6px;margin:10px 0 0}
.sgGuideDot{width:6px;height:6px;border-radius:50%;background:var(--dsw-alias-border-l2, rgba(127,127,127,.3))}
.sgGuideDot-on{background:var(--dsw-alias-button-primary-fill, #4d6bfe)}
.sgGuideFoot{display:flex;align-items:center;gap:8px;margin:12px 0 0}
.sgGuideBtn{appearance:none;font:inherit;font-size:12px;padding:5px 12px;border-radius:8px;border:1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.3));background:transparent;color:var(--dsw-alias-label-primary, currentColor);cursor:pointer}
.sgGuideBtn-primary{background:var(--dsw-alias-button-primary-fill, #4d6bfe);border-color:transparent;color:#fff}
.sgGuideBtn-skip{margin-right:auto;color:var(--dsw-alias-label-tertiary, rgba(127,127,127,.9));border-color:transparent;text-decoration:underline}
.sgGuideRestart{appearance:none;font:inherit;font-size:12px;line-height:1.4;padding:4px 12px;border-radius:999px;border:1px solid var(--dsw-alias-border-l2, rgba(127,127,127,.35));background:var(--dsw-alias-bg-layer-2, rgba(127,127,127,.06));color:var(--dsw-alias-label-primary, currentColor);cursor:pointer;text-decoration:none}
.sgGuideRestart:hover{border-color:var(--dsw-alias-button-primary-fill, #4d6bfe);color:var(--dsw-alias-button-primary-fill, #4d6bfe)}
`;
		function injectGuideCss() {
			try {
				if (typeof document === "undefined") return;
				if (typeof document.querySelector !== "function") return;
				if (typeof document.createElement !== "function") return;
				if (!document.head) return;
				if (document.querySelector("style[data-plugin-css=\"guide-kit\"]") !== null) return;
				const tag = document.createElement("style");
				tag.dataset.pluginCss = "guide-kit";
				tag.textContent = GUIDE_CSS;
				document.head.appendChild(tag);
			} catch {}
		}
		/** 语言变更订阅：语言切换后重渲染词表（引导是短生命周期，直接跟随 <html lang>）。 */
		function useLangTick() {
			const [, setTick] = (0, react.useState)(0);
			(0, react.useEffect)(() => {
				try {
					if (typeof MutationObserver === "undefined" || typeof document === "undefined") return;
					if (!document.documentElement) return;
					const observer = new MutationObserver(() => setTick((n) => n + 1));
					observer.observe(document.documentElement, {
						attributes: true,
						attributeFilter: ["lang"]
					});
					return () => observer.disconnect();
				} catch {
					return;
				}
			}, []);
		}
		/**
		* 引导主体：≤10 步的小教学（惯例：末条讲「用量端点」贴士）+ 恒定可见的 Skip。
		*
		* `onClose` 由宿主卡面传：Skip/Done 都会调用它（Skip 同时写标记）。
		*/
		function GuidePanel(props) {
			const { ns, steps, onClose } = props;
			const [index, setIndex] = (0, react.useState)(0);
			useLangTick();
			const labels = guideLabels();
			(0, react.useEffect)(() => {
				injectGuideCss();
			}, []);
			if (steps.length === 0) return null;
			const current = steps[Math.min(index, steps.length - 1)];
			const last = index >= steps.length - 1;
			const finish = () => {
				skipGuide(ns);
				onClose();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "sgGuide",
				"aria-label": labels.title,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
						className: "sgGuideHead",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "sgGuideTitle",
							children: labels.title
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "sgGuideStep",
							children: labels.stepOf(index + 1, steps.length)
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "sgGuideBody",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("b", { children: current.title }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: current.body })]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "sgGuideDots",
						"aria-hidden": "true",
						children: steps.map((step, i) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { className: "sgGuideDot" + (i === index ? " sgGuideDot-on" : "") }, step.title))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("footer", {
						className: "sgGuideFoot",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "sgGuideBtn sgGuideBtn-skip",
								onClick: () => finish(),
								children: labels.skip
							}),
							index > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "sgGuideBtn",
								onClick: () => setIndex(index - 1),
								children: labels.prev
							}),
							last ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "sgGuideBtn sgGuideBtn-primary",
								onClick: () => finish(),
								children: labels.done
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "sgGuideBtn sgGuideBtn-primary",
								onClick: () => setIndex(index + 1),
								children: labels.next
							})
						]
					})
				]
			});
		}
		/**
		* 重启入口：清标记 + 就地重开引导。
		*
		* 统一件，避免九插件各写一份（措辞/样式/清标记时机容易走样）。跳过之后
		* 用户想再看一次，不需要去清浏览器存储。
		*/
		function GuideRestartButton(props) {
			const { ns, onOpen, style } = props;
			useLangTick();
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: "sgGuideRestart",
				style,
				onClick: () => {
					resetGuide(ns);
					onOpen();
				},
				children: guideLabels().restart
			});
		}
		//#endregion
		//#region src/client/guide-steps.ts
		const THINKING_GUIDE_STEPS = {
			zh: [
				{
					title: "它决定「想多深」",
					body: "按请求难度自动挑思考档位：简单问答降到 low，复杂任务抬到 high。默认「自动」就够用，别一上来钉死 max——贵且慢。"
				},
				{
					title: "允许上浮比允许下调更重要",
					body: "「允许上调」打开后遇到难题会自动加深思考；「允许降级」则会为了省钱往下压。想稳就先只开上调。"
				},
				{
					title: "看实时档位在环上",
					body: "输入框右侧的圆环显示当前上下文占用与压力档；点开模型面板能看到本次请求实际发出的思考档位与理由。"
				}
			],
			en: [
				{
					title: "It decides how deeply to think",
					body: "Picks a reasoning effort per request by difficulty: easy Q&A drops to low, hard tasks rise to high. \"Auto\" is enough — don't pin max from the start, it is slow and expensive."
				},
				{
					title: "Allowing upgrades matters more than allowing downgrades",
					body: "With \"allow upgrade\" on, hard problems get more thinking automatically; \"allow downgrade\" pushes thinking down to save money. For stability, turn on upgrade only."
				},
				{
					title: "The ring shows the live gear",
					body: "The ring right of the composer shows context usage and pressure; open the model panel to see the effort actually sent with this request and why."
				}
			]
		};
		//#endregion
		//#region src/client/star-row-copy.ts
		/**
		* star-row 真源（面板 star 快车道行，v1）——纯 DOM 实现，零依赖。
		*
		* 副本约束：生成文件名 star-row-copy.ts，头部须保留 /** 块注释，单行 ≤140
		* 字宽（sidebar-fold 仓 lint 门禁：max-line + file-header）。
		*
		* 契约（对齐 panel-star-row spec）：
		*  - 渲染一行 <a>：GitHub 单色 SVG + `owner/name`；variant A 追加一句工程话术；
		*  - 整行即链接（A/L 档），新标签页打开；不做弹窗、不做按钮交互；
		*  - 文案内嵌 10 语，按 `document.documentElement.lang` 前缀自选
		*    （同 sidebar-fold `pickDictionary` 口径），不依赖宿主 locale 服务，
		*    避免逐仓动字典文件；
		*  - 样式一次性注入 <style data-dsh-star-row>，色随 currentColor，深浅主题自适应；
		*  - 副本由 _tools/star-row/sync.mjs 生成到各仓 `src/client/star-row-copy.ts`
		*    （文件名含 copy，locale 守卫豁免规则命中），改副本无效，改真源后重跑 sync。
		*
		* 每仓生成时在文件头部烘焙 REPO_URL / STAR_NS / STAR_VARIANT 三个常量。
		*/
		/** 生成段：REPO_URL / STAR_NS / STAR_VARIANT 由 sync 注入。 */
		const REPO_URL = "https://github.com/drscrewdriver/dsh-thinking-levels";
		const STAR_NS = "thinking-levels";
		const STAR_LANGS = [
			"zh",
			"en",
			"ja",
			"ko",
			"fr",
			"de",
			"it",
			"ru",
			"es",
			"pt"
		];
		/** GitHub mark（Simple Icons / octicon 轮廓，24 视口），fill 随 currentColor。 */
		const GITHUB_MARK_PATH = "M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332 -5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12";
		const STYLE_ID = "dsh-star-row-style";
		const STYLE_CSS = [
			".dsh-star-row{display:flex;align-items:center;gap:7px;font-size:12px;",
			"line-height:1.5;color:inherit;text-decoration:none;opacity:.72;padding:3px 0;",
			"margin-top:6px;min-width:0;flex-wrap:wrap}",
			".dsh-star-row:hover{opacity:1;text-decoration:underline}",
			".dsh-star-row svg{width:14px;height:14px;flex:none;display:block}",
			".dsh-star-row .dsh-star-ask{opacity:.85;font-weight:400}"
		].join("");
		const STAR_FOOT_COPY = {
			zh: {
				ask: "觉得好用？",
				star: "去 GitHub 点个 Star",
				issue: "反馈建议 / 提 issue",
				support: "我已支持"
			},
			en: {
				ask: "Finding it useful?",
				star: "Star on GitHub",
				issue: "Feedback / open an issue",
				support: "Supported, thanks"
			},
			ja: {
				ask: "お役に立っていますか？",
				star: "GitHub でスター",
				issue: "ご意見・不具合報告",
				support: "サポートしました"
			},
			ko: {
				ask: "유용한가요?",
				star: "GitHub 에서 스타",
				issue: "피드백 / 이슈 열기",
				support: "지원했습니다"
			},
			fr: {
				ask: "Utile ?",
				star: "Une étoile sur GitHub",
				issue: "Retour / ouvrir un ticket",
				support: "Déjà soutenu"
			},
			de: {
				ask: "Hilfreich?",
				star: "Stern auf GitHub",
				issue: "Feedback / Issue öffnen",
				support: "Unterstützt, danke"
			},
			it: {
				ask: "Ti è utile?",
				star: "Stella su GitHub",
				issue: "Feedback / apri una issue",
				support: "Ho già supportato"
			},
			ru: {
				ask: "Полезно?",
				star: "Звезда на GitHub",
				issue: "Отзыв / открыть issue",
				support: "Уже поддержал"
			},
			es: {
				ask: "¿Te resulta útil?",
				star: "Danos una estrella",
				issue: "Sugerencias / abrir issue",
				support: "Ya lo apoyé"
			},
			pt: {
				ask: "Achou útil?",
				star: "Dê uma estrela no GitHub",
				issue: "Feedback / abrir uma issue",
				support: "Já apoiei"
			}
		};
		const STAR_FOOT_STYLE_ID = "dsh-star-foot-style";
		const STAR_FOOT_STYLE = [
			".dsh-star-foot{display:flex;flex-direction:column;align-items:flex-start;gap:6px;",
			"font-size:12px;line-height:1.6;color:inherit;opacity:.85;margin-top:10px}",
			".dsh-star-foot:hover{opacity:1}",
			".dsh-star-foot-line{display:flex;align-items:center;gap:6px;flex-wrap:wrap;min-width:0}",
			".dsh-star-foot .dsh-star-ver{opacity:.6;font-variant-numeric:tabular-nums}",
			".dsh-star-foot .dsh-star-dot{opacity:.4}",
			".dsh-star-foot .dsh-star-ask{opacity:.8;font-weight:400}",
			".dsh-star-btn{display:inline-flex;align-items:center;gap:4px;flex:none;appearance:none;",
			"font:inherit;font-size:11px;line-height:1.5;padding:2px 10px;border-radius:999px;",
			"border:1px solid currentColor;background:transparent;color:inherit;cursor:pointer;",
			"text-decoration:none;opacity:.75}",
			".dsh-star-btn:hover{opacity:1;text-decoration:none}",
			".dsh-star-foot-collapsed{display:flex;align-items:center;gap:8px;flex-wrap:wrap;",
			"font-size:12px;line-height:1.6;color:inherit;opacity:.72;margin-top:10px}",
			".dsh-star-foot-collapsed .dsh-star-row{display:inline-flex;align-items:center;gap:7px;",
			"color:inherit;text-decoration:none}",
			".dsh-star-foot-collapsed a{color:inherit;text-decoration:none}"
		].join("");
		/** 宿主语言标签归一：取 `documentElement.lang` 的前缀，命中 STAR_LANGS 即用。 */
		function starLang() {
			const low = (typeof document !== "undefined" && document.documentElement.lang || "").toLowerCase();
			for (const cand of STAR_LANGS) if (low.startsWith(cand)) return cand;
			return "en";
		}
		/** v4 确认键：只有按「我已支持」才写（v3 的 `v3.supported` 已作废，加载即清）。 */
		const STAR_SUPPORT_KEY = "dsh.star." + STAR_NS + ".v4.supported";
		/** 三个作废旧键：读到即清、不迁值。 */
		const STAR_SUPPORTED_KEY_V3 = "dsh.star." + STAR_NS + ".v3.supported";
		const STAR_DISMISS_KEY_V2 = "dsh.star." + STAR_NS + ".v2.dismissed";
		const STAR_DISMISS_KEY_V1 = "dsh.star." + STAR_NS + ".dismissed";
		/** 是否已确认支持过。隐私模式读失败按未确认处理（只影响本次会话）。 */
		function starSupported() {
			try {
				return localStorage.getItem(STAR_SUPPORT_KEY) === "1";
			} catch {
				return false;
			}
		}
		/** 加载即清三个旧键（v3.supported + v2 误点自动收敛的脏数据），不迁值。 */
		function cleanLegacyStarKeys() {
			try {
				if (localStorage.getItem(STAR_SUPPORTED_KEY_V3) !== null) localStorage.removeItem(STAR_SUPPORTED_KEY_V3);
				if (localStorage.getItem(STAR_DISMISS_KEY_V2) !== null) localStorage.removeItem(STAR_DISMISS_KEY_V2);
				if (localStorage.getItem(STAR_DISMISS_KEY_V1) !== null) localStorage.removeItem(STAR_DISMISS_KEY_V1);
			} catch {}
		}
		/** 记住「我已支持」。隐私模式写失败不报错：本次收敛、刷新复活。 */
		function starSupport() {
			try {
				localStorage.setItem(STAR_SUPPORT_KEY, "1");
			} catch {}
		}
		/** 一次性注入页脚样式。 */
		function injectFootStyle(d) {
			if (d.getElementById(STAR_FOOT_STYLE_ID)) return;
			const style = d.createElement("style");
			style.id = STAR_FOOT_STYLE_ID;
			style.textContent = STAR_FOOT_STYLE;
			d.head.appendChild(style);
		}
		/** 页脚里的一段：可点即 <a>，纯文字即 <span>。 */
		function footItem(d, tag, text, href) {
			const el = d.createElement(tag);
			el.className = "dsh-star-ask";
			if (tag === "a" && href) {
				const a = el;
				a.href = href;
				a.target = "_blank";
				a.rel = "noopener noreferrer";
			}
			el.textContent = text;
			return el;
		}
		/** 描边胶囊动作：链接与按钮共用一套外观（issue 也不再是裸链接）。 */
		function footBtn(d, tag, text, href) {
			const el = d.createElement(tag);
			el.className = "dsh-star-btn";
			if (tag === "a" && href) {
				const a = el;
				a.href = href;
				a.target = "_blank";
				a.rel = "noopener noreferrer";
			}
			if (tag === "button") el.type = "button";
			el.textContent = text;
			return el;
		}
		/** 分隔点。 */
		function footDot(d) {
			const dot = d.createElement("span");
			dot.className = "dsh-star-dot";
			dot.textContent = "·";
			return dot;
		}
		/** 收敛态：仓库地址（中性链接）+ 独立 💬 issue；星号话术与按钮都不再出现。 */
		function collapsedFoot(neutral, d, issuesUrl) {
			const box = d.createElement("div");
			box.className = "dsh-star-foot-collapsed";
			neutral.className = "dsh-star-row";
			box.appendChild(neutral);
			box.appendChild(footBtn(d, "a", "💬 " + (STAR_FOOT_COPY[starLang()] ?? STAR_FOOT_COPY.en).issue, issuesUrl));
			return box;
		}
		/**
		* S 档：两行页脚；非 S 档返回 null（走裸链接原路径）。
		* 已确认支持 → 收敛态；⭐ / 💬 仅跳转不收敛；只有「我已支持」按钮写 v4 新键并收敛。
		*/
		function extendedStarRow(neutral, d) {
			cleanLegacyStarKeys();
			const copy = STAR_FOOT_COPY[starLang()] ?? STAR_FOOT_COPY.en;
			const issuesUrl = REPO_URL.replace(/\/+$/, "") + "/issues/new";
			if (starSupported()) return collapsedFoot(neutral, d, issuesUrl);
			injectFootStyle(d);
			const row = d.createElement("div");
			row.className = "dsh-star-foot";
			const line1 = d.createElement("div");
			line1.className = "dsh-star-foot-line";
			const ver = d.createElement("span");
			ver.className = "dsh-star-ver";
			ver.textContent = "v4.17.3-rc.0";
			line1.appendChild(ver);
			line1.appendChild(footDot(d));
			line1.appendChild(footItem(d, "span", copy.ask));
			line1.appendChild(footBtn(d, "a", "⭐ " + copy.star, REPO_URL));
			line1.appendChild(footDot(d));
			const support = d.createElement("button");
			support.type = "button";
			support.className = "dsh-star-btn dsh-star-support";
			support.textContent = copy.support;
			support.addEventListener("click", function() {
				starSupport();
				if (row.parentNode) row.parentNode.replaceChild(collapsedFoot(neutral, d, issuesUrl), row);
			});
			line1.appendChild(support);
			const line2 = d.createElement("div");
			line2.className = "dsh-star-foot-line";
			line2.appendChild(footBtn(d, "a", "💬 " + copy.issue, issuesUrl));
			row.appendChild(line1);
			row.appendChild(line2);
			return row;
		}
		/** 在目标文档上建出快车道行（一次性注入样式）。纯 DOM，React 仓经 ref 回调挂载。 */
		function mountStarRow(doc) {
			const d = doc ?? document;
			if (!d.getElementById(STYLE_ID)) {
				const tag = d.createElement("style");
				tag.id = STYLE_ID;
				tag.textContent = STYLE_CSS;
				d.head.appendChild(tag);
			}
			const match = REPO_URL.match(/github\.com\/([^/]+\/[^/#?]+)/);
			const repo = match ? match[1] : "drscrewdriver";
			const a = d.createElement("a");
			a.className = "dsh-star-row";
			a.href = REPO_URL;
			a.target = "_blank";
			a.rel = "noreferrer";
			a.dataset.starNs = STAR_NS;
			const svg = d.createElementNS("http://www.w3.org/2000/svg", "svg");
			svg.setAttribute("viewBox", "0 0 24 24");
			svg.setAttribute("aria-hidden", "true");
			const path = d.createElementNS("http://www.w3.org/2000/svg", "path");
			path.setAttribute("fill", "currentColor");
			path.setAttribute("d", GITHUB_MARK_PATH);
			svg.appendChild(path);
			a.appendChild(svg);
			const label = d.createElement("span");
			label.textContent = repo;
			a.appendChild(label);
			const row = extendedStarRow(a, d);
			if (row) return row;
			return a;
		}
		//#endregion
		//#region src/model-effort-catalog.ts
		/** The seven host levels, in slider order — the catalog's key domain. */
		const WIRE_LEVELS = [
			"off",
			"minimal",
			"low",
			"medium",
			"high",
			"xhigh",
			"max"
		];
		const RETRIEVED = "2026-11-28";
		/** The retrieval date shown in the UI ("catalog data retrieved %d"). */
		const CATALOG_RETRIEVED = RETRIEVED;
		const EFFORT_TIER_FAMILIES = [
			{
				id: "openai-gpt5",
				label: "OpenAI GPT-5.x",
				providerMatch: [/^openai$/i, /chatgpt/i],
				modelMatch: [/^gpt-5/i],
				wires: {
					off: "none",
					low: "low",
					medium: "medium",
					high: "high",
					xhigh: "xhigh"
				},
				vendorDefault: "medium",
				canDisable: true,
				toggleOnly: false,
				confidence: "low",
				source: {
					url: "https://modelparams.dev/models/openai/gpt-5.5",
					retrievedAt: RETRIEVED
				},
				notes: "gpt-5.5: none|low|medium|high|xhigh, default medium. Other GPT-5.x sets unverified."
			},
			{
				id: "anthropic-claude",
				label: "Claude",
				providerMatch: [/^anthropic$/i, /claude/i],
				modelMatch: [/^claude-/i],
				wires: {
					low: "low",
					medium: "medium",
					high: "high",
					max: "max"
				},
				vendorDefault: "high",
				canDisable: false,
				toggleOnly: false,
				confidence: "high",
				variants: [
					{
						modelMatch: [/fable/i],
						wires: { xhigh: "xhigh" },
						vendorDefault: "medium"
					},
					{
						modelMatch: [/-(?:opus|sonnet|haiku)-5(?:\.5)?$/i],
						wires: { xhigh: "xhigh" },
						vendorDefault: "medium"
					},
					{
						modelMatch: [/^claude-opus-4\.7$/i],
						wires: { xhigh: "xhigh" },
						vendorDefault: "xhigh"
					},
					{
						modelMatch: [/^claude-opus-4\.8$/i],
						wires: { xhigh: "xhigh" }
					}
				],
				source: {
					url: "https://code.claude.com/docs/en/model-config",
					retrievedAt: RETRIEVED
				},
				notes: "Unsupported level falls back DOWNWARD to the highest supported one (vendor semantics)."
			},
			{
				id: "gemini-4",
				label: "Gemini 4",
				providerMatch: [/google/i, /gemini/i],
				modelMatch: [/^gemini-4/i],
				wires: {
					low: "low",
					medium: "medium",
					high: "high",
					xhigh: "xhigh"
				},
				vendorDefault: "high",
				canDisable: false,
				toggleOnly: false,
				confidence: "high",
				source: {
					url: "https://raw.githubusercontent.com/google-gemini/cookbook/main/quickstarts/Get_started_thinking.ipynb",
					retrievedAt: RETRIEVED
				},
				notes: "Thinking is always on for Gemini 4; no `minimal` level. Pro/Hydrogen default high, Carbon/Argon default medium."
			},
			{
				id: "gemini-3",
				label: "Gemini 3",
				providerMatch: [/google/i, /gemini/i],
				modelMatch: [/^gemini-3/i],
				wires: {
					low: "low",
					medium: "medium",
					high: "high"
				},
				vendorDefault: "medium",
				canDisable: false,
				toggleOnly: false,
				confidence: "high",
				variants: [{
					modelMatch: [/^gemini-3\.[56].*flash/i],
					wires: { minimal: "minimal" }
				}, {
					modelMatch: [/pro/i],
					vendorDefault: "high"
				}],
				source: {
					url: "https://raw.githubusercontent.com/google-gemini/cookbook/main/quickstarts/Get_started_thinking.ipynb",
					retrievedAt: RETRIEVED
				}
			},
			{
				id: "deepseek-v4",
				label: "DeepSeek V4",
				providerMatch: [/deepseek/i],
				modelMatch: [/^deepseek/i],
				wires: {
					off: "none",
					low: "low",
					high: "high",
					max: "max"
				},
				vendorDefault: "high",
				canDisable: true,
				toggleOnly: false,
				confidence: "high",
				source: {
					url: "https://api-docs.deepseek.com/guides/thinking_mode/",
					retrievedAt: RETRIEVED
				},
				notes: "V4 line: high and max are the real grades; low/medium are mapped up to high and xhigh to max. V4.1 (incl. Flash) also takes a 1–100 reasoning_effort integer for fine depth control. Thinking on by default, default high; `none` exists on the Responses API only."
			},
			{
				id: "xiaomi-mimo",
				label: "Xiaomi MiMo",
				providerMatch: [/xiaomi|mimo/i],
				modelMatch: [/mimo/i],
				wires: {},
				vendorDefault: "on",
				canDisable: true,
				toggleOnly: true,
				confidence: "high",
				source: {
					url: "https://github.com/XiaomiMiMo/MiMo",
					retrievedAt: RETRIEVED
				},
				notes: "MiMo 2.5/2.6 (incl. non-Pro) do not accept reasoning_effort; thinking depth is not tunable, only on/off."
			},
			{
				id: "grok-4.6",
				label: "Grok 4.6+",
				providerMatch: [/xai/i, /grok/i],
				modelMatch: [/^grok-4\.[6-9]/i, /^grok-[5-9]/i],
				wires: {
					low: "low",
					medium: "medium",
					high: "high",
					xhigh: "xhigh"
				},
				vendorDefault: "high",
				canDisable: false,
				toggleOnly: false,
				confidence: "high",
				source: {
					url: "https://modelparams.dev/models/xai/grok-4.6",
					retrievedAt: RETRIEVED
				},
				notes: "Reasoning cannot be disabled; xhigh from grok-4.6 onward."
			},
			{
				id: "qwen-effort",
				label: "Qwen (effort)",
				providerMatch: [
					/qwen/i,
					/dashscope/i,
					/tongyi/i
				],
				modelMatch: [/^qwen3\.[5-9].*(?:max|omni-flash)/i],
				wires: {
					low: "low",
					medium: "medium",
					xhigh: "xhigh"
				},
				vendorDefault: "xhigh",
				canDisable: false,
				toggleOnly: false,
				confidence: "high",
				source: {
					url: "https://docs.qwencloud.com/developer-guides/text-generation/thinking",
					retrievedAt: RETRIEVED
				},
				notes: "qwen3.8-max: low|medium|xhigh, default xhigh. reasoning_effort and thinking_budget must not be set together."
			},
			{
				id: "qwen-toggle",
				label: "Qwen (toggle)",
				providerMatch: [
					/qwen/i,
					/dashscope/i,
					/tongyi/i
				],
				modelMatch: [/^qwen/i],
				wires: {},
				vendorDefault: "on",
				canDisable: true,
				toggleOnly: true,
				confidence: "high",
				source: {
					url: "https://docs.qwencloud.com/developer-guides/text-generation/thinking",
					retrievedAt: RETRIEVED
				},
				notes: "Hybrid thinking via per-request enable_thinking; no confirmed effort gradient. qwen-plus/qwen-flash default thinking OFF."
			},
			{
				id: "glm-kimi-minimax-toggle",
				label: "GLM / Kimi / MiniMax (toggle)",
				providerMatch: [/zhipu|glm|moonshot|kimi|minimax/i],
				modelMatch: [/^(?:glm|kimi|MiniMax)/i, /^(?:glm|kimi|minimax)/i],
				wires: {},
				vendorDefault: "on",
				canDisable: true,
				toggleOnly: true,
				confidence: "low",
				source: {
					url: "https://docs.qwencloud.com/developer-guides/text-generation/thinking",
					retrievedAt: RETRIEVED
				},
				notes: "Docs confirm enable/disable only (thinking-only lines like glm-5.3, kimi-k2.7-code cannot disable); no effort gradient verified -> display-only."
			}
		];
		function matchesAll(matchers, value) {
			return matchers.length === 0 || matchers.some((pattern) => pattern.test(value));
		}
		/**
		* The family for a model line. Model ids embed the vendor (grok-4.6, claude-*,
		* deepseek-* …), so `modelMatch` is the primary key — a gateway that serves the
		* model under a different provider name (openrouter/deepseek-v4-pro) still
		* resolves. `providerMatch` only disambiguates when several families hit the
		* same model id; the first array-order match wins otherwise.
		*/
		function matchEffortFamily(provider, model) {
			const byModel = EFFORT_TIER_FAMILIES.filter((family) => matchesAll(family.modelMatch, model));
			if (byModel.length === 0) return void 0;
			return byModel.find((family) => family.providerMatch.length > 0 && matchesAll(family.providerMatch, provider)) ?? byModel[0];
		}
		/** Family data with the first matching variant merged over it. */
		function resolveTier(provider, model) {
			const family = matchEffortFamily(provider, model);
			if (family === void 0) return void 0;
			const variant = family.variants?.find((candidate) => matchesAll(candidate.modelMatch, model));
			const notes = [family.notes, variant?.notes].filter((note) => typeof note === "string" && note !== "").join(" ");
			return {
				family,
				wires: variant?.wires === void 0 ? family.wires : {
					...family.wires,
					...variant.wires
				},
				vendorDefault: variant?.vendorDefault ?? family.vendorDefault,
				canDisable: family.canDisable,
				toggleOnly: family.toggleOnly,
				confidence: family.confidence,
				notes: notes === "" ? void 0 : notes
			};
		}
		/** The levels a family/variant actually offers, in slider order. */
		function wireLevelsOf(wires) {
			return WIRE_LEVELS.filter((level) => wires[level] !== void 0);
		}
		/**
		* The `reasoningEfforts` shape the llm-pi-ai user layer takes:
		* `Partial<Record<WireLevel, string | null>>` — wire spelling per supported
		* level, `off: null` when the family can disable thinking (null = the host's
		* "no wire value, strip the param" convention), absent for unsupported levels.
		* Toggle-only families produce an empty map (there is nothing to write).
		*/
		function reasoningEffortsOf(tier) {
			if (tier.toggleOnly) return {};
			const out = {};
			for (const level of WIRE_LEVELS) {
				const wire = tier.wires[level];
				if (wire !== void 0) out[level] = wire;
				else if (level === "off" && tier.canDisable) out.off = null;
			}
			return out;
		}
		/**
		* The ladder to write for one model line — the shared brain behind the model
		* card's 「按建议自动设置」 button and the one-click sync.
		*
		* Refusals are explicit rather than silently empty: an unknown family, a
		* low-confidence family (never auto-writes, per the data policy), a toggle-only
		* family (nothing but on/off exists) and an effort-less family (MiMo) each get
		* their own reason so the UI can say WHY instead of showing a dead button.
		*/
		function suggestedEffortsFor(provider, model) {
			const tier = resolveTier(provider, model);
			if (tier === void 0) return {
				ok: false,
				reason: "unrecognized"
			};
			if (tier.confidence === "low") return {
				ok: false,
				reason: "low-confidence",
				tier
			};
			if (tier.toggleOnly) return {
				ok: false,
				reason: "toggle-only",
				tier
			};
			const table = reasoningEffortsOf(tier);
			const levels = wireLevelsOf(tier.wires);
			if (levels.length === 0) return {
				ok: false,
				reason: "no-effort",
				tier
			};
			return {
				ok: true,
				tier,
				table,
				levels
			};
		}
		/** The display list for a family row (catalog coverage panel, sync header). */
		function familyLevelList(family) {
			const levels = wireLevelsOf(family.wires);
			if (family.toggleOnly) return {
				kind: "toggle",
				levels
			};
			if (levels.length === 0) return {
				kind: "none",
				levels
			};
			return {
				kind: "levels",
				levels
			};
		}
		//#endregion
		//#region src/client/effort-sync.ts
		/**
		* One-click effort sync (N3 / 4.10.0) — pure planning logic, no DOM, no I/O.
		*
		* Given the third-party model list and the current `llm-pi-ai` user layer, it
		* produces a preview of per-model writes and the mutate ops that would apply
		* them. The write-back itself lives in the settings UI and only goes through
		* the existing `piAiScope`; this module never touches the host.
		*
		* Safety rules baked into the plan (checklist N3):
		* - never overwrite a model that already declares `reasoningEfforts` unless the
		*   caller passes `overwrite:true`;
		* - an overwrite never WIDENS a model's level set: a declared table is the only
		*   per-model statement of which host levels that model accepts, so the family
		*   ladder is narrowed to the declared keys (4.13.2 — a family ladder says what
		*   the vendor family supports, not what one model accepts; DeepSeek-V4.1-Flash
		*   takes off/low/high/xhigh while the V4 family table carries all seven);
		* - never touch the official DeepSeek route (host-managed);
		* - skip unrecognized / low-confidence / wire-less families.
		*/
		/** Providers whose model directory is owned by an official adapter — writes get clobbered upstream. */
		const HOST_MANAGED_PROVIDERS = ["deepseek-official", "llm-deepseek"];
		function isHostManaged(provider) {
			return HOST_MANAGED_PROVIDERS.some((id) => id.toLowerCase() === provider.toLowerCase());
		}
		/** The user-layer `models` array of one provider, defensively. */
		function modelsArray(providers, provider) {
			const profile = providers[provider];
			if (typeof profile !== "object" || profile === null) return [];
			const models = profile.models;
			return Array.isArray(models) ? models.filter((m) => typeof m === "object" && m !== null && !Array.isArray(m)) : [];
		}
		/** Whether a value looks like a declared `reasoningEfforts` table. */
		function isDeclaredTable(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		/**
		* The family ladder narrowed to the levels the model already declares.
		*
		* A declared table carries the level KEYS the user's route accepts; the family
		* ladder only knows the vendor family's full set. Writing the family set over a
		* narrower declaration would put levels the model cannot take into the very
		* config that defines its available tiers — the reported 4.1-Flash symptom
		* (declared off/low/high/xhigh, family table lists all seven). Wire spellings
		* still come from the catalog, so a misspelled declared level is corrected.
		*/
		function narrowToDeclared(ladder, declared) {
			const out = {};
			for (const level of Object.keys(ladder)) if (Object.hasOwn(declared, level)) out[level] = ladder[level];
			return out;
		}
		/** Build the per-model sync preview. */
		function planSync(input) {
			return input.models.map(({ provider, model }) => {
				if (isHostManaged(provider)) return {
					provider,
					model,
					modelIndex: -1,
					family: void 0,
					current: void 0,
					next: void 0,
					skip: "host-managed"
				};
				const models = modelsArray(input.providers, provider);
				const modelIndex = models.findIndex((entry) => entry["id"] === model);
				const declared = modelIndex >= 0 ? models[modelIndex]?.["reasoningEfforts"] : void 0;
				const current = isDeclaredTable(declared) ? declared : void 0;
				const suggestion = suggestedEffortsFor(provider, model);
				if (!suggestion.ok) return {
					provider,
					model,
					modelIndex,
					family: suggestion.tier?.family.label,
					current,
					next: void 0,
					skip: suggestion.reason === "unrecognized" ? "unrecognized" : suggestion.reason === "low-confidence" ? "low-confidence" : "no-wire"
				};
				const base = {
					provider,
					model,
					modelIndex,
					family: suggestion.tier.family.label,
					current
				};
				if (current !== void 0 && !input.overwrite) return {
					...base,
					next: void 0,
					skip: "declared"
				};
				const next = current === void 0 ? suggestion.table : narrowToDeclared(suggestion.table, current);
				if (Object.keys(next).length === 0) return {
					...base,
					next: void 0,
					skip: "no-wire"
				};
				return {
					...base,
					next
				};
			});
		}
		/**
		* Group the writable rows into per-provider mutate batches. A provider with no
		* writable rows produces no batch, so an all-skip plan returns [] (the caller
		* must not fire a no-op write).
		*/
		function opsOf(plan) {
			const byProvider = /* @__PURE__ */ new Map();
			for (const row of plan) {
				if (row.next === void 0 || row.skip !== void 0 || row.modelIndex < 0) continue;
				const ops = byProvider.get(row.provider) ?? [];
				ops.push({
					path: [
						"providers",
						row.provider,
						"models",
						String(row.modelIndex),
						"reasoningEfforts"
					],
					op: "set",
					value: row.next
				});
				byProvider.set(row.provider, ops);
			}
			return [...byProvider.entries()].map(([provider, ops]) => ({
				provider,
				ops
			}));
		}
		//#endregion
		//#region src/client/effort-sync-ui.tsx
		/**
		* One-click effort-tier sync section (N3 / 4.10.0).
		*
		* Renders the catalog-driven preview and applies it through the plugin's
		* existing `llm-pi-ai` settings scope ONLY — the same read/write channel the
		* model capability card already uses. Never writes the official DeepSeek route,
		* never overwrites a user's own declaration unless the overwrite box is ticked.
		*
		* The heavy lifting (what to write, what to skip, batching) lives in the pure
		* `effort-sync` module and is unit-tested; this component is presentation plus
		* the per-batch write with error capture and a read-back self-check.
		*/
		const CATALOG_DATE = CATALOG_RETRIEVED;
		/** The user-layer providers map from a pi-ai snapshot (mirrors the card helper). */
		function providersOf$2(snapshot) {
			const user = snapshot?.user ?? snapshot?.value;
			if (typeof user !== "object" || user === null || Array.isArray(user)) return {};
			const providers = user.providers;
			return typeof providers === "object" && providers !== null && !Array.isArray(providers) ? providers : {};
		}
		/** Flatten providers into the {provider, model} pairs the planner consumes. */
		function modelPairs(providers) {
			const out = [];
			for (const [provider, profile] of Object.entries(providers)) {
				const models = profile?.models;
				if (!Array.isArray(models)) continue;
				for (const model of models) if (typeof model === "object" && model !== null && typeof model.id === "string") out.push({
					provider,
					model: model.id
				});
			}
			return out;
		}
		const sectionStyle$2 = {
			marginTop: "14px",
			display: "flex",
			flexDirection: "column",
			gap: "6px"
		};
		const titleStyle$1 = {
			fontSize: "13px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)"
		};
		const hintStyle$3 = {
			fontSize: "11px",
			color: "var(--dsw-alias-label-tertiary)",
			margin: 0
		};
		const rowStyle$2 = {
			display: "flex",
			gap: "8px",
			fontSize: "11px",
			alignItems: "baseline",
			padding: "2px 0"
		};
		const writeBtnStyle = {
			alignSelf: "flex-start",
			padding: "4px 10px",
			borderRadius: "6px",
			border: "1px solid var(--dsw-alias-border-l2)",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-primary)",
			fontSize: "12px",
			cursor: "pointer"
		};
		const okStyle = {
			fontSize: "11px",
			color: "var(--dsw-alias-state-success-primary, #2e9e5b)",
			margin: 0
		};
		const errStyle$1 = {
			fontSize: "11px",
			color: "var(--dsw-alias-state-error-primary)",
			margin: 0
		};
		/** The "what the catalog knows" grid: one row per vendor family. */
		const catalogStyle = {
			display: "grid",
			gridTemplateColumns: "repeat(auto-fill, minmax(190px, 1fr))",
			gap: "2px 12px",
			fontSize: "11px",
			padding: "4px 8px",
			border: "1px solid var(--dsw-alias-border-l1)",
			borderRadius: "6px"
		};
		const catalogRowStyle = {
			display: "flex",
			gap: "6px",
			alignItems: "baseline",
			minWidth: 0
		};
		const catalogNameStyle = {
			flex: "0 0 auto",
			color: "var(--dsw-alias-label-secondary)",
			maxWidth: "110px",
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap"
		};
		const catalogLevelsStyle = {
			flex: "1 1 auto",
			minWidth: 0,
			overflow: "hidden",
			textOverflow: "ellipsis",
			whiteSpace: "nowrap",
			fontFamily: "var(--ds-font-family-code, monospace)",
			color: "var(--dsw-alias-label-primary)"
		};
		const catalogUnknownStyle = {
			...catalogLevelsStyle,
			fontFamily: "inherit",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const SKIP_KEYS = {
			declared: "skip.declared",
			"host-managed": "skip.host-managed",
			unrecognized: "skip.unrecognized",
			"low-confidence": "skip.low-confidence",
			"no-wire": "skip.no-wire"
		};
		function describeNext(row) {
			if (row.next !== void 0) return Object.keys(row.next).join("/");
			if (row.skip !== void 0) return row.skip;
			return "";
		}
		function EffortSyncSection(props) {
			const { scope, t, readonly } = props;
			const subscribe = (0, react.useCallback)((listener) => scope.subscribe(listener), [scope]);
			const getSnapshot = (0, react.useCallback)(() => scope.getSnapshot(), [scope]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot);
			const [overwrite, setOverwrite] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			const [status, setStatus] = (0, react.useState)({ kind: "idle" });
			const providers = snapshot.status === "ready" ? providersOf$2(snapshot) : {};
			const models = (0, react.useMemo)(() => modelPairs(providers), [providers]);
			const plan = (0, react.useMemo)(() => planSync({
				models,
				providers,
				overwrite
			}), [
				models,
				providers,
				overwrite
			]);
			const writable = plan.filter((row) => row.next !== void 0 && row.skip === void 0);
			const runSync = () => {
				const batches = opsOf(plan);
				if (batches.length === 0) {
					setStatus({ kind: "empty" });
					return;
				}
				setBusy(true);
				setStatus({ kind: "idle" });
				const failures = [];
				const applyOne = (batch) => {
					if (typeof scope.mutate === "function") return scope.mutate(batch.ops.map((op) => ({
						path: op.path,
						op: op.op,
						value: op.value
					})));
					const next = structuredClone(providers);
					for (const op of batch.ops) {
						const [p, , , idx] = op.path;
						const entry = next[p]?.models?.[Number(idx)];
						if (entry !== void 0) entry.reasoningEfforts = op.value;
					}
					return scope.set("providers", next);
				};
				const run = async () => {
					for (const batch of batches) try {
						if (!await applyOne(batch)) failures.push(batch.provider);
					} catch {
						failures.push(batch.provider);
					}
					const after = providersOf$2(scope.getSnapshot());
					const first = writable[0];
					const stillMissing = first !== void 0 && (after[first.provider]?.models ?? []).some((m) => typeof m === "object" && m !== null && m.id === first.model && m.reasoningEfforts === void 0);
					setBusy(false);
					if (failures.length > 0 || stillMissing) setStatus({
						kind: "error",
						message: failures.join(", ")
					});
					else setStatus({ kind: "ok" });
				};
				run();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				style: sectionStyle$2,
				"aria-label": t("sync.title"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						style: titleStyle$1,
						children: t("sync.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$3,
						children: t("sync.note").replace("%d", CATALOG_DATE)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: {
							...hintStyle$3,
							marginTop: "4px"
						},
						children: t("sync.catalog").replace("%d", String(EFFORT_TIER_FAMILIES.length))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: catalogStyle,
						"aria-label": t("sync.catalog.levels"),
						children: EFFORT_TIER_FAMILIES.map((family) => {
							const shape = familyLevelList(family);
							const levels = shape.kind === "levels" ? shape.levels.join("/") : t(shape.kind === "toggle" ? "sync.catalog.toggle" : "sync.catalog.none");
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
								style: catalogRowStyle,
								title: `${family.notes ?? ""}${family.notes ? "\n" : ""}${family.source.url}`,
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: catalogNameStyle,
									children: family.label
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: shape.kind === "levels" ? catalogLevelsStyle : catalogUnknownStyle,
									children: levels
								})]
							}, family.id);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							maxHeight: "220px",
							overflowY: "auto",
							border: "1px solid var(--dsw-alias-border-l1)",
							borderRadius: "6px",
							padding: "4px 8px"
						},
						children: plan.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: rowStyle$2,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
									style: {
										flex: "1 1 auto",
										overflow: "hidden",
										textOverflow: "ellipsis",
										whiteSpace: "nowrap"
									},
									children: [
										row.provider,
										"/",
										row.model
									]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: { color: "var(--dsw-alias-label-secondary)" },
									children: row.family ?? t("model.panel.familyUnknown")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: { color: row.skip !== void 0 ? "var(--dsw-alias-label-tertiary)" : "var(--dsw-alias-label-primary)" },
									children: row.skip !== void 0 ? t(SKIP_KEYS[row.skip]) : describeNext(row)
								})
							]
						}, `${row.provider}:${row.model}`))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						style: {
							display: "flex",
							gap: "6px",
							alignItems: "center",
							fontSize: "12px"
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "checkbox",
							checked: overwrite,
							disabled: readonly || busy,
							onChange: (e) => {
								setOverwrite(e.target.checked);
							}
						}), t("sync.overwrite")]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						style: writeBtnStyle,
						disabled: readonly || busy || writable.length === 0,
						onClick: runSync,
						children: [
							t("sync.run"),
							" (",
							writable.length,
							")"
						]
					}),
					status.kind === "ok" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: okStyle,
						children: t("sync.done")
					}),
					status.kind === "empty" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$3,
						children: t("sync.empty")
					}),
					status.kind === "error" && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						style: errStyle$1,
						role: "status",
						children: [
							"⚠ ",
							t("sync.error"),
							status.message ? `: ${status.message}` : ""
						]
					})
				]
			});
		}
		//#endregion
		//#region src/client/sampling-ui.tsx
		/**
		* Per-model sampling overrides for the taken-over `openai-completions`
		* transport — the missing UI half of `llm-openai-completions.sampling`.
		*
		* Why this block exists: the transport has carried a `sampling` table since
		* 0.4.14 (`temperature` / `topP` / `topK` / `minP`, later
		* `repetitionPenalty` / `presencePenalty`), but the only way to fill it was
		* hand-editing `cordis.patch.yml`. The measured failure that motivated the
		* table (a quantized vLLM endpoint collapsing to a few characters on any
		* `temperature > 0`) is exactly the case a user must be able to fix from the
		* settings card, next to the model it affects.
		*
		* Two rules, both inherited from the transport contract:
		*
		* 1. **`0` is a value.** `temperature: 0` (greedy) and `top_k: 0` /
		*    `min_p: 0` are meaningful, so an empty input means "do not send" and a
		*    literal `0` must survive the round trip. Every parse is
		*    `raw === '' → unset`, never truthiness.
		* 2. **Only taken-over routes are affected.** The transport injects sampling
		*    inside its own dispatch, so the block renders disabled with the reason
		*    spelled out when the route is not taken over.
		*
		* `topK` / `minP` / the two repeat penalties are dropped per wire face by the
		* transport itself (`openai-responses` carries none of them,
		* `anthropic-messages` no `min_p` and no repeat penalties), so this UI writes
		* the value and the transport decides; the hint says so. The repeat penalties
		* are a baseline / floor: the guard only raises them, and a preset must not
		* wipe them.
		* @module dsh-thinking-levels/client/sampling-ui
		*/
		/** The six knobs, in display order. */
		const SAMPLING_KEYS = [
			"temperature",
			"topP",
			"topK",
			"minP",
			"repetitionPenalty",
			"presencePenalty"
		];
		/** Locale keys for the six knob labels. */
		const LABEL_KEYS = {
			temperature: "card.sampling.temperature",
			topP: "card.sampling.topP",
			topK: "card.sampling.topK",
			minP: "card.sampling.minP",
			repetitionPenalty: "card.sampling.repetitionPenalty",
			presencePenalty: "card.sampling.presencePenalty"
		};
		/** Accepted range per knob — mirrors the transport's own schema bounds. */
		const BOUNDS = {
			temperature: {
				min: 0,
				max: 2,
				integer: false
			},
			topP: {
				min: 0,
				max: 1,
				integer: false
			},
			topK: {
				min: 0,
				max: 1e3,
				integer: true
			},
			minP: {
				min: 0,
				max: 1,
				integer: false
			},
			repetitionPenalty: {
				min: 1,
				max: 2,
				integer: false
			},
			presencePenalty: {
				min: 0,
				max: 2,
				integer: false
			}
		};
		/**
		* Read the transport's `sampling` table, dropping anything that is not a
		* finite number. An unknown key set is impossible (the schema rejects it), but
		* a partially hand-edited row is not, so every value is re-validated here.
		* @param section - the `llm-openai-completions` section snapshot value.
		* @returns the surviving table, keyed by `provider/model` or `provider`.
		*/
		function samplingOf(section) {
			const raw = section.sampling;
			if (typeof raw !== "object" || raw === null || Array.isArray(raw)) return {};
			const out = {};
			for (const [key, value] of Object.entries(raw)) {
				const entry = numericEntry(value);
				if (entry !== void 0) out[key] = entry;
			}
			return out;
		}
		/** Copy only the knobs holding a real number (a stray `null` is "unset"). */
		function numericEntry(value) {
			if (typeof value !== "object" || value === null || Array.isArray(value)) return void 0;
			const source = value;
			const next = {};
			let found = false;
			for (const key of SAMPLING_KEYS) {
				const raw = source[key];
				if (typeof raw === "number" && Number.isFinite(raw)) {
					next[key] = raw;
					found = true;
				}
			}
			return found ? next : void 0;
		}
		/**
		* Resolve one model line's effective configuration: the exact
		* `provider/model` key wins, then the provider-wide key — the same two-step
		* the transport performs at dispatch time, so the card shows what will ship.
		* @param table - the parsed `sampling` table.
		* @param providerId - route id, e.g. `local-35`.
		* @param modelId - model id, e.g. `Qwen4-35B-A3B`.
		* @returns the exact entry (undefined when the line has none) and the
		*   provider-level fallback the line inherits (undefined when absent).
		*/
		function resolveSamplingEntry(table, providerId, modelId) {
			const entry = table[`${providerId}/${modelId}`];
			const inherited = table[providerId];
			return {
				...entry === void 0 ? {} : { entry },
				...inherited === void 0 ? {} : { inherited }
			};
		}
		/**
		* Parse one input's raw text into a knob value.
		* @param key - which knob (bounds + integer rule).
		* @param raw - the trimmed input text.
		* @returns `{ ok: true, value }` with `value: undefined` for the empty input
		*   (clear), or `{ ok: false }` when the text is not an in-range number.
		*/
		function parseSamplingValue(key, raw) {
			const text = raw.trim();
			if (text === "") return {
				ok: true,
				value: void 0
			};
			const value = Number(text);
			const bounds = BOUNDS[key];
			if (!Number.isFinite(value)) return { ok: false };
			if (bounds.integer && !Number.isInteger(value)) return { ok: false };
			if (value < bounds.min || value > bounds.max) return { ok: false };
			return {
				ok: true,
				value
			};
		}
		/** Write one parsed value into a copy of the entry (undefined deletes the knob). */
		function withValue(entry, key, value) {
			const next = { ...entry };
			if (value === void 0) delete next[key];
			else next[key] = value;
			return next;
		}
		/** Whether an entry still holds at least one knob (empty → the key is dropped). */
		function isEmpty(entry) {
			return SAMPLING_KEYS.every((key) => entry[key] === void 0);
		}
		const fieldLabelStyle$1 = {
			margin: 0,
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const hintStyle$2 = {
			margin: "6px 0 0",
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const controlStyle$1 = {
			background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.12))",
			color: "var(--dsw-alias-label-primary, inherit)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "6px",
			padding: "3px 8px",
			fontSize: "12px",
			lineHeight: "18px"
		};
		const errorStyle = {
			margin: 0,
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-danger, #e5484d)"
		};
		/** Two one-click presets measured against the known-bad endpoint (README §sampling). */
		const PRESETS$1 = [{
			key: "card.sampling.presetGreedy",
			entry: { temperature: 0 }
		}, {
			key: "card.sampling.presetMinP",
			entry: {
				temperature: .7,
				minP: .05
			}
		}];
		/**
		* The sampling editor for one model line.
		* @param props - the model's route id, resolved values, write fence, copy, and
		*   the commit callback (undefined = clear the line's entry).
		* @returns the sampling block.
		*/
		function SamplingSection(props) {
			const { entry, inherited, active, readonly, t, onCommit } = props;
			const [edits, setEdits] = (0, react.useState)({});
			const [errors, setErrors] = (0, react.useState)({});
			const disabled = readonly || !active;
			const current = entry ?? {};
			/** Display text for one knob: the local edit, else the committed value. */
			const displayOf = (key) => {
				const edit = edits[key];
				if (edit !== void 0) return edit;
				const value = current[key];
				return value === void 0 ? "" : String(value);
			};
			/** Commit one knob (blur / Enter); an empty box clears it. */
			const commit = (key) => {
				if (disabled) return;
				const parsed = parseSamplingValue(key, displayOf(key));
				if (!parsed.ok) {
					setErrors((state) => ({
						...state,
						[key]: t("card.sampling.invalid")
					}));
					return;
				}
				setErrors((state) => {
					const next = { ...state };
					delete next[key];
					return next;
				});
				setEdits((state) => {
					const next = { ...state };
					delete next[key];
					return next;
				});
				const next = withValue(current, key, parsed.value);
				onCommit(isEmpty(next) ? void 0 : next);
			};
			/**
			* Write one preset. Presets replace only temperature / minP: a configured
			* repeat-penalty baseline is preserved, so clicking "greedy" or "keep
			* sampling" never silently wipes the anti-loop floor.
			*/
			const applyPreset = (preset) => {
				if (disabled) return;
				const next = { ...preset };
				if (current.repetitionPenalty !== void 0) next.repetitionPenalty = current.repetitionPenalty;
				if (current.presencePenalty !== void 0) next.presencePenalty = current.presencePenalty;
				setEdits({});
				setErrors({});
				onCommit(next);
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: { marginTop: "10px" },
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: fieldLabelStyle$1,
						children: t("card.sampling.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: "10px",
							flexWrap: "wrap",
							alignItems: "flex-end",
							margin: "4px 0 0"
						},
						children: [SAMPLING_KEYS.map((key) => {
							const bounds = BOUNDS[key];
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
								style: {
									display: "flex",
									flexDirection: "column",
									gap: "3px"
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									style: fieldLabelStyle$1,
									children: t(LABEL_KEYS[key])
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									type: "text",
									inputMode: "decimal",
									value: displayOf(key),
									disabled,
									placeholder: inherited?.[key] === void 0 ? t("card.sampling.placeholder") : String(inherited[key]),
									title: `${bounds.min}–${bounds.max}`,
									style: {
										...controlStyle$1,
										width: "84px"
									},
									onChange: (event) => {
										const value = event.currentTarget.value;
										setEdits((state) => ({
											...state,
											[key]: value
										}));
									},
									onBlur: () => commit(key),
									onKeyDown: (event) => {
										if (event.key === "Enter") event.currentTarget.blur();
									}
								})]
							}, key);
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled,
							onClick: () => {
								setEdits({});
								setErrors({});
								onCommit(void 0);
							},
							style: {
								...controlStyle$1,
								cursor: disabled ? "default" : "pointer",
								opacity: disabled ? .5 : 1
							},
							children: t("card.sampling.clear")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							gap: "8px",
							flexWrap: "wrap",
							marginTop: "6px"
						},
						children: PRESETS$1.map((preset) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled,
							onClick: () => applyPreset(preset.entry),
							style: {
								...controlStyle$1,
								padding: "2px 8px",
								cursor: disabled ? "default" : "pointer",
								opacity: disabled ? .5 : 1
							},
							children: t(preset.key)
						}, preset.key))
					}),
					SAMPLING_KEYS.some((key) => errors[key] !== void 0) ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: {
							...errorStyle,
							marginTop: "6px"
						},
						children: t("card.sampling.invalid")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$2,
						children: active ? t("card.sampling.hint") : t("card.sampling.inactive")
					}),
					active && inherited !== void 0 && entry === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$2,
						children: t("card.sampling.inherited")
					}) : null
				]
			});
		}
		//#endregion
		//#region src/client/compaction-policy.ts
		const RATIO_OK = (v) => Number.isFinite(v) && v > 0 && v < 1;
		/** Read the live `modelPolicies` array from a compaction snapshot user layer. */
		function modelPoliciesOf(snapshot) {
			const user = snapshot?.user ?? snapshot?.value;
			if (typeof user !== "object" || user === null) return void 0;
			const policies = user.modelPolicies;
			if (!Array.isArray(policies)) return void 0;
			return policies.filter((p) => typeof p === "object" && p !== null && !Array.isArray(p));
		}
		/** The host defaults, read defensively (0.8 / 0.16 per findings §五). */
		function globalRatios(snapshot) {
			const user = snapshot?.user ?? snapshot?.value;
			return {
				thresholdRatio: typeof user?.thresholdRatio === "number" ? user.thresholdRatio : .8,
				retainRatio: typeof user?.retainRatio === "number" ? user.retainRatio : .16
			};
		}
		/**
		* Build the mutate ops for the edited models. Only models present in `drafts`
		* with at least one valid change emit ops; untouched models never appear.
		* @param drafts keyed by `provider/model`.
		*/
		function planCompactionPolicies(models, current, drafts, defaults) {
			if (current === void 0) return {
				unavailable: true,
				errors: [],
				ops: []
			};
			const base = current.map((entry) => ({ ...entry }));
			const errors = [];
			const ops = [];
			const modelIndex = new Map(models.map((m, i) => [`${m.provider}/${m.model}`, i]));
			for (const [key, draft] of Object.entries(drafts)) {
				if (draft.thresholdRatio === void 0 && draft.retainRatio === void 0) continue;
				const [provider, model] = key.split("/");
				if (provider === void 0 || model === void 0 || !modelIndex.has(key)) {
					errors.push(`${key}: model not in list`);
					continue;
				}
				const idx = base.findIndex((entry) => entry.provider === provider && entry.model === model);
				const existing = idx >= 0 ? base[idx] : void 0;
				const nextThreshold = draft.thresholdRatio ?? existing?.thresholdRatio ?? defaults.thresholdRatio;
				const nextRetain = draft.retainRatio ?? existing?.retainRatio ?? defaults.retainRatio;
				if (draft.thresholdRatio !== void 0 && !RATIO_OK(draft.thresholdRatio)) {
					errors.push(`${key}: thresholdRatio must be between 0 and 1`);
					continue;
				}
				if (draft.retainRatio !== void 0 && !RATIO_OK(draft.retainRatio)) {
					errors.push(`${key}: retainRatio must be between 0 and 1`);
					continue;
				}
				if (!(nextRetain < nextThreshold)) {
					errors.push(`${key}: retainRatio must be below thresholdRatio`);
					continue;
				}
				if (idx >= 0) {
					const target = base[idx];
					if (draft.thresholdRatio !== void 0 && draft.thresholdRatio !== target.thresholdRatio) {
						ops.push({
							path: [
								"modelPolicies",
								String(idx),
								"thresholdRatio"
							],
							op: "set",
							value: draft.thresholdRatio
						});
						target.thresholdRatio = draft.thresholdRatio;
					}
					if (draft.retainRatio !== void 0 && draft.retainRatio !== target.retainRatio) {
						ops.push({
							path: [
								"modelPolicies",
								String(idx),
								"retainRatio"
							],
							op: "set",
							value: draft.retainRatio
						});
						target.retainRatio = draft.retainRatio;
					}
				} else {
					const appendIndex = base.length;
					ops.push({
						path: [
							"modelPolicies",
							String(appendIndex),
							"provider"
						],
						op: "set",
						value: provider
					});
					ops.push({
						path: [
							"modelPolicies",
							String(appendIndex),
							"model"
						],
						op: "set",
						value: model
					});
					ops.push({
						path: [
							"modelPolicies",
							String(appendIndex),
							"thresholdRatio"
						],
						op: "set",
						value: nextThreshold
					});
					ops.push({
						path: [
							"modelPolicies",
							String(appendIndex),
							"retainRatio"
						],
						op: "set",
						value: nextRetain
					});
					base.push({
						provider,
						model,
						thresholdRatio: nextThreshold,
						retainRatio: nextRetain
					});
				}
			}
			return {
				errors,
				ops
			};
		}
		//#endregion
		//#region src/client/compaction-policy-ui.tsx
		/**
		* Per-model compaction threshold editor (N6 / 4.13.0), rendered only when the
		* host's `dsh-compaction-basic` config actually exposes a `modelPolicies` array.
		*
		* Two ratio inputs per model (trigger / retain) plus a reset; writes go through
		* the compaction scope's mutate ops ONLY for edited models. It never reads or
		* writes the `auto` switch or the global ratios (red line), and never calls the
		* private `compactRegion()` — every rule lives in the tested `compaction-policy`.
		*/
		const sectionStyle$1 = {
			marginTop: "14px",
			display: "flex",
			flexDirection: "column",
			gap: "6px"
		};
		const titleStyle = {
			fontSize: "13px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)"
		};
		const hintStyle$1 = {
			fontSize: "11px",
			color: "var(--dsw-alias-label-tertiary)",
			margin: 0
		};
		const rowStyle$1 = {
			display: "flex",
			gap: "6px",
			alignItems: "center",
			fontSize: "11px"
		};
		const inputStyle = {
			width: "72px",
			padding: "2px 4px",
			borderRadius: "4px",
			border: "1px solid var(--dsw-alias-border-l2)",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-primary)",
			fontVariantNumeric: "tabular-nums"
		};
		const btnStyle = {
			alignSelf: "flex-start",
			padding: "4px 10px",
			borderRadius: "6px",
			border: "1px solid var(--dsw-alias-border-l2)",
			background: "var(--dsw-alias-bg-layer-1)",
			color: "var(--dsw-alias-label-primary)",
			fontSize: "12px",
			cursor: "pointer"
		};
		const errStyle = {
			fontSize: "11px",
			color: "var(--dsw-alias-state-error-primary)",
			margin: 0
		};
		function providersOf$1(snapshot) {
			const user = snapshot?.user ?? snapshot?.value;
			if (typeof user !== "object" || user === null || Array.isArray(user)) return {};
			const providers = user.providers;
			return typeof providers === "object" && providers !== null && !Array.isArray(providers) ? providers : {};
		}
		function modelKeys(providers) {
			const out = [];
			for (const [provider, profile] of Object.entries(providers)) {
				const models = profile?.models;
				if (!Array.isArray(models)) continue;
				for (const m of models) if (typeof m === "object" && m !== null && typeof m.id === "string") out.push({
					provider,
					model: m.id
				});
			}
			return out;
		}
		function CompactionPolicySection(props) {
			const { compactionScope, piAiScope, t, readonly } = props;
			const cSub = (0, react.useCallback)((l) => compactionScope?.subscribe(l) ?? (() => {}), [compactionScope]);
			const cSnap = (0, react.useCallback)(() => compactionScope !== void 0 ? compactionScope.getSnapshot() : void 0, [compactionScope]);
			const compaction = (0, react.useSyncExternalStore)(cSub, cSnap);
			const pSub = (0, react.useCallback)((l) => piAiScope.subscribe(l), [piAiScope]);
			const pSnap = (0, react.useCallback)(() => piAiScope.getSnapshot(), [piAiScope]);
			const piSnap = (0, react.useSyncExternalStore)(pSub, pSnap);
			const [drafts, setDrafts] = (0, react.useState)({});
			const [busy, setBusy] = (0, react.useState)(false);
			const [errors, setErrors] = (0, react.useState)([]);
			const current = compaction && compaction.status === "ready" ? modelPoliciesOf(compaction) : void 0;
			if (compactionScope === void 0 || current === void 0) return null;
			const defaults = globalRatios(compaction);
			const models = piSnap.status === "ready" ? modelKeys(providersOf$1(piSnap)) : [];
			const policyFor = (provider, model) => current.find((p) => p.provider === provider && p.model === model);
			const setDraft = (key, field, raw) => {
				const num = Number(raw);
				setDrafts((cur) => ({
					...cur,
					[key]: {
						...cur[key],
						[field]: Number.isFinite(num) ? num : void 0
					}
				}));
			};
			const apply = () => {
				const result = planCompactionPolicies(models, current, drafts, defaults);
				if (result.unavailable || result.ops.length === 0) {
					setErrors(result.errors);
					return;
				}
				setBusy(true);
				setErrors([]);
				const run = async () => {
					const failures = [];
					try {
						if (typeof compactionScope.mutate === "function") {
							if (!await compactionScope.mutate(result.ops.map((op) => ({
								path: op.path,
								op: op.op,
								value: op.value
							})))) failures.push("mutate");
						} else {
							const next = current.map((p) => ({ ...p }));
							for (const op of result.ops) {
								const [, idx, field] = op.path;
								const i = Number(idx);
								while (next.length <= i) next.push({
									provider: "",
									model: ""
								});
								next[i][field] = op.value;
							}
							if (!await compactionScope.set("modelPolicies", next)) failures.push("set");
						}
					} catch {
						failures.push("write");
					}
					const after = modelPoliciesOf(compactionScope.getSnapshot()) ?? [];
					const firstKey = Object.keys(drafts)[0];
					const [p, m] = firstKey ? firstKey.split("/") : [];
					const draft = firstKey ? drafts[firstKey] : void 0;
					const stillMissing = draft?.thresholdRatio !== void 0 && after.some((x) => x.provider === p && x.model === m && x.thresholdRatio !== draft.thresholdRatio);
					setBusy(false);
					setErrors(failures.length > 0 || stillMissing ? [...failures] : []);
					if (failures.length === 0 && !stillMissing) setDrafts({});
				};
				run();
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				style: sectionStyle$1,
				"aria-label": t("comp.title"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						style: titleStyle,
						children: t("comp.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$1,
						children: t("comp.note").replace("%t", String(defaults.thresholdRatio)).replace("%r", String(defaults.retainRatio))
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						style: {
							display: "flex",
							flexDirection: "column",
							gap: "2px",
							maxHeight: "200px",
							overflowY: "auto",
							border: "1px solid var(--dsw-alias-border-l1)",
							borderRadius: "6px",
							padding: "4px 8px"
						},
						children: models.map(({ provider, model }) => {
							const key = `${provider}/${model}`;
							const existing = policyFor(provider, model);
							const draft = drafts[key] ?? {};
							const thr = draft.thresholdRatio ?? existing?.thresholdRatio ?? defaults.thresholdRatio;
							const ret = draft.retainRatio ?? existing?.retainRatio ?? defaults.retainRatio;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: rowStyle$1,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										style: {
											flex: "1 1 auto",
											overflow: "hidden",
											textOverflow: "ellipsis",
											whiteSpace: "nowrap"
										},
										children: key
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										min: "0",
										max: "1",
										value: thr,
										disabled: readonly || busy,
										"aria-label": t("comp.threshold"),
										placeholder: t("comp.threshold"),
										style: inputStyle,
										onChange: (e) => {
											setDraft(key, "thresholdRatio", e.currentTarget.value);
										}
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
										type: "number",
										step: "0.01",
										min: "0",
										max: "1",
										value: ret,
										disabled: readonly || busy,
										"aria-label": t("comp.retain"),
										placeholder: t("comp.retain"),
										style: inputStyle,
										onChange: (e) => {
											setDraft(key, "retainRatio", e.currentTarget.value);
										}
									})
								]
							}, key);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						style: btnStyle,
						disabled: readonly || busy || Object.keys(drafts).length === 0,
						onClick: apply,
						children: t("comp.apply")
					}),
					errors.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						style: errStyle,
						role: "status",
						children: ["⚠ ", errors.join("; ")]
					})
				]
			});
		}
		//#endregion
		//#region src/client/card.tsx
		/**
		* Thinking-levels settings card — the family settings tab face of the
		* dsh-thinking-levels plugin.
		*
		* The card binds this plugin's entry config through the `configForms` cordis
		* service and renders its fields: the level picker
		* (off / on / minimal / low / medium / high / xhigh / max / auto) plus the
		* scheduler toggles. Every change commits immediately through the scope (no
		* staged form): the decision is read per model request, so a committed change
		* applies to the next request without a restart.
		*
		* Below the scheduler rows, a "model capabilities" block edits the
		* `llm-pi-ai` namespace directly (read + write through the same settings
		* transport), borrowing dsh-thinking-effort's presentation: providers group
		* their models, each model row shows capability badges and expands into a
		* per-level editor where a level is ticked and its gateway wire value entered
		* (e.g. `high` → `ultra`); `off` left empty means "do not send". A search box
		* filters models and one-click presets apply official/generic level sets to
		* every thinking model.
		*
		* Kept dependency-free beyond react: the scopes are subscribed with
		* `useSyncExternalStore`, and the controls are plain HTML so the client bundle
		* needs no CSS modules and no primitives value import.
		*/
		/** The user-facing levels, in picker order: eight standard levels plus the auto scheduler sentinel. */
		const EFFORT_OPTIONS = [
			"off",
			"on",
			"minimal",
			"low",
			"medium",
			"high",
			"xhigh",
			"max",
			"auto"
		];
		/** Subagent tier choices: the effort levels plus the `inherit` default (N5). */
		const SUBAGENT_OPTIONS = ["inherit", ...EFFORT_OPTIONS];
		/** 计价兜底档，in picker order：缺省 estimate（典型价估算，未校准仅供参考）。 */
		const PRICING_OPTIONS = [
			"estimate",
			"cn",
			"global",
			"custom",
			"off"
		];
		/**
		* The levels the capability editor offers. This is the llm-pi-ai
		* `reasoningEfforts` table-key space — pi-ai's fixed seven levels (schema
		* rejects any other key). `on` (the enable-thinking toggle) is a selector /
		* injection-level concept, expressed here by the `off` + `high` pair
		* (enable_thinking false/true), so it has no table key of its own.
		*/
		const CAPABILITY_LEVELS = [
			"off",
			"minimal",
			"low",
			"medium",
			"high",
			"xhigh",
			"max"
		];
		/** One-click presets, mirroring dsh-thinking-effort: official DeepSeek style and a generic set. */
		const PRESETS = [{
			key: "official",
			levels: {
				off: null,
				high: "high",
				max: "max"
			}
		}, {
			key: "generic",
			levels: {
				off: null,
				low: "low",
				medium: "medium",
				high: "high"
			}
		}];
		/** The wire thinking formats offered (llm-pi-ai's nameable set, incl. qwen-chat-template). */
		const THINKING_FORMATS = [
			"openai",
			"deepseek",
			"openrouter",
			"together",
			"zai",
			"qwen",
			"qwen-chat-template",
			"string-thinking",
			"ant-ling"
		];
		const rowStyle = {
			display: "flex",
			alignItems: "center",
			justifyContent: "space-between",
			gap: "12px",
			padding: "6px 0",
			fontSize: "13px",
			lineHeight: "20px"
		};
		const labelStyle = {
			margin: 0,
			color: "var(--dsw-alias-label-primary)"
		};
		/** Native form controls (the select's dropdown popup) follow the root
		* `color-scheme`, which the host's ThemePresenter writes on every theme change
		* (`ui-layout/theme-presenter.ts`) since 0.1.0-rc.8. Never freeze a scheme here:
		* a value computed once at bundle eval goes stale on the first theme or skin
		* switch and repaints the popup in the wrong palette. */
		const controlStyle = {
			background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.12))",
			color: "var(--dsw-alias-label-primary, inherit)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "4px",
			padding: "3px 8px",
			fontSize: "13px"
		};
		const sectionStyle = {
			marginTop: "14px",
			paddingTop: "12px",
			borderTop: "1px solid var(--dsw-alias-border-l2)"
		};
		const fieldStyle = {
			display: "flex",
			flexDirection: "column",
			gap: "4px"
		};
		const fieldLabelStyle = {
			margin: 0,
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const hintStyle = {
			margin: "6px 0 0",
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		/** Provider group shell: an outlined row grouping its models. */
		const providerStyle = {
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "8px",
			margin: "8px 0 0",
			overflow: "hidden"
		};
		const providerHeadStyle = {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			padding: "7px 10px",
			background: "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.06))"
		};
		const providerNameStyle = {
			margin: 0,
			flex: "1 1 auto",
			minWidth: 0,
			fontFamily: "var(--ds-font-family-code, monospace)",
			fontSize: "12px",
			lineHeight: "18px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)",
			overflowWrap: "anywhere"
		};
		const providerBadgeStyle = {
			margin: 0,
			fontSize: "10px",
			lineHeight: "16px",
			color: "var(--dsw-alias-label-tertiary)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "4px",
			padding: "0 5px",
			whiteSpace: "nowrap"
		};
		const iconButtonStyle = {
			background: "none",
			border: "none",
			color: "var(--dsw-alias-label-tertiary)",
			cursor: "pointer",
			padding: "2px 4px",
			display: "inline-flex",
			alignItems: "center"
		};
		/** One model row inside a provider group. */
		const modelRowStyle = {
			display: "flex",
			alignItems: "center",
			gap: "8px",
			padding: "7px 10px",
			borderTop: "1px solid var(--dsw-alias-border-l2)"
		};
		const modelIdStyle = {
			margin: 0,
			flex: "1 1 auto",
			minWidth: 0,
			fontFamily: "var(--ds-font-family-code, monospace)",
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-secondary)",
			overflowWrap: "anywhere"
		};
		/** Capability badge chips (text / image / context). */
		const badgeStyle = {
			fontSize: "10px",
			lineHeight: "16px",
			color: "var(--dsw-alias-label-tertiary)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "4px",
			padding: "0 5px",
			whiteSpace: "nowrap"
		};
		/** The per-level editor grid: one row per level with a toggle, a label and a wire input. */
		const levelRowStyle = {
			display: "grid",
			gridTemplateColumns: "auto 92px minmax(0, 1fr)",
			alignItems: "center",
			gap: "8px",
			padding: "4px 0",
			fontSize: "13px"
		};
		const levelNameStyle = {
			margin: 0,
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-secondary)"
		};
		const wireInputStyle = {
			background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.12))",
			color: "var(--dsw-alias-label-primary)",
			border: "1px solid var(--dsw-alias-border-l2)",
			borderRadius: "4px",
			padding: "3px 8px",
			fontSize: "12px",
			width: "100%",
			boxSizing: "border-box"
		};
		/** A row's `reasoningEfforts` as stored in the user layer. */
		function effortsOf(model) {
			const value = model["reasoningEfforts"];
			if (value === false) return false;
			if (typeof value === "object" && value !== null && !Array.isArray(value)) return value;
		}
		/**
		* Build a `reasoningEfforts` table from a level→wire draft. `off` maps to
		* `null` (omit the reasoning option → enable_thinking false) unless the user
		* typed a wire value; every other ticked level keeps its typed wire value.
		* pi-ai rejects a table offering nothing beyond `off`, so a selection of only
		* `off` falls back to the default `high` level.
		*/
		function effortTableOf(draft) {
			const table = {};
			for (const level of CAPABILITY_LEVELS) {
				const wire = draft[level];
				if (wire === void 0 || wire === null) continue;
				const trimmed = typeof wire === "string" ? wire.trim() : "";
				if (level === "off") table[level] = trimmed === "" ? null : trimmed;
				else if (trimmed !== "") table[level] = trimmed;
			}
			if (Object.keys(table).length === 0 || Object.keys(table).every((level) => table[level] === null)) return {
				...table,
				high: "high"
			};
			return table;
		}
		/**
		* Locale key for a suggestion refusal: why the auto-apply button is disabled.
		* Each reason gets its own sentence — "no effort support" and "unrecognized"
		* are different answers and must not collapse into one vague label.
		*/
		function suggestedMissKey(reason) {
			switch (reason) {
				case "unrecognized": return "card.capabilities.suggestedUnrecognized";
				case "low-confidence": return "card.capabilities.suggestedLowConfidence";
				case "toggle-only": return "card.capabilities.suggestedToggle";
				case "no-effort": return "card.capabilities.suggestedNoEffort";
			}
		}
		/** Whether a row declares `compat.supportsReasoningEffort` (the wire sends reasoning_effort). */ function supportsEffortOf(model) {
			const compat = model["compat"];
			if (typeof compat !== "object" || compat === null || Array.isArray(compat)) return false;
			return compat["supportsReasoningEffort"] === true;
		}
		/** Patch one row's `compat` object, merging rather than replacing sibling fields. */
		function patchCompat(row, patch) {
			const compat = typeof row["compat"] === "object" && row["compat"] !== null && !Array.isArray(row["compat"]) ? { ...row["compat"] } : {};
			patch(compat);
			if (Object.keys(compat).length === 0) delete row["compat"];
			else row["compat"] = compat;
		}
		/** The user-layer `providers` value of the llm-pi-ai namespace, when present. */
		function providersOf(snapshot) {
			if (typeof snapshot !== "object" || snapshot === null) return {};
			const user = snapshot.user ?? snapshot.value;
			if (typeof user !== "object" || user === null || Array.isArray(user)) return {};
			const providers = user["providers"];
			return typeof providers === "object" && providers !== null && !Array.isArray(providers) ? providers : {};
		}
		/** Whether a route-level profile declares `compat.supportsDeveloperRole: false`. */
		function developerRoleDisabledOf(profile) {
			if (typeof profile !== "object" || profile === null) return false;
			const compat = profile["compat"];
			if (typeof compat !== "object" || compat === null || Array.isArray(compat)) return false;
			return compat["supportsDeveloperRole"] === false;
		}
		/**
		* Whether the transport currently takes this route over: its master switch on,
		* the route in its manual providers list, AND servable — the route's llm-pi-ai
		* provider profile must carry a provider-level `baseURL`, mirroring the
		* transport-side `isTransportServable` judgment (pi-ai builtin catalog routes
		* and third-party `registerAdapter` routes are NOT servable here). FAIL-CLOSED:
		* without the providers table servability cannot be verified → not taken over.
		*/
		function takeoverActiveOf(section, providerId, providers) {
			if (section.enabled !== true) return false;
			if (!Array.isArray(section.providers) || !section.providers.includes(providerId)) return false;
			if (providers === void 0) return false;
			const profile = providers[providerId];
			return typeof profile === "object" && profile !== null && typeof profile.baseURL === "string" && profile.baseURL.length > 0;
		}
		/**
		* The transport's `extraInputs` dict ('provider/model' → modality list), from
		* its own section. The host llm-pi-ai schema caps a model row's `input` enum
		* at text|image, so video/audio declarations for omni models live here —
		* the taken-over transport unions them into the model's effective input.
		*/
		function extraInputsOf(section) {
			if (typeof section.extraInputs !== "object" || section.extraInputs === null || Array.isArray(section.extraInputs)) return {};
			const out = {};
			for (const [key, value] of Object.entries(section.extraInputs)) if (Array.isArray(value)) out[key] = value.filter((m) => typeof m === "string");
			return out;
		}
		/**
		* One settings write with a single self-heal retry. A false return means the
		* host refused the optimistic lock — and the client has ALREADY completed its
		* recover() (a fresh describe folded into the mirror) by the time resolve
		* lands, so an immediate second attempt carries a fresh revision: the machine
		* equivalent of the user's proven "click it twice" workaround.
		*/
		async function setWithRetry(scope, field, value) {
			if (await scope.set(field, value).catch(() => false)) return {
				ok: true,
				retried: false
			};
			await new Promise((resolve) => setTimeout(resolve, 350));
			return {
				ok: await scope.set(field, value).catch(() => false),
				retried: true
			};
		}
		/** The effective `compat` of an entry: its own `compat` merged over the provider-level `compat`. */
		function compatOf(entry) {
			const base = typeof entry.providerCompat === "object" && entry.providerCompat !== null ? entry.providerCompat : {};
			const own = entry.model["compat"];
			return typeof own === "object" && own !== null && !Array.isArray(own) ? {
				...base,
				...own
			} : base;
		}
		/**
		* Whether this entry's wire protocol takes the model-level
		* openai-completions compat fields (`compat.thinkingFormat`,
		* `compat.supportsReasoningEffort`). The host llm-pi-ai gate (`COMPAT_GATES`)
		* offers them ONLY on openai-completions, and a MODEL-level write carrying one
		* on a Responses/Anthropic route fails the WHOLE providers payload
		* (`not configurable here`). An absent `api` keeps pi-ai's
		* openai-completions default, so the row stays editable.
		*
		* Scoped to the FIELD, never to thinking: the thinking DECLARATION
		* (`reasoningEfforts`) is protocol-neutral and stays editable everywhere — a
		* non-completions route merely must not carry the completions-only compat
		* fields alongside it (issue #6).
		* (exported for the gate's unit regression, issues #2/#6)
		*/
		function completionsCompatConfigurable(entry) {
			return typeof entry.providerApi !== "string" || entry.providerApi === "openai-completions";
		}
		/**
		* Write the Thinking checkbox's declaration onto ONE model row (the caller
		* hands the row inside its cloned providers payload). Protocol-aware on
		* purpose (issue #6):
		*
		* - `reasoningEfforts` is protocol-NEUTRAL: the host llm-pi-ai resolves it to
		*   `reasoning: true` + `thinkingLevelMap` for every wire protocol, and pi-ai
		*   then maps the levels natively (Anthropic thinking budget, Responses
		*   reasoning effort). Thinking is therefore declarable on all three protocol
		*   families — it is the prerequisite of the effort selector.
		* - the `off` wire value is where the protocols DIVERGE. `off: null` marks the
		*   level unsupported to pi-ai (`getSupportedThinkingLevels` drops it), which
		*   is the completions transport's "send nothing" toggle — fine there, but on
		*   a pi-ai-served route it would leave thinking un-turn-off-able. A
		*   non-completions route therefore keeps `off` SELECTABLE with the
		*   providers' own "no reasoning" token: Anthropic only needs it non-null
		*   (`thinking: {type:'disabled'}`), Responses sends `effort: 'none'`.
		* - the qwen `thinkingFormat` autofill is an openai-completions-ONLY compat
		*   field: writing it on a Responses/Anthropic route makes the host reject the
		*   whole providers payload, so it is skipped there and the format simply
		*   stays inherited.
		* @param entry - the capability entry whose provider protocol decides the gate.
		* @param row - the model row to mutate.
		* @param next - the new Thinking state.
		*/
		function writeThinkingRow(entry, row, next) {
			if (!next) {
				row["reasoningEfforts"] = false;
				return;
			}
			const effortCapable = supportsEffortOf(row);
			const completions = completionsCompatConfigurable(entry);
			if (effortCapable) row["reasoningEfforts"] = effortTableOf({ high: "high" });
			else if (completions) row["reasoningEfforts"] = {
				off: null,
				high: "high"
			};
			else row["reasoningEfforts"] = {
				off: "none",
				high: "high"
			};
			if (!effortCapable && completions) patchCompat(row, (compat) => {
				if (compat["thinkingFormat"] === void 0) compat["thinkingFormat"] = "qwen-chat-template";
			});
		}
		/**
		* The two compat switches that exist ONLY on the openai-completions protocol.
		* Both are model-level writes; on any other protocol the host's
		* `resolveModelCompat` refuses the entry and fails the WHOLE providers payload
		* (`model "x" sets compat "…", but its api is "…", which does not take it`).
		*/
		const THINKING_COMPAT_FIELDS = ["thinkingFormat", "supportsReasoningEffort"];
		/**
		* The openai-completions-only compat fields an entry's OWN model row still
		* carries while its route speaks another protocol — i.e. leftovers from a
		* version that offered those switches on every route (4.4.0–4.4.2), or a
		* hand-edited `cordis.yml`. They are a hard write blocker: the next save of
		* ANY model switch on this route fails wholesale until they are removed.
		*
		* This is the "split the force-written format out and check it" half of issue
		* #7: the fields are no longer offered on such routes, so what remains is
		* exactly this audit + one-click cleanup.
		* @param entry - the capability entry (model row + its route's protocol).
		* @returns the offending field names, in {@link THINKING_COMPAT_FIELDS} order.
		*/
		function staleThinkingCompatFields(entry) {
			if (completionsCompatConfigurable(entry)) return [];
			const own = entry.model["compat"];
			if (typeof own !== "object" || own === null || Array.isArray(own)) return [];
			const compat = own;
			return THINKING_COMPAT_FIELDS.filter((field) => compat[field] !== void 0);
		}
		/**
		* Remove those leftovers from ONE model row, returning what was removed (empty
		* when the row was already clean, so the caller can skip the write). Sibling
		* compat fields survive; an emptied compat object is deleted rather than left
		* as `{}`.
		* @param entry - the capability entry whose protocol decides what is stale.
		* @param row - the model row to mutate.
		* @returns the removed field names.
		*/
		function stripThinkingCompat(entry, row) {
			const removed = staleThinkingCompatFields({
				...entry,
				model: row
			});
			if (removed.length === 0) return [];
			const compat = { ...row["compat"] };
			for (const field of removed) delete compat[field];
			if (Object.keys(compat).length === 0) delete row["compat"];
			else row["compat"] = compat;
			return removed;
		}
		/** Flatten the user-layer providers into capability entries (models arrays only). */
		function entriesOf(providers) {
			return Object.entries(providers).flatMap(([providerId, profile]) => {
				const raw = profile;
				const models = raw["models"];
				if (!Array.isArray(models)) return [];
				const providerCompat = raw["compat"];
				const providerInput = Array.isArray(raw["defaultInput"]) ? raw["defaultInput"] : void 0;
				return models.map((model, index) => ({
					providerId,
					index,
					model: typeof model === "object" && model !== null && !Array.isArray(model) ? model : {},
					modelId: typeof model === "object" && model !== null && typeof model["id"] === "string" ? model["id"] : `#${index + 1}`,
					providerCompat,
					providerInput,
					providerApi: raw["api"]
				}));
			});
		}
		/** Human-readable capability summary of one entry (input modalities + declared context window). */
		function summaryOf(entry) {
			const input = Array.isArray(entry.model["input"]) ? entry.model["input"] : entry.providerInput;
			const text = !Array.isArray(input) || input.length === 0 || input.includes("text");
			const image = Array.isArray(input) && input.includes("image");
			const contextWindow = entry.model["contextWindow"];
			return {
				text,
				image,
				context: typeof contextWindow === "number" && Number.isFinite(contextWindow) && contextWindow > 0 ? formatContextWindow(contextWindow) : null
			};
		}
		/** A tiny inline chevron icon (no CSS modules). */
		function ChevronIcon({ open }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				width: "12",
				height: "12",
				viewBox: "0 0 16 16",
				"aria-hidden": true,
				style: {
					transform: open ? "rotate(180deg)" : "none",
					transition: "transform 0.16s"
				},
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					d: "M4 6l4 4 4-4",
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "1.5",
					strokeLinecap: "round",
					strokeLinejoin: "round"
				})
			});
		}
		/**
		* Horizontal pill toggle: the real checkbox stays the a11y control (sr-only),
		* the drawn track/knob reflects `checked` — which the card feeds from its
		* optimistic overlay, so the pill flips the instant the user clicks and rolls
		* back on a refused write (same pendingTl contract as every other field).
		*/
		function PillToggle(props) {
			const { id, checked, disabled, title, onChange } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
				htmlFor: id,
				title,
				style: {
					display: "inline-flex",
					alignItems: "center",
					cursor: disabled ? "default" : "pointer"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					id,
					type: "checkbox",
					checked,
					disabled,
					onChange: (event) => onChange(event.currentTarget.checked),
					style: {
						position: "absolute",
						width: 1,
						height: 1,
						margin: 0,
						opacity: 0,
						pointerEvents: "none"
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					"aria-hidden": true,
					style: {
						display: "inline-block",
						width: "36px",
						height: "20px",
						borderRadius: "999px",
						flex: "0 0 auto",
						position: "relative",
						background: checked ? "var(--dsw-alias-bg-control-primary, #4d6bfe)" : "var(--dsw-alias-fill-input-primary, rgba(127,127,127,0.25))",
						border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.35))",
						transition: "background 0.16s"
					},
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { style: {
						position: "absolute",
						top: "1px",
						left: checked ? "17px" : "1px",
						width: "16px",
						height: "16px",
						borderRadius: "50%",
						background: "#fff",
						boxShadow: "0 1px 2px rgba(0,0,0,0.25)",
						transition: "left 0.16s"
					} })
				})]
			});
		}
		/**
		* The llm-pi-ai model-capability editor block (dsh-thinking-effort style:
		* provider groups, model rows with badges, per-level wire editors, search and
		* one-click presets).
		* @param scope - the `llm-pi-ai` namespace scope.
		* @param t - copy lookup.
		* @param readonly - whether writes are forbidden.
		* @returns the capabilities block, or a placeholder when nothing is configured.
		*/
		/**
		* The absent-transport snapshot: a module-level CONSTANT. `useSyncExternalStore`
		* requires getSnapshot to return a STABLE value — an inline fallback literal is
		* a new object on every call, and React spins an infinite update loop (#185)
		* the moment this block renders with no transport handle (the ready branch's
		* first-ever mount crash).
		*/
		const OC_ABSENT_SNAPSHOT = Object.freeze({
			status: "unavailable",
			value: void 0,
			revision: void 0,
			writable: false,
			base: void 0,
			user: void 0,
			mode: "memory"
		});
		function ModelCapabilities(props) {
			const { scope, ocScope, tlScope, t, readonly } = props;
			const subscribe = (0, react.useCallback)((listener) => scope.subscribe(listener), [scope]);
			const getSnapshot = (0, react.useCallback)(() => scope.getSnapshot(), [scope]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot);
			const ocSubscribe = (0, react.useCallback)((listener) => ocScope?.subscribe(listener) ?? (() => {}), [ocScope]);
			const ocGetSnapshot = (0, react.useCallback)(() => ocScope !== void 0 ? ocScope.getSnapshot() : OC_ABSENT_SNAPSHOT, [ocScope]);
			const ocSnapshot = (0, react.useSyncExternalStore)(ocSubscribe, ocGetSnapshot);
			const ocSection = ocSnapshot.status === "ready" && typeof ocSnapshot.value === "object" && ocSnapshot.value !== null ? ocSnapshot.value : {};
			const ocWritable = ocSnapshot.status === "ready" && ocSnapshot.writable && !readonly;
			const [pendingOc, setPendingOc] = (0, react.useState)({});
			const [pendingPi, setPendingPi] = (0, react.useState)(void 0);
			const [writeError, setWriteError] = (0, react.useState)(null);
			const viewOc = {
				...ocSection,
				...pendingOc
			};
			const unavailable = snapshot.status === "unavailable";
			const providers = snapshot.status === "ready" ? providersOf(snapshot) : {};
			const viewProviders = {
				...providers,
				...pendingPi
			};
			const allEntries = entriesOf(viewProviders);
			const [query, setQuery] = (0, react.useState)("");
			const [expandedProviders, setExpandedProviders] = (0, react.useState)({});
			const [expandedModels, setExpandedModels] = (0, react.useState)({});
			const [drafts, setDrafts] = (0, react.useState)({});
			const [busy] = (0, react.useState)(false);
			const [contextRaw, setContextRaw] = (0, react.useState)({});
			const [contextError, setContextError] = (0, react.useState)({});
			const entryKey = (entry) => `${entry.providerId}\u0000${entry.index}`;
			/** Commit one patch over the user-layer providers (optimistic + self-heal retry). */
			const commitProviders = (mutate) => {
				if (snapshot.status !== "ready" || readonly) return;
				const next = mutate(structuredClone(viewProviders));
				setPendingPi(next);
				setWithRetry(scope, "providers", next).then(({ ok }) => {
					setPendingPi(void 0);
					if (!ok) setWriteError(t("card.writeError"));
				});
			};
			/** Toggle the route-level official compat flag: unchecked = inherit (unset). */
			const toggleDeveloperRole = (providerId, next) => {
				commitProviders((current) => {
					const profile = current[providerId];
					if (profile === void 0) return current;
					const compat = typeof profile["compat"] === "object" && profile["compat"] !== null && !Array.isArray(profile["compat"]) ? { ...profile["compat"] } : {};
					if (next) compat["supportsDeveloperRole"] = false;
					else delete compat["supportsDeveloperRole"];
					if (Object.keys(compat).length === 0) delete profile["compat"];
					else profile["compat"] = compat;
					return current;
				});
			};
			/**
			* Toggle the per-route third-party takeover. Ownership split (plan §D): this
			* checkbox writes MEMBERSHIP only — `OC.enabled`'s sole writer is the host
			* mirror of TL's `takeover` master. Checking a route while the master is off
			* lights the master through ONE TL-namespace write instead of the old direct
			* OC.enabled write that used to fight the mirror and bounce the checkbox.
			*/
			const toggleTakeover = (providerId, next) => {
				if (ocScope === void 0 || !ocWritable) return;
				const currentProviders = Array.isArray(viewOc.providers) ? viewOc.providers.filter((id) => typeof id === "string") : [];
				const providers = next ? [.../* @__PURE__ */ new Set([...currentProviders, providerId])] : currentProviders.filter((id) => id !== providerId);
				setPendingOc((cur) => ({
					...cur,
					providers
				}));
				const tlTakeoverNow = (tlScope?.getSnapshot().value)?.takeover === true;
				if (next && !tlTakeoverNow && tlScope !== void 0) {
					setWithRetry(tlScope, "takeover", true).then(({ ok }) => {
						if (!ok) setWriteError(t("card.writeError"));
					});
					setWithRetry(ocScope, "enabled", true).then(({ ok }) => {
						if (!ok) setWriteError(t("card.writeError"));
					});
				}
				setWithRetry(ocScope, "providers", providers).then(({ ok }) => {
					setPendingOc((cur) => {
						const rest = { ...cur };
						delete rest["providers"];
						return rest;
					});
					if (!ok) {
						setPendingOc((cur) => ({
							...cur,
							providers: currentProviders
						}));
						setWriteError(t("card.writeError"));
					}
				});
			};
			/** The model's extra input modalities declared on the transport ('provider/model' key). */
			const modelExtrasOf = (providerId, modelId) => extraInputsOf(viewOc)[`${providerId}/${modelId}`] ?? [];
			/**
			* Write one model line's sampling overrides onto the transport's `sampling`
			* table ('provider/model' key, the `extraInputs` shape). `undefined` deletes
			* the key entirely so the route falls back to its provider-wide entry — the
			* transport resolves exact → provider, and an empty row would shadow it.
			* The whole row is written, so all six knobs (`temperature`, `topP`, `topK`,
			* `minP`, `repetitionPenalty`, `presencePenalty`) pass through unchanged;
			* the two repeat penalties are the baseline / floor, never auto-written here.
			*/
			const commitSampling = (providerId, modelId, next) => {
				if (ocScope === void 0 || !ocWritable) return;
				const current = samplingOf(viewOc);
				const modelKey = `${providerId}/${modelId}`;
				const table = { ...current };
				if (next === void 0) delete table[modelKey];
				else table[modelKey] = next;
				setPendingOc((cur) => ({
					...cur,
					sampling: table
				}));
				setWithRetry(ocScope, "sampling", table).then(({ ok }) => {
					setPendingOc((cur) => {
						const rest = { ...cur };
						delete rest["sampling"];
						return rest;
					});
					if (!ok) {
						setPendingOc((cur) => ({
							...cur,
							sampling: current
						}));
						setWriteError(t("card.writeError"));
					}
				});
			};
			/** Toggle one model's video/audio/pdf declaration on the transport's extraInputs.
			*  The host pi-ai schema caps model-row `input` at text|image, so omni
			*  modalities live here — effective only while the route is taken over. */
			const toggleModelModality = (providerId, modelId, modality, next) => {
				if (ocScope === void 0 || !ocWritable) return;
				const current = extraInputsOf(viewOc);
				const modelKey = `${providerId}/${modelId}`;
				const entry = Array.isArray(current[modelKey]) ? [...current[modelKey]] : [];
				const nextEntry = next ? [.../* @__PURE__ */ new Set([...entry, modality])] : entry.filter((m) => m !== modality);
				const nextDict = { ...current };
				if (nextEntry.length > 0) nextDict[modelKey] = nextEntry;
				else delete nextDict[modelKey];
				setPendingOc((cur) => ({
					...cur,
					extraInputs: nextDict
				}));
				setWithRetry(ocScope, "extraInputs", nextDict).then(({ ok }) => {
					setPendingOc((cur) => {
						const rest = { ...cur };
						delete rest["extraInputs"];
						return rest;
					});
					if (!ok) {
						setPendingOc((cur) => ({
							...cur,
							extraInputs: current
						}));
						setWriteError(t("card.writeError"));
					}
				});
			};
			/** Patch one model row of one provider. */
			const patchModel = (providerId, index, patch) => {
				commitProviders((current) => {
					const profile = current[providerId];
					if (profile === void 0 || !Array.isArray(profile.models)) return current;
					const model = profile.models[index];
					if (typeof model !== "object" || model === null) return current;
					patch(model);
					return current;
				});
			};
			/**
			* Toggle whether a model is a thinking model (`reasoningEfforts` table vs
			* false). Delegates the row patch to {@link writeThinkingRow}: thinking is
			* declared on every protocol, only the completions-only format autofill is
			* protocol-gated.
			*/
			const toggleThinking = (entry, next) => {
				patchModel(entry.providerId, entry.index, (row) => writeThinkingRow(entry, row, next));
			};
			/**
			* Toggle whether a model accepts reasoning_effort levels.
			*
			* openai-completions only, by construction: the checkbox is no longer
			* rendered anywhere else (issue #7), so this writer can never be reached with
			* a route whose protocol would refuse the field.
			*/
			const toggleEffortCapable = (entry, next) => {
				if (!completionsCompatConfigurable(entry)) return;
				patchModel(entry.providerId, entry.index, (row) => {
					patchCompat(row, (compat) => {
						compat["supportsReasoningEffort"] = next;
						if (next && compat["thinkingFormat"] === "qwen-chat-template") delete compat["thinkingFormat"];
					});
				});
			};
			/** Remove the completions-only compat leftovers from one model row (issue
			*  #7's cleanup half). The audit lives in {@link staleThinkingCompatFields};
			*  this is the one-click repair, and it is a no-op when the row is already
			*  clean. */
			const stripStaleCompat = (entry) => {
				patchModel(entry.providerId, entry.index, (row) => {
					stripThinkingCompat(entry, row);
				});
			};
			/**
			* Sweep every stale row in one providers write (card-level audit button).
			* One write instead of N: the host validates the whole payload, so a
			* half-cleaned section could still be refused by a row the sweep had not
			* reached yet.
			*/
			const stripAllStaleCompat = () => {
				commitProviders((current) => {
					for (const entry of entriesOf(current)) {
						const profile = current[entry.providerId];
						if (profile === void 0 || !Array.isArray(profile.models)) continue;
						const row = profile.models[entry.index];
						if (typeof row !== "object" || row === null) continue;
						stripThinkingCompat(entry, row);
					}
					return current;
				});
			};
			/** Apply one model's wire draft as its `reasoningEfforts` table. */
			const applyDraft = (entry) => {
				const key = entryKey(entry);
				const draft = drafts[key];
				if (draft === void 0) return;
				const table = effortTableOf(draft);
				patchModel(entry.providerId, entry.index, (row) => {
					row["reasoningEfforts"] = table;
					if (!completionsCompatConfigurable(entry)) return;
					const extended = Object.keys(table).some((level) => level !== "off" && level !== "on" && level !== "high");
					if (supportsEffortOf(row) || extended) patchCompat(row, (compat) => {
						compat["supportsReasoningEffort"] = true;
					});
				});
			};
			/** A table → the checkbox/wire draft this editor renders (null = unticked). */
			const draftFromTable = (table) => Object.fromEntries(CAPABILITY_LEVELS.map((level) => [level, table[level] === void 0 ? null : table[level] === null ? "" : String(table[level])]));
			/**
			* Write the catalog's suggestion for one model in a single click — the work
			* a user would otherwise do by hand from the vendor's docs (tick this level,
			* type that wire value). The suggestion is computed per MODEL (family data
			* plus variant), never from the family table alone, and the refusal path
			* leaves the config untouched so a model the catalog cannot vouch for
			* (unrecognized / low-confidence / on-off only / MiMo-style no-effort) is
			* never given a ladder it would reject.
			*/
			const applySuggested = (entry, suggestion) => {
				if (!suggestion.ok) return;
				const key = entryKey(entry);
				const table = suggestion.table;
				patchModel(entry.providerId, entry.index, (row) => {
					row["reasoningEfforts"] = table;
					if (!completionsCompatConfigurable(entry)) return;
					const extended = Object.keys(table).some((level) => level !== "off" && level !== "on" && level !== "high");
					if (supportsEffortOf(row) || extended) patchCompat(row, (compat) => {
						compat["supportsReasoningEffort"] = true;
					});
				});
				setDrafts((current) => ({
					...current,
					[key]: draftFromTable(table)
				}));
			};
			/** Reset a model's draft to its persisted table (or the default high set). */
			const resetDraft = (entry) => {
				const key = entryKey(entry);
				setDrafts((current) => {
					const next = { ...current };
					const table = effortsOf(entry.model);
					if (typeof table === "object" && table !== null) next[key] = Object.fromEntries(CAPABILITY_LEVELS.map((level) => [level, table[level] === void 0 ? null : table[level] === null ? "" : String(table[level])]));
					else next[key] = {
						off: "",
						high: "high"
					};
					return next;
				});
			};
			/** Seed a model's draft when it is first expanded. */
			const ensureDraft = (entry) => {
				const key = entryKey(entry);
				setDrafts((current) => {
					if (current[key] !== void 0) return current;
					const next = { ...current };
					const table = effortsOf(entry.model);
					if (typeof table === "object" && table !== null) next[key] = Object.fromEntries(CAPABILITY_LEVELS.map((level) => [level, table[level] === void 0 ? null : table[level] === null ? "" : String(table[level])]));
					else next[key] = {
						off: "",
						high: "high"
					};
					return next;
				});
			};
			/** Apply a one-click preset to every thinking model. */
			const applyPreset = (levels) => {
				commitProviders((current) => {
					for (const entry of entriesOf(current)) {
						const profile = current[entry.providerId];
						if (profile === void 0 || !Array.isArray(profile.models)) continue;
						const model = profile.models[entry.index];
						if (typeof model !== "object" || model === null) continue;
						const row = model;
						if (effortsOf(row) === void 0) continue;
						row["reasoningEfforts"] = levels;
					}
					return current;
				});
			};
			/** Seed a model's context-window input when it is first expanded. */
			const seedContext = (entry) => {
				const key = entryKey(entry);
				setContextRaw((current) => {
					if (current[key] !== void 0) return current;
					const value = entry.model["contextWindow"];
					return {
						...current,
						[key]: typeof value === "number" && Number.isFinite(value) ? String(value) : ""
					};
				});
			};
			/** Write (or delete) a model's `contextWindow` in the llm-pi-ai entry. */
			const commitContextWindow = (entry, value) => {
				const key = entryKey(entry);
				patchModel(entry.providerId, entry.index, (row) => {
					if (value === void 0) delete row["contextWindow"];
					else row["contextWindow"] = value;
				});
				setContextError((current) => {
					const next = { ...current };
					delete next[key];
					return next;
				});
			};
			/** Apply one preset immediately. */
			const applyContextPreset = (entry, value) => {
				const key = entryKey(entry);
				setContextRaw((current) => ({
					...current,
					[key]: String(value)
				}));
				commitContextWindow(entry, value);
			};
			/** Validate and commit the custom input (blur / Enter); empty clears it. */
			const applyContextInput = (entry) => {
				const key = entryKey(entry);
				const raw = (contextRaw[key] ?? "").trim();
				if (raw === "") {
					commitContextWindow(entry, void 0);
					return;
				}
				const validation = validateContextWindow(raw);
				if (!validation.ok) {
					setContextError((current) => ({
						...current,
						[key]: t(validation.reason === "integer" ? "card.capabilities.contextInteger" : "card.capabilities.contextRange")
					}));
					return;
				}
				commitContextWindow(entry, validation.value);
			};
			/** Clear the model's context-window declaration (delete the field). */
			const clearContext = (entry) => {
				const key = entryKey(entry);
				setContextRaw((current) => ({
					...current,
					[key]: ""
				}));
				commitContextWindow(entry, void 0);
			};
			if (unavailable) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				style: sectionStyle,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: hintStyle,
					children: t("card.capabilities.unavailable")
				})
			});
			if (allEntries.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: sectionStyle,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: fieldLabelStyle,
					children: t("card.capabilities")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: hintStyle,
					children: t("card.capabilities.empty")
				})]
			});
			const needle = query.trim().toLowerCase();
			const visible = needle === "" ? allEntries : allEntries.filter((entry) => entry.modelId.toLowerCase().includes(needle) || entry.providerId.toLowerCase().includes(needle));
			const providerIds = [...new Set(visible.map((entry) => entry.providerId))];
			const staleEntries = allEntries.filter((entry) => staleThinkingCompatFields(entry).length > 0);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: sectionStyle,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: fieldLabelStyle,
						children: t("card.capabilities")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle,
						children: t("card.capabilities.hint")
					}),
					writeError !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
						style: {
							margin: "0 0 4px",
							fontSize: "12px",
							lineHeight: "18px",
							color: "var(--dsw-alias-danger, #e5484d)"
						},
						role: "status",
						children: ["⚠ ", writeError]
					}),
					staleEntries.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: { margin: "4px 0 6px" },
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							style: {
								...hintStyle,
								color: "var(--dsw-alias-warning, #b7791f)"
							},
							children: [
								t("card.capabilities.staleCompat"),
								": ",
								staleEntries.length,
								" / ",
								allEntries.length
							]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: readonly || busy,
							onClick: stripAllStaleCompat,
							style: {
								...controlStyle,
								cursor: readonly || busy ? "default" : "pointer"
							},
							children: t("card.capabilities.stripStaleCompat")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: "8px",
							flexWrap: "wrap",
							alignItems: "center",
							margin: "8px 0 2px"
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "text",
							value: query,
							placeholder: t("card.capabilities.search"),
							disabled: readonly || busy,
							style: {
								...controlStyle,
								flex: "1 1 160px",
								minWidth: "140px"
							},
							onChange: (event) => setQuery(event.currentTarget.value)
						}), PRESETS.map((preset) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							disabled: readonly || busy,
							onClick: () => applyPreset(preset.levels),
							style: {
								...controlStyle,
								cursor: readonly || busy ? "default" : "pointer",
								opacity: readonly || busy ? .5 : 1
							},
							children: t(`card.capabilities.preset${preset.key === "official" ? "Official" : "Generic"}`)
						}, preset.key))]
					}),
					visible.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle,
						children: t("card.capabilities.noMatches")
					}) : providerIds.map((providerId) => {
						const providerEntries = visible.filter((entry) => entry.providerId === providerId);
						const providerOpen = expandedProviders[providerId] === true || needle !== "";
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							style: providerStyle,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								style: providerHeadStyle,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										"aria-expanded": providerOpen,
										disabled: readonly || busy,
										onClick: () => setExpandedProviders((current) => ({
											...current,
											[providerId]: current[providerId] !== true
										})),
										style: {
											...iconButtonStyle,
											cursor: readonly || busy ? "default" : "pointer"
										},
										title: providerOpen ? t("card.capabilities.collapseProvider") : t("card.capabilities.expandProvider"),
										children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronIcon, { open: providerOpen })
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										style: providerNameStyle,
										children: providerId
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										style: {
											display: "inline-flex",
											alignItems: "center",
											gap: "5px",
											fontSize: "11px",
											whiteSpace: "nowrap",
											color: "var(--dsw-alias-label-secondary)"
										},
										title: t("card.capabilities.developerRoleHint"),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: developerRoleDisabledOf(providers[providerId]),
											disabled: readonly || busy,
											onChange: (event) => toggleDeveloperRole(providerId, event.currentTarget.checked)
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("card.capabilities.developerRole") })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										style: {
											display: "inline-flex",
											alignItems: "center",
											gap: "5px",
											fontSize: "11px",
											whiteSpace: "nowrap",
											color: ocWritable ? "var(--dsw-alias-label-secondary)" : "var(--dsw-alias-label-disabled, var(--dsw-alias-label-caption))"
										},
										title: ocScope === void 0 ? t("card.capabilities.takeoverHintAbsent") : t("card.capabilities.takeoverHint"),
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											type: "checkbox",
											checked: takeoverActiveOf(viewOc, providerId, viewProviders),
											disabled: readonly || busy || !ocWritable,
											onChange: (event) => toggleTakeover(providerId, event.currentTarget.checked)
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("card.capabilities.takeover") })]
									}),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										style: providerBadgeStyle,
										children: providerEntries.length
									})
								]
							}), providerOpen ? providerEntries.map((entry) => {
								const key = entryKey(entry);
								const modelOpen = expandedModels[key] === true;
								const thinking = typeof effortsOf(entry.model) === "object";
								const compat = compatOf(entry);
								const supportsEffort = compat["supportsReasoningEffort"] === true;
								const compatGated = !completionsCompatConfigurable(entry);
								const compatOffered = thinking && !compatGated;
								const stale = staleThinkingCompatFields(entry);
								const suggestion = suggestedEffortsFor(entry.providerId, entry.modelId);
								const meta = summaryOf(entry);
								const format = typeof compat["thinkingFormat"] === "string" ? compat["thinkingFormat"] : void 0;
								return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: modelRowStyle,
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											"aria-expanded": modelOpen,
											disabled: readonly || busy,
											onClick: () => {
												const next = expandedModels[key] !== true;
												setExpandedModels((current) => ({
													...current,
													[key]: next
												}));
												if (next) {
													ensureDraft(entry);
													seedContext(entry);
												}
											},
											style: {
												...iconButtonStyle,
												cursor: readonly || busy ? "default" : "pointer"
											},
											title: modelOpen ? t("card.capabilities.closeModelSettings") : t("card.capabilities.openModelSettings"),
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ChevronIcon, { open: modelOpen })
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											style: modelIdStyle,
											children: entry.modelId
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											title: "text",
											children: meta.text ? "T" : "–"
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											title: "image",
											children: meta.image ? "IMG" : "–"
										}),
										modelExtrasOf(entry.providerId, entry.modelId).includes("video") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											title: "video (extraInputs)",
											children: "VID"
										}),
										modelExtrasOf(entry.providerId, entry.modelId).includes("audio") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											title: "audio (extraInputs)",
											children: "AUD"
										}),
										modelExtrasOf(entry.providerId, entry.modelId).includes("pdf") && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											title: "pdf (extraInputs)",
											children: "PDF"
										}),
										meta.context !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											children: meta.context
										}),
										thinking && !supportsEffort && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											style: badgeStyle,
											children: "On/Off"
										})
									]
								}), modelOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: {
										padding: "4px 10px 10px",
										borderTop: "1px solid var(--dsw-alias-border-l2)"
									},
									children: [
										compatGated && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											style: hintStyle,
											children: t("card.capabilities.apiUnsupported")
										}),
										stale.length > 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											style: { margin: "0 0 8px" },
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
												style: {
													...hintStyle,
													color: "var(--dsw-alias-warning, #b7791f)"
												},
												children: [
													t("card.capabilities.staleCompat"),
													": ",
													stale.join(", ")
												]
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												disabled: readonly || busy,
												onClick: () => stripStaleCompat(entry),
												style: {
													...controlStyle,
													cursor: readonly || busy ? "default" : "pointer"
												},
												children: t("card.capabilities.stripStaleCompat")
											})]
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											style: {
												display: "flex",
												gap: "16px",
												flexWrap: "wrap",
												margin: "2px 0 8px"
											},
											children: [
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													style: {
														display: "inline-flex",
														alignItems: "center",
														gap: "6px",
														fontSize: "12px"
													},
													title: compatGated ? t("card.capabilities.thinkingNative") : void 0,
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked: thinking,
														disabled: readonly || busy,
														onChange: (event) => toggleThinking(entry, event.currentTarget.checked)
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("card.capabilities.thinking") })]
												}),
												/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													style: {
														display: "inline-flex",
														alignItems: "center",
														gap: "6px",
														fontSize: "12px"
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked: meta.image,
														disabled: readonly || busy,
														onChange: (event) => {
															patchModel(entry.providerId, entry.index, (row) => {
																row["input"] = event.currentTarget.checked ? ["text", "image"] : ["text"];
															});
														}
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("card.capabilities.vision") })]
												}),
												[
													"video",
													"audio",
													"pdf"
												].map((modality) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
													style: {
														display: "inline-flex",
														alignItems: "center",
														gap: "6px",
														fontSize: "12px",
														color: takeoverActiveOf(viewOc, entry.providerId, viewProviders) ? void 0 : "var(--dsw-alias-label-disabled, var(--dsw-alias-label-caption))"
													},
													title: t("card.capabilities.mediaHint"),
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
														type: "checkbox",
														checked: modelExtrasOf(entry.providerId, entry.modelId).includes(modality),
														disabled: readonly || busy || !ocWritable || !takeoverActiveOf(viewOc, entry.providerId, viewProviders),
														onChange: (event) => toggleModelModality(entry.providerId, entry.modelId, modality, event.currentTarget.checked)
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(`card.capabilities.${modality}`) })]
												}, modality))
											]
										}),
										compatOffered ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
											style: {
												display: "inline-flex",
												alignItems: "center",
												gap: "6px",
												fontSize: "12px",
												margin: "0 0 8px"
											},
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
												type: "checkbox",
												checked: supportsEffort,
												disabled: readonly || busy,
												onChange: (event) => toggleEffortCapable(entry, event.currentTarget.checked)
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("card.capabilities.supportsEffort") })]
										}) : null,
										thinking && (!compatOffered || supportsEffort) ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
												style: fieldLabelStyle,
												children: t("card.capabilities.efforts")
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
												style: { margin: "4px 0 6px" },
												children: CAPABILITY_LEVELS.map((level) => {
													const wire = drafts[key]?.[level];
													const on = wire !== void 0 && wire !== null;
													return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														style: levelRowStyle,
														children: [
															/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
																style: {
																	display: "inline-flex",
																	alignItems: "center",
																	gap: "6px",
																	fontSize: "12px"
																},
																children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																	type: "checkbox",
																	checked: on,
																	disabled: readonly || busy,
																	onChange: (event) => {
																		const checked = event.currentTarget.checked;
																		setDrafts((current) => {
																			const draft = { ...current[key] ?? {} };
																			draft[level] = checked ? level === "off" ? "" : level : null;
																			return {
																				...current,
																				[key]: draft
																			};
																		});
																	}
																}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: level })]
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
																style: levelNameStyle,
																children: level === "off" ? t("card.capabilities.offPlaceholder") : "→"
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																type: "text",
																value: wire ?? "",
																disabled: readonly || busy || !on,
																placeholder: t("card.capabilities.wirePlaceholder"),
																style: wireInputStyle,
																onChange: (event) => {
																	setDrafts((current) => {
																		const draft = { ...current[key] ?? {} };
																		draft[level] = event.currentTarget.value;
																		return {
																			...current,
																			[key]: draft
																		};
																	});
																}
															})
														]
													}, level);
												})
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
												style: {
													display: "flex",
													gap: "8px",
													flexWrap: "wrap"
												},
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: readonly || busy,
														onClick: () => applyDraft(entry),
														style: {
															...controlStyle,
															cursor: readonly || busy ? "default" : "pointer",
															opacity: readonly || busy ? .5 : 1
														},
														children: t("card.capabilities.applyLevel")
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: readonly || busy,
														onClick: () => resetDraft(entry),
														style: {
															...controlStyle,
															cursor: readonly || busy ? "default" : "pointer",
															opacity: readonly || busy ? .5 : 1
														},
														children: t("card.capabilities.restoreDefault")
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
														type: "button",
														disabled: readonly || busy || !suggestion.ok,
														title: suggestion.ok ? `${t("card.capabilities.suggestedLevels").replace("%s", suggestion.levels.join("/"))}${suggestion.tier.notes ? `\n${suggestion.tier.notes}` : ""}` : t(suggestedMissKey(suggestion.reason)),
														onClick: () => applySuggested(entry, suggestion),
														style: {
															...controlStyle,
															cursor: readonly || busy || !suggestion.ok ? "default" : "pointer",
															opacity: readonly || busy || !suggestion.ok ? .5 : 1
														},
														children: t("card.capabilities.applySuggested")
													})
												]
											}),
											/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
												style: hintStyle,
												children: suggestion.ok ? t("card.capabilities.suggestedLevels").replace("%s", suggestion.levels.join("/")) : t(suggestedMissKey(suggestion.reason))
											})
										] }) : null,
										compatOffered && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											style: {
												display: "flex",
												gap: "16px",
												flexWrap: "wrap",
												marginTop: "10px"
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												style: fieldStyle,
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
													style: fieldLabelStyle,
													children: t("card.capabilities.thinkingFormat")
												}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("select", {
													style: controlStyle,
													value: format ?? "inherit",
													disabled: readonly || busy,
													onChange: (event) => {
														const next = event.currentTarget.value;
														patchModel(entry.providerId, entry.index, (row) => {
															patchCompat(row, (compat) => {
																if (next === "inherit") delete compat["thinkingFormat"];
																else compat["thinkingFormat"] = next;
															});
														});
													},
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: "inherit",
														children: t("card.capabilities.thinkingFormat.inherit")
													}), THINKING_FORMATS.map((formatOption) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
														value: formatOption,
														children: formatOption
													}, formatOption))]
												})]
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
											style: {
												display: "flex",
												gap: "16px",
												flexWrap: "wrap",
												marginTop: "10px"
											},
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
												style: fieldStyle,
												children: [
													/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														style: fieldLabelStyle,
														children: t("card.capabilities.contextWindow")
													}),
													/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
														style: {
															display: "flex",
															gap: "6px",
															flexWrap: "wrap",
															alignItems: "center"
														},
														children: [
															CONTEXT_WINDOW_PRESETS.map((preset) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: readonly || busy,
																onClick: () => applyContextPreset(entry, preset.value),
																style: {
																	...controlStyle,
																	padding: "2px 8px",
																	cursor: readonly || busy ? "default" : "pointer",
																	opacity: readonly || busy ? .5 : 1
																},
																children: preset.label
															}, preset.value)),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
																type: "text",
																value: contextRaw[key] ?? "",
																disabled: readonly || busy,
																placeholder: t("card.capabilities.contextCustomPlaceholder"),
																style: {
																	...controlStyle,
																	width: "120px"
																},
																onChange: (event) => {
																	const next = event.currentTarget.value;
																	setContextRaw((current) => ({
																		...current,
																		[key]: next
																	}));
																},
																onBlur: () => applyContextInput(entry),
																onKeyDown: (event) => {
																	if (event.key === "Enter") event.currentTarget.blur();
																}
															}),
															/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
																type: "button",
																disabled: readonly || busy,
																onClick: () => clearContext(entry),
																style: {
																	...controlStyle,
																	cursor: readonly || busy ? "default" : "pointer",
																	opacity: readonly || busy ? .5 : 1
																},
																children: t("card.capabilities.contextClear")
															})
														]
													}),
													contextError[key] !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														style: {
															margin: 0,
															fontSize: "12px",
															lineHeight: "18px",
															color: "var(--dsw-alias-danger, #e5484d)"
														},
														children: contextError[key]
													}) : null
												]
											})
										}),
										(() => {
											const resolved = resolveSamplingEntry(samplingOf(viewOc), entry.providerId, entry.modelId);
											return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SamplingSection, {
												providerId: entry.providerId,
												modelId: entry.modelId,
												entry: resolved.entry,
												inherited: resolved.inherited,
												active: takeoverActiveOf(viewOc, entry.providerId, viewProviders),
												readonly: readonly || busy || !ocWritable,
												t,
												onCommit: (next) => commitSampling(entry.providerId, entry.modelId, next)
											});
										})()
									]
								}) : null] }, key);
							}) : null]
						}, providerId);
					}),
					readonly ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle,
						children: t("card.readonly")
					}) : null
				]
			});
		}
		/**
		* The absent-llm-deepseek snapshot: module-level CONSTANT (the stable-snapshot
		* rule that killed the first-ever panel mount, #185).
		*/
		const DS_ABSENT_SNAPSHOT = Object.freeze({
			status: "unavailable",
			value: void 0,
			revision: void 0,
			writable: false,
			base: void 0,
			user: void 0,
			mode: "memory"
		});
		/**
		* Official DeepSeek model context-window editor (4.4.0): the per-line editor
		* lived only in the ModelPanel; with the seat takeover off by default the
		* card owns it. Writes mirror the panel's DEEPSEEK branch exactly: the model
		* entry's `contextWindow` when listed, the route `defaultContextWindow`
		* otherwise (clear = back to the native 1M).
		* @param props - the llm-deepseek scope (absent = section hidden), copy, fence.
		* @returns the editor block, or null when the namespace/scope is unavailable.
		*/
		function DeepSeekContextSection(props) {
			const { scope, t, readonly } = props;
			const subscribe = (0, react.useCallback)((listener) => scope !== void 0 ? scope.subscribe(listener) : () => {}, [scope]);
			const getSnapshot = (0, react.useCallback)(() => scope === void 0 ? DS_ABSENT_SNAPSHOT : scope.getSnapshot(), [scope]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot);
			const [raw, setRaw] = (0, react.useState)({});
			const [errors, setErrors] = (0, react.useState)({});
			const [busy, setBusy] = (0, react.useState)(false);
			if (snapshot.status !== "ready") return null;
			const section = deepseekSectionOf(snapshot);
			const models = section.models ?? [];
			if (models.length === 0 && section.defaultContextWindow === void 0) return null;
			const writable = snapshot.writable && !readonly && !busy;
			/** Commit one row's window (index -1 = the route default layer). */
			const commit = (index, value) => {
				if (scope === void 0 || !writable) return;
				setBusy(true);
				const rows = (deepseekSectionOf(scope.getSnapshot()).models ?? []).map((entry) => ({ ...entry }));
				(index >= 0 ? scope.set("models", rows.map((entry, at) => {
					if (at !== index) return entry;
					if (value === void 0) {
						const rest = { ...entry };
						delete rest["contextWindow"];
						return rest;
					}
					return {
						...entry,
						contextWindow: value
					};
				})) : scope.set("defaultContextWindow", value ?? 1e6)).then(() => {
					setBusy(false);
					setErrors((cur) => {
						const next = { ...cur };
						delete next[String(index)];
						return next;
					});
				}, () => {
					setBusy(false);
					setErrors((cur) => ({
						...cur,
						[String(index)]: t("card.capabilities.failed")
					}));
				});
			};
			/** Validate and commit the custom input; empty clears. */
			const applyCustom = (index) => {
				const key = String(index);
				const trimmed = (raw[key] ?? "").trim();
				if (trimmed === "") {
					commit(index, void 0);
					return;
				}
				const validation = validateContextWindow(trimmed);
				if (!validation.ok) {
					setErrors((cur) => ({
						...cur,
						[key]: t(validation.reason === "integer" ? "input.context.integer" : "input.context.range")
					}));
					return;
				}
				commit(index, validation.value);
			};
			const rows = [...models.map((entry, index) => ({
				label: String(entry["name"] ?? entry["id"] ?? index),
				index,
				value: contextWindowOf(entry)
			})), {
				label: t("model.panel.window"),
				index: -1,
				value: section.defaultContextWindow
			}];
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: sectionStyle,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					style: fieldLabelStyle,
					children: t("card.dsContextTitle")
				}), rows.map((row) => {
					const key = String(row.index);
					return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: {
							display: "flex",
							gap: "8px",
							flexWrap: "wrap",
							alignItems: "center",
							margin: "6px 0"
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: {
									...fieldLabelStyle,
									margin: 0
								},
								children: row.label
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: badgeStyle,
								children: row.value === void 0 ? t("input.context.unset") : formatContextWindow(row.value)
							}),
							CONTEXT_WINDOW_PRESETS.map((preset) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !writable,
								onClick: () => commit(row.index, preset.value),
								style: {
									...controlStyle,
									padding: "2px 8px",
									cursor: writable ? "pointer" : "default",
									opacity: writable ? 1 : .5
								},
								children: preset.label
							}, preset.value)),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								type: "text",
								inputMode: "numeric",
								value: raw[key] ?? "",
								disabled: !writable,
								placeholder: t("card.capabilities.contextCustomPlaceholder"),
								style: {
									...controlStyle,
									width: "120px"
								},
								onChange: (event) => setRaw((cur) => ({
									...cur,
									[key]: event.currentTarget.value
								})),
								onKeyDown: (event) => {
									if (event.key === "Enter") applyCustom(row.index);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								disabled: !writable || row.value === void 0,
								onClick: () => commit(row.index, void 0),
								style: {
									...controlStyle,
									padding: "2px 8px"
								},
								children: t("input.context.clear")
							}),
							errors[key] !== void 0 && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								style: {
									fontSize: "12px",
									color: "var(--dsw-alias-danger, #e5484d)"
								},
								children: errors[key]
							})
						]
					}, key);
				})]
			});
		}
		/**
		* The card body, wrapped in a disclosure shell like every peer settings card:
		* a header (name + description + chevron) that toggles the body, expanded by
		* default so the family section reads as an open page of drawers.
		* @param props - locale copy and the injected scopes.
		*/
		function ThinkingLevelsCard({ t, scope, piAiScope, ocScope, deepseekScope, compactionScope }) {
			const [open, setOpen] = (0, react.useState)(true);
			const subscribe = (0, react.useCallback)((listener) => scope.subscribe(listener), [scope]);
			const getSnapshot = (0, react.useCallback)(() => scope.getSnapshot(), [scope]);
			const snapshot = (0, react.useSyncExternalStore)(subscribe, getSnapshot);
			const unavailable = snapshot.status === "unavailable";
			const readonly = unavailable || !snapshot.writable;
			const value = snapshot.value ?? {};
			const [pendingTl, setPendingTl] = (0, react.useState)({});
			const [writeErrorTl, setWriteErrorTl] = (0, react.useState)(null);
			const [simpleToolsText, setSimpleToolsText] = (0, react.useState)((value.simpleTools ?? []).join(", "));
			const viewValue = {
				...value,
				...pendingTl
			};
			const [guideOpen, setGuideOpen] = (0, react.useState)(() => !isGuideSkipped("thinking-levels"));
			const level = EFFORT_OPTIONS.includes(viewValue.level) ? viewValue.level : "auto";
			const rawSub = viewValue.subagentLevel;
			const subagentLevel = SUBAGENT_OPTIONS.includes(rawSub) ? rawSub : "inherit";
			const defaultPricing = PRICING_OPTIONS.includes(viewValue.defaultPricing) ? viewValue.defaultPricing : "estimate";
			const writeTl = (field, v) => {
				setPendingTl((cur) => ({
					...cur,
					[field]: v
				}));
				setWithRetry(scope, field, v).then(({ ok }) => {
					setPendingTl((cur) => {
						const rest = { ...cur };
						delete rest[field];
						return rest;
					});
					if (!ok) setWriteErrorTl(t("card.writeError"));
				});
				if (field === "takeover" && typeof v === "boolean" && ocScope !== void 0) setWithRetry(ocScope, "enabled", v).then(({ ok }) => {
					if (!ok) setWriteErrorTl(t("card.writeError"));
				});
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.35))",
					background: "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.05))",
					borderRadius: "12px",
					transition: "border-color 0.16s, background 0.16s"
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						"aria-expanded": open,
						style: {
							appearance: "none",
							width: "100%",
							font: "inherit",
							color: "inherit",
							textAlign: "left",
							cursor: "pointer",
							background: "none",
							border: 0,
							borderRadius: "12px",
							display: "flex",
							alignItems: "center",
							gap: "12px",
							padding: "14px 16px"
						},
						onClick: () => {
							setOpen((current) => !current);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							style: {
								flex: "1 1 0%",
								minWidth: 0
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									fontSize: "14px",
									fontWeight: 600,
									color: "var(--dsw-alias-label-primary)"
								},
								children: t("card.title")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									color: "var(--dsw-alias-label-tertiary, rgba(127,127,127,0.8))",
									fontSize: "13px",
									lineHeight: 1.5
								},
								children: t("card.description")
							})]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
							width: "16",
							height: "16",
							viewBox: "0 0 16 16",
							"aria-hidden": true,
							style: {
								color: "var(--dsw-alias-label-tertiary, rgba(127,127,127,0.8))",
								flex: "0 0 auto",
								transition: "transform 0.16s",
								transform: open ? "rotate(180deg)" : "none"
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
								d: "M4 6l4 4 4-4",
								fill: "none",
								stroke: "currentColor",
								strokeWidth: "1.5",
								strokeLinecap: "round",
								strokeLinejoin: "round"
							})
						})]
					}),
					open ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: { padding: "12px 16px" },
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								style: { margin: "0 0 10px" },
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GuideRestartButton, {
									ns: "thinking-levels",
									onOpen: () => {
										setGuideOpen(true);
									}
								})
							}),
							guideOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(GuidePanel, {
								ns: "thinking-levels",
								steps: guideSteps(THINKING_GUIDE_STEPS),
								onClose: () => {
									setGuideOpen(false);
								}
							}) : null,
							unavailable ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								style: {
									fontSize: "13px",
									color: "var(--dsw-alias-label-tertiary)"
								},
								children: t("card.unavailable")
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-level",
										style: labelStyle,
										children: t("card.level")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										id: "plugin-config-thinking-levels-level",
										value: level,
										disabled: readonly,
										style: controlStyle,
										onChange: (event) => {
											writeTl("level", event.currentTarget.value);
										},
										children: EFFORT_OPTIONS.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: option,
											children: t(`card.level.${option}`)
										}, option))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-subagent",
										style: labelStyle,
										title: t("card.subagentLevelHint"),
										children: t("card.subagentLevel")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										id: "plugin-config-thinking-levels-subagent",
										value: subagentLevel,
										disabled: readonly,
										style: controlStyle,
										onChange: (event) => {
											writeTl("subagentLevel", event.currentTarget.value);
										},
										children: SUBAGENT_OPTIONS.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: option,
											children: option === "inherit" ? t("card.subagentLevel.inherit") : t(`card.level.${option}`)
										}, option))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-enabled",
										style: labelStyle,
										children: t("card.enabled")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillToggle, {
										id: "plugin-config-thinking-levels-enabled",
										checked: viewValue.enabled ?? true,
										disabled: readonly,
										onChange: (next) => {
											writeTl("enabled", next);
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-takeover",
										style: labelStyle,
										title: t("card.masterTakeoverHint"),
										children: t("card.masterTakeover")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillToggle, {
										id: "plugin-config-thinking-levels-takeover",
										checked: viewValue.takeover ?? false,
										disabled: readonly,
										title: t("card.masterTakeoverHint"),
										onChange: (next) => {
											writeTl("takeover", next);
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-takeover-ui",
										style: labelStyle,
										title: t("card.takeoverUiHint"),
										children: t("card.takeoverUi")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillToggle, {
										id: "plugin-config-thinking-levels-takeover-ui",
										checked: viewValue.takeoverUi ?? false,
										disabled: readonly,
										title: t("card.takeoverUiHint"),
										onChange: (next) => {
											writeTl("takeoverUi", next);
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									style: {
										...hintStyle,
										margin: "2px 0 10px"
									},
									children: t("card.takeoverUiHint")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-context-ring",
										style: labelStyle,
										title: t("card.contextRingHint"),
										children: t("card.contextRing")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillToggle, {
										id: "plugin-config-thinking-levels-context-ring",
										checked: viewValue.contextRing ?? true,
										disabled: readonly || viewValue.takeoverUi !== true,
										title: t("card.contextRingHint"),
										onChange: (next) => {
											writeTl("contextRing", next);
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									style: {
										...hintStyle,
										margin: "2px 0 10px"
									},
									children: t("card.contextRingHint")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-downgrade",
										style: labelStyle,
										children: t("card.allowDowngrade")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillToggle, {
										id: "plugin-config-thinking-levels-downgrade",
										checked: viewValue.allowDowngrade ?? true,
										disabled: readonly || viewValue.level !== "auto",
										onChange: (next) => {
											writeTl("allowDowngrade", next);
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-upgrade",
										style: labelStyle,
										children: t("card.allowUpgrade")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PillToggle, {
										id: "plugin-config-thinking-levels-upgrade",
										checked: viewValue.allowUpgrade ?? false,
										disabled: readonly || viewValue.level !== "auto",
										onChange: (next) => {
											writeTl("allowUpgrade", next);
										}
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: rowStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
										htmlFor: "plugin-config-thinking-levels-default-pricing",
										style: labelStyle,
										title: t("card.defaultPricingHint"),
										children: t("card.defaultPricing")
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("select", {
										id: "plugin-config-thinking-levels-default-pricing",
										value: defaultPricing,
										disabled: readonly,
										style: controlStyle,
										onChange: (event) => {
											writeTl("defaultPricing", event.currentTarget.value);
										},
										children: PRICING_OPTIONS.map((option) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("option", {
											value: option,
											children: t(`card.defaultPricing.${option}`)
										}, option))
									})]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									style: fieldStyle,
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										style: rowStyle,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("label", {
											htmlFor: "plugin-config-thinking-levels-simple-tools",
											style: labelStyle,
											children: t("card.simpleTools")
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											id: "plugin-config-thinking-levels-simple-tools",
											type: "text",
											style: controlStyle,
											disabled: readonly,
											value: simpleToolsText,
											placeholder: "shell, pwsh, web_fetch",
											onChange: (event) => {
												const raw = event.currentTarget.value;
												setSimpleToolsText(raw);
												const parsed = Array.from(new Set(raw.split(/[,\s]+/).map((token) => token.trim()).filter((token) => token !== "")));
												writeTl("simpleTools", parsed);
											}
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										style: {
											...hintStyle,
											margin: "2px 0 10px"
										},
										children: t("card.simpleToolsHint")
									})]
								}),
								writeErrorTl !== null && /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									style: {
										margin: "8px 0 0",
										fontSize: "12px",
										color: "var(--dsw-alias-danger, #e5484d)"
									},
									role: "status",
									children: ["⚠ ", writeErrorTl]
								}),
								!snapshot.writable && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									style: {
										margin: "8px 0 0",
										fontSize: "12px",
										color: "var(--dsw-alias-label-tertiary)"
									},
									children: t("card.readonly")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(EffortSyncSection, {
									scope: piAiScope,
									t,
									readonly
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CompactionPolicySection, {
									compactionScope,
									piAiScope,
									t,
									readonly
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(ModelCapabilities, {
									scope: piAiScope,
									ocScope,
									tlScope: scope,
									t,
									readonly
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(DeepSeekContextSection, {
									scope: deepseekScope,
									t,
									readonly
								})
							] })
						]
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { ref: (node) => {
						if (node && !node.firstChild) node.appendChild(mountStarRow());
					} })
				]
			});
		}
		//#endregion
		//#region src/client/family-tab.tsx
		/**
		* FamilySettingsSection — the top-level 「起子插件设置」 settings section.
		*
		* One `settings.section` nav entry (registered by this plugin) whose entry
		* declares the `dsh-family.tab` child slot; sibling plugins (session-guard
		* first) contribute their cards there via `ctx.slots.inject('dsh-family.tab',
		* …)`. The section renders the family's own thinking-levels card as the first
		* tab and every contributor as a following tab — the same tabs-around-pages
		* pattern the built-in Plugins section uses (ui-settings-plugins): the tab
		* ledger is a HostObservable projected from the child-slot registry, and the
		* active tab mounts through `renderSlot(key, {}, { only: id })`. Each card is
		* a disclosure drawer expanded by default, so an opened tab shows its full
		* panel right away.
		*
		* When this section is absent the whole family surface is absent; a
		* contributor's inject simply idles (an undischarged wait never blocks the
		* client half), so plugins stay fully functional without their card.
		*/
		/** This plugin's own tab, always first: the thinking-levels card itself. */
		const OWN_TAB_ID = "thinking-levels";
		const NO_TABS = [];
		/**
		* Contributor ledger reader across shell generations. 0.1.7+ shells deliver
		* the hooks compartment (`useTabs`); ≤0.1.6 shells deliver none, so the same
		* projected observable (`hooks.tabs`, injected by the section factory) is read
		* through React's own subscription instead. The face choice is fixed per host
		* (a shell never grows hooks mid-session), so the hook order stays stable per
		* component instance even though the two paths differ.
		*/
		function useContributorTabs(hooksFace, hooksTabs) {
			const [polled, setPolled] = (0, react.useState)(() => hooksTabs?.getSnapshot() ?? NO_TABS);
			(0, react.useEffect)(() => {
				if (hooksFace.useTabs !== void 0 || hooksTabs === void 0) return;
				return hooksTabs.subscribe(() => setPolled(hooksTabs.getSnapshot()));
			}, [hooksFace, hooksTabs]);
			if (hooksFace.useTabs !== void 0) return hooksFace.useTabs((value) => value);
			return polled;
		}
		function FamilySettingsSection(props) {
			const { t: tHost, renderSlot, scope, piAiScope, ocScope, deepseekScope, compactionScope } = props;
			const t = tHost ?? props.tFallback ?? ((key) => key);
			const contributors = useContributorTabs(props, props.hooks?.tabs);
			const [activeId, setActiveId] = (0, react.useState)(OWN_TAB_ID);
			const rows = [{
				id: OWN_TAB_ID,
				order: Number.NEGATIVE_INFINITY,
				label: t("card.title")
			}, ...contributors];
			const active = rows.some((row) => row.id === activeId) ? activeId : OWN_TAB_ID;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				style: {
					display: "grid",
					gap: "12px"
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					role: "tablist",
					"aria-label": t("family.title"),
					style: {
						display: "flex",
						flexWrap: "wrap",
						gap: "4px"
					},
					children: rows.map((row) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": row.id === active,
						onClick: () => {
							setActiveId(row.id);
						},
						style: {
							appearance: "none",
							font: "inherit",
							cursor: "pointer",
							whiteSpace: "nowrap",
							border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.35))",
							background: row.id === active ? "var(--dsw-alias-bg-layer-3, rgba(127,127,127,0.08))" : "none",
							color: "var(--dsw-alias-label-primary, inherit)",
							borderRadius: "8px",
							padding: "5px 12px",
							fontSize: "13px"
						},
						children: row.label
					}, row.id))
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					role: "tabpanel",
					children: active === OWN_TAB_ID ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ThinkingLevelsCard, {
						t,
						scope,
						piAiScope,
						ocScope,
						deepseekScope,
						compactionScope
					}) : renderSlot ? renderSlot("dsh-family.tab", {}, {
						only: active,
						fallback: null
					}) : props.renderContributor?.(active) ?? null
				})]
			});
		}
		//#endregion
		//#region src/client/index.ts
		/**
		* dsh-thinking-levels — browser half.
		*
		* Registers the `thinking-levels` dictionaries and one composer model-seat
		* panel (`conversation.input.model`) carrying the per-line context-window
		* editor.
		*
		* The plugin's own settings (default level, enable toggle, scheduler bounds)
		* have NO standalone settings card since the DSH 0.1.7 line: the host renders
		* the Plugins settings form declaratively from the `.volatile()` fields of the
		* schema in src/index.ts, and the runtime values flow through the
		* `configForms` service keyed by the composition entry id. The former
		* per-plugin settings card was dropped with that migration (its seat no
		* longer exists in 0.1.7), including its llm-pi-ai model-capability editor.
		* DSH 0.2.0 restores a client face for them: the family settings section
		* below and the Plugins-page `plugins.bundle.config` card (same component,
		* same inject factory).
		*
		* All @deepseek-ai/* imports are type-only: collaboration happens through
		* cordis services (`configForms`) and slot registration only (client bundle
		* purity).
		*/
		/** Services required by the browser half (the common floor across all host
		* generations). Generation-specific services resolve through separate deferred
		* injects below: a cordis inject naming an absent service would pend forever,
		* so `configForms` (0.1.7+), `settingsScope` (≤0.1.6) and `modelDirectories`
		* each get their own inject that simply never fires where the service is
		* missing — shape-detected availability, never version-guessed.
		*/
		const inject = ["slots", "locale"];
		/**
		* The openai-completions transport's settings namespace, resolved per render:
		* its composition entry id changed shape across packaging history
		* (`dsh-llm-openai-completions` in the 0.4.0 fragment; earlier manual installs
		* used the short form), so both candidates are probed and the one the host's
		* describe document actually carries wins. A handle for an absent namespace
		* reports `unavailable` forever, which the capability card treats as "transport
		* absent" — that degradation is only honest when BOTH candidates are absent.
		*/
		const OC_NAMESPACE_PREFERRED = "dsh-llm-openai-completions";
		const OC_NAMESPACE_LEGACY = "llm-openai-completions";
		function ocTransportScopeOf(scopeOf) {
			const preferredScope = scopeOf(OC_NAMESPACE_PREFERRED);
			if ((typeof preferredScope?.getSnapshot === "function" ? preferredScope.getSnapshot().status : void 0) === "unavailable") return scopeOf(OC_NAMESPACE_LEGACY);
			return preferredScope;
		}
		const TL_NAMESPACE_MODERN = "dsh-thinking-levels";
		const TL_NAMESPACE_LEGACY = "thinking-levels";
		/**
		* The plugin's own settings scope, generation-probed like the transport above:
		* 0.1.7+ keys configForms by the composition entry id (`dsh-thinking-levels`),
		* while ≤0.1.6 hosts register the settings section under `thinking-levels` —
		* the same namespace the legacy card reads. A handle for an absent namespace
		* reports `unavailable` forever, which is the probe signal.
		*/
		function tlSettingsScopeOf(scopeOf) {
			const modern = scopeOf(TL_NAMESPACE_MODERN);
			const status = typeof modern?.getSnapshot === "function" ? modern.getSnapshot().status : void 0;
			if (status === "unavailable") {
				logOwnScopeOnce(false, status);
				return scopeOf(TL_NAMESPACE_LEGACY);
			}
			logOwnScopeOnce(true, status);
			return modern;
		}
		/** One-shot generation probe line (client mirror of the server's
		* installSection-style log): which own-settings namespace the family section
		* settled on, and why. Never repeats — render-time callers hit this often. */
		let ownScopeLogged = false;
		function logOwnScopeOnce(modern, status) {
			if (ownScopeLogged) return;
			ownScopeLogged = true;
			console.info(`[dsh-thinking-levels] own-scope ns = ${modern ? TL_NAMESPACE_MODERN : TL_NAMESPACE_LEGACY} (modern status=${String(status)})`);
		}
		/**
		* Client plugin body: dictionaries plus the composer quick-control slot.
		* @param ctx - client root context.
		*/
		function apply(ctx) {
			const locale = ctx.locale;
			const t = typeof locale.bind === "function" ? locale.bind(NS) : (key) => key;
			let scopeOf;
			/** One-shot guard for `registerModernSurface` — see its declaration for why a
			* second call is not merely redundant but destructive (double seating). */
			let modernSurfaceClaimed = false;
			const scopeInject = ctx.inject;
			const runtime = ctx.locale;
			ctx.effect(() => {
				const disposers = [];
				if (typeof runtime.addLanguage === "function") for (const pack of LOCALE_PACKS) try {
					disposers.push(runtime.addLanguage({
						id: pack.id,
						label: pack.label,
						fallback: pack.fallback
					}));
				} catch (error) {
					console.warn(`[dsh-thinking-levels] addLanguage(${pack.id}) refused by the host:`, error);
				}
				disposers.push(runtime.register(NS, {
					zh,
					en
				}));
				for (const [id, dict] of [
					["ja", ja],
					["ko", ko],
					["fr", fr],
					["de", de],
					["it", it],
					["ru", ru],
					["es", es],
					["pt", pt]
				]) disposers.push(runtime.register(NS, id, dict));
				return () => {
					for (const dispose of disposers) dispose();
				};
			}, "dsh-thinking-levels: dictionaries");
			/**
			* takeoverUi seat watchdog (4.4.1, desktop field report): the one-shot
			* mirror read at inject time was not enough — on the real host the seat
			* callback fires when `modelDirectories` starts, which can precede BOTH the
			* settings waist binding (`scopeOf` still undefined) and the mirror fold
			* (status `loading`). A static decision then never seats even with the
			* switch on, and no reload changes it (the service order is the same every
			* boot). Seating becomes an evaluation driven by every input that can move
			* it: the declaration, the waist binding, and each settings change — flip
			* the switch and the panel seats (or abdicates) immediately, no reload.
			*/
			let seatDirectories;
			/** The `sessions` face, kept for the chip's projection read (issue #11). */
			let sessionsRef;
			let seatDeclared = false;
			let seatWatched = false;
			let seatClaimed;
			let seatWatchOff;
			let seatHandleMemo;
			const seatHandle = () => {
				if (seatHandleMemo === void 0 && scopeOf !== void 0) seatHandleMemo = tlSettingsScopeOf(scopeOf);
				return seatHandleMemo;
			};
			/**
			* The level the session's last committed request actually carried, read from
			* this plugin's own `tlAutoSchedule` projection (issue #11).
			*
			* Why not the directory's `current.reasoningEffort`: the host derives it from
			* `modelSelection.next` — the selection the NEXT step uses, i.e. the user's
			* intent (`dsh-client-ui-model-selection/src/client/directory.ts:178`). With
			* `auto` picked, `next.reasoningEffort` stays `'auto'` for the whole session,
			* so the chip had no way to show what was really sent. The projection folds
			* the committed `request/header`, which carries the resolved level.
			*
			* Returns `undefined` — never throws — when the projection channel or the
			* projection itself is absent (older hosts, cold sessions). The chip then
			* degrades to the plain intent label.
			* @param sessions - the sessions face captured from the scope inject.
			* @param sessionId - the owning session.
			* @returns the last effective effort id, or undefined.
			*/
			const lastEffectiveOf = (sessions, sessionId) => {
				try {
					const face = sessions?.binding(sessionId)?.session?.projections?.faceOf?.("tlAutoSchedule");
					const raw = projectionValueOf(typeof face?.getSnapshot === "function" ? face.getSnapshot() : void 0)?.["lastEffective"];
					return typeof raw === "string" && raw.length > 0 ? raw : void 0;
				} catch {
					return;
				}
			};
			const takeoverUiOn = () => {
				const snap = typeof seatHandle()?.getSnapshot === "function" ? seatHandle().getSnapshot() : void 0;
				return snap?.status === "ready" && snap.value?.takeoverUi === true;
			};
			const seatOptions = (directories) => ({
				name: "conversation.input.model",
				id: "context-window-model-panel",
				priority: -1,
				locale: NS,
				inject: (sessionId) => {
					let directory;
					try {
						directory = directories.directoryFor(sessionId);
					} catch {
						directory = void 0;
					}
					return {
						directory,
						piAiScope: scopeOf?.("llm-pi-ai"),
						deepseekScope: scopeOf?.("llm-deepseek"),
						tlScope: scopeOf === void 0 ? void 0 : tlSettingsScopeOf(scopeOf),
						subagentScope: scopeOf?.("subagent"),
						lastEffectiveEffort: lastEffectiveOf(sessionsRef, sessionId),
						team: teamFace
					};
				}
			});
			/** Apply the current intent: seat while on, release the seat while off. */
			const evaluateSeat = () => {
				if (!seatDeclared || seatDirectories === void 0 || scopeOf === void 0) return;
				const on = takeoverUiOn();
				if (on && seatClaimed === void 0) try {
					seatClaimed = ctx.slots.register(seatOptions(seatDirectories), ModelPanel);
				} catch {
					seatClaimed = void 0;
				}
				else if (!on && seatClaimed !== void 0) {
					const claim = seatClaimed;
					seatClaimed = void 0;
					claim();
				}
			};
			const startSeatWatch = () => {
				if (seatWatched) return;
				if (scopeOf === void 0 || !seatDeclared || seatDirectories === void 0) return;
				seatWatched = true;
				const handle = seatHandle();
				if (typeof handle?.subscribe === "function") seatWatchOff = handle.subscribe(() => {
					evaluateSeat();
				});
				evaluateSeat();
			};
			ctx.inject([
				"modelDirectories",
				"sessions",
				"remote",
				"remote.session"
			], (scope) => {
				const directories = scope.modelDirectories;
				if (directories === void 0) return;
				seatDirectories = directories;
				sessionsRef = scope.sessions;
				ctx.slots.inject("conversation.input.model", function* () {
					seatDeclared = true;
					startSeatWatch();
					yield () => {
						seatWatchOff?.();
						seatWatchOff = void 0;
						seatWatched = false;
						if (seatClaimed !== void 0) {
							const claim = seatClaimed;
							seatClaimed = void 0;
							claim();
						}
					};
				});
			});
			/**
			* The agent-team write face, captured on its OWN deferred inject.
			*
			* It must NOT ride the seat's `['modelDirectories','sessions','remote','remote.session']`
			* dependency set: a missing `remote.agentTeams` would then keep the whole
			* seat unregistered (the 4.4.1 failure mode), and the model takeover would
			* silently disappear on hosts without the agent-team row. A separate inject
			* fires when the service starts and leaves the seat untouched when it never
			* does.
			*
			* `scope['remote']` is read defensively: the remote container may arrive as
			* an empty object on hosts whose remote services start later.
			*/
			let teamRemote;
			scopeInject(["remote", "remote.agentTeams"], (scope) => {
				const remote = scope["remote"];
				if (remote?.agentTeams?.setEnabled !== void 0) teamRemote = remote.agentTeams;
			});
			/**
			* The stable face the panel receives: reads the ref per call, so the row
			* starts working whenever the inject lands — no re-registration. Never
			* throws; a missing service or a thrown call becomes the message the row
			* shows inline.
			*/
			const teamFace = { setEnabled: async (sessionId, enabled) => {
				const face = teamRemote;
				if (face === void 0) return "agent-team remote is unavailable";
				try {
					const result = await face.setEnabled(sessionId, enabled);
					return result.ok === true ? null : result.error?.message ?? "agent-team setEnabled failed";
				} catch (error) {
					return error instanceof Error ? error.message : String(error);
				}
			} };
			ctx.inject(["sessions"], (scope) => {
				const sessions = scope.sessions;
				ctx.slots.inject("conversation.view", function* () {
					yield ctx.slots.register({
						name: "conversation.view",
						id: "dsh-thinking-levels.effort-trace",
						order: 25,
						label: () => t("trace.label"),
						locale: NS,
						inject: (sessionId) => ({
							sessionId,
							sessions,
							tFallback: t
						})
					}, EffortTrace);
				});
			});
			/** Registrant labels arrive as a string or a locale thunk; unwrap either.
			* A throwing thunk (e.g. a contributor whose label touches a service its own
			* inject never declared) must not kill the whole tab-ledger projection — fall
			* back to the entry id. */
			const resolveLabel = (label, fallback = "") => {
				try {
					if (typeof label === "function") return label() || fallback;
					if (typeof label === "string") return label;
				} catch {}
				return fallback;
			};
			let tabsVersion = -1;
			let tabsRevision = -1;
			let tabs = [];
			const renderContributor = (id) => {
				try {
					const entry = ctx.slots.entries("dsh-family.tab").find((candidate) => candidate.options.id === id);
					if (entry === void 0 || entry.component === void 0) return null;
					const injected = typeof entry.inject === "function" ? entry.inject() : void 0;
					return (0, react.createElement)(entry.component, injected ?? {});
				} catch {
					return null;
				}
			};
			const sectionInjected = () => ({
				scope: tlSettingsScopeOf(scopeOf),
				piAiScope: scopeOf("llm-pi-ai"),
				deepseekScope: scopeOf("llm-deepseek"),
				compactionScope: scopeOf("dsh-compaction-basic"),
				ocScope: ocTransportScopeOf(scopeOf),
				tFallback: t,
				renderContributor,
				hooks: { tabs: {
					getSnapshot: () => {
						const version = ctx.slots.getVersion("dsh-family.tab");
						const revision = ctx.locale.getSnapshot().revision;
						if (version !== tabsVersion || revision !== tabsRevision) {
							tabsVersion = version;
							tabsRevision = revision;
							tabs = ctx.slots.entries("dsh-family.tab").map((entry) => ({
								id: entry.options.id ?? "",
								order: entry.options.order ?? 0,
								label: resolveLabel(entry.options.label, entry.options.id ?? "")
							})).sort((a, b) => a.order - b.order);
						}
						return tabs;
					},
					subscribe: (listener) => {
						const offLedger = ctx.slots.subscribe("dsh-family.tab", listener);
						const offLocale = ctx.locale.subscribe(listener);
						return () => {
							offLedger();
							offLocale();
						};
					}
				} }
			});
			const FAMILY_CLAIM_DELAY_MS = 200;
			function registerModernSurface() {
				if (scopeOf === void 0) return;
				if (modernSurfaceClaimed) return;
				modernSurfaceClaimed = true;
				ctx.slots.inject("settings.section", function* () {
					console.log("[dsh-thinking-levels] settings.section factory fired (declared)");
					let claimed;
					const timer = setTimeout(() => {
						if (ctx.slots.entries("settings.section").some((e) => e.options.id === "dsh-family")) {
							console.log("[dsh-thinking-levels] settings.section: dsh-family already seated — stand down");
							return;
						}
						const base = {
							name: "settings.section",
							id: "dsh-family",
							order: 40,
							label: () => t("family.title"),
							locale: NS,
							inject: sectionInjected
						};
						try {
							claimed = ctx.slots.register({
								...base,
								children: { "dsh-family.tab": {
									kind: "list",
									scope: "root"
								} }
							}, FamilySettingsSection);
							console.log("[dsh-thinking-levels] settings.section: family takeover registered (children declared)");
						} catch (error) {
							console.log("[dsh-thinking-levels] settings.section: children claim lost — withdrawing (" + (error instanceof Error ? error.message : String(error)) + ")");
						}
					}, FAMILY_CLAIM_DELAY_MS);
					yield () => {
						clearTimeout(timer);
						if (typeof claimed === "function") claimed();
					};
				});
				ctx.slots.inject("plugins.bundle.config", () => ctx.slots.register({
					name: "plugins.bundle.config",
					key: "dsh-thinking-levels",
					locale: NS,
					inject: sectionInjected
				}, FamilySettingsSection));
			}
			ctx.slots.inject("conversation.input.right", () => ctx.slots.register({
				name: "conversation.input.right",
				id: "projection-data-hook",
				order: 9
			}, ProjectionDataHook));
			scopeInject.call(ctx, ["configForms"], (scope) => {
				const forms = scope.configForms;
				if (forms === void 0) return;
				scopeOf = ((ns) => forms.get(ns));
				registerModernSurface();
				startSeatWatch();
			});
			scopeInject.call(ctx, ["settingsScope"], (scope) => {
				const settingsScope = scope.settingsScope;
				if (settingsScope === void 0) return;
				scopeOf = ((ns) => settingsScope.bind({ namespace: ns }));
				registerModernSurface();
				startSeatWatch();
			});
		}
		//#endregion
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=client.js.map