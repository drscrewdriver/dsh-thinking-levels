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
			"appearance.title": "滑条外观",
			"appearance.hint": "预览舞台按当前选择实时渲染；拖动只改变预览，不会写入宿主配置。",
			"appearance.replay": "重播",
			"appearance.themes": "轨道主题",
			"appearance.theme.radiation": "辐射",
			"appearance.theme.mosaic": "粒子墙",
			"appearance.theme.neon": "霓虹胶囊",
			"appearance.theme.harness": "深海光链",
			"appearance.reset": "恢复默认",
			"appearance.effects": "特效",
			"appearance.effect.none": "无特效",
			"appearance.effect.stardust": "星尘",
			"appearance.effect.nova": "星爆",
			"appearance.effect.aurora": "极光",
			"appearance.thumbs": "滑块",
			"appearance.thumb.auto": "自动匹配",
			"appearance.thumb.block": "方块滑块",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek 冬日",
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
			"appearance.title": "Slider appearance",
			"appearance.hint": "The preview stage renders the current selection live; dragging only moves the preview and never writes host config.",
			"appearance.replay": "Replay",
			"appearance.themes": "Track theme",
			"appearance.theme.radiation": "Radiation",
			"appearance.theme.mosaic": "Mosaic wall",
			"appearance.theme.neon": "Neon capsule",
			"appearance.theme.harness": "Deep-sea light chain",
			"appearance.reset": "Reset to defaults",
			"appearance.effects": "Effect",
			"appearance.effect.none": "No effect",
			"appearance.effect.stardust": "Stardust",
			"appearance.effect.nova": "Nova burst",
			"appearance.effect.aurora": "Aurora",
			"appearance.thumbs": "Thumb",
			"appearance.thumb.auto": "Auto match",
			"appearance.thumb.block": "Block thumb",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek Winter",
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
			"appearance.title": "スライダー外観",
			"appearance.hint": "プレビュー ステージは現在の選択をリアルタイムに描画します。ドラッグはプレビューだけを動かし、ホスト設定には書き込みません。",
			"appearance.replay": "再生",
			"appearance.themes": "トラックテーマ",
			"appearance.theme.radiation": "レディエーション",
			"appearance.theme.mosaic": "モザイク粒子壁",
			"appearance.theme.neon": "ネオンカプセル",
			"appearance.theme.harness": "深海ライトチェーン",
			"appearance.reset": "デフォルトに戻す",
			"appearance.effects": "エフェクト",
			"appearance.effect.none": "なし",
			"appearance.effect.stardust": "スターダスト",
			"appearance.effect.nova": "ノヴァ",
			"appearance.effect.aurora": "オーロラ",
			"appearance.thumbs": "サム",
			"appearance.thumb.auto": "自動一致",
			"appearance.thumb.block": "ブロック",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek ウィンター",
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
			"appearance.title": "슬라이더 외관",
			"appearance.hint": "미리보기 무대는 현재 선택을 실시간으로 그립니다. 드래그는 미리보기만 움직이며 호스트 설정에 쓰지 않습니다.",
			"appearance.replay": "재생",
			"appearance.themes": "트랙 테마",
			"appearance.theme.radiation": "방사",
			"appearance.theme.mosaic": "모자이크 입자 벽",
			"appearance.theme.neon": "네온 캡슐",
			"appearance.theme.harness": "심해 빛 사슬",
			"appearance.reset": "기본값으로 되돌리기",
			"appearance.effects": "효과",
			"appearance.effect.none": "없음",
			"appearance.effect.stardust": "스타더스트",
			"appearance.effect.nova": "노바",
			"appearance.effect.aurora": "오로라",
			"appearance.thumbs": "썸",
			"appearance.thumb.auto": "자동 매칭",
			"appearance.thumb.block": "블록 썸",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek 윈터",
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
			"appearance.title": "Apparence du curseur",
			"appearance.hint": "La scène d’aperçu rend la sélection actuelle en direct ; le glissement ne déplace que l’aperçu et n’écrit jamais la configuration hôte.",
			"appearance.replay": "Rejouer",
			"appearance.themes": "Thème de la piste",
			"appearance.theme.radiation": "Radiation",
			"appearance.theme.mosaic": "Mur de particules",
			"appearance.theme.neon": "Capsule néon",
			"appearance.theme.harness": "Chaîne lumineuse abyssale",
			"appearance.reset": "Rétablir les valeurs par défaut",
			"appearance.effects": "Effet",
			"appearance.effect.none": "Aucun effet",
			"appearance.effect.stardust": "Poussière d’étoiles",
			"appearance.effect.nova": "Nova",
			"appearance.effect.aurora": "Aurore",
			"appearance.thumbs": "Curseur",
			"appearance.thumb.auto": "Correspondance auto",
			"appearance.thumb.block": "Curseur bloc",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "Hiver DeepSeek",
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
			"appearance.title": "Slider-Aussehen",
			"appearance.hint": "Die Vorschau stellt die aktuelle Auswahl live dar; Ziehen bewegt nur die Vorschau und schreibt nie in die Host-Konfiguration.",
			"appearance.replay": "Erneut abspielen",
			"appearance.themes": "Spurthema",
			"appearance.theme.radiation": "Strahlung",
			"appearance.theme.mosaic": "Mosaik-Partikelwand",
			"appearance.theme.neon": "Neon-Kapsel",
			"appearance.theme.harness": "Tiefsee-Lichtkette",
			"appearance.reset": "Auf Standard zurücksetzen",
			"appearance.effects": "Effekt",
			"appearance.effect.none": "Kein Effekt",
			"appearance.effect.stardust": "Sternenstaub",
			"appearance.effect.nova": "Nova",
			"appearance.effect.aurora": "Polarlicht",
			"appearance.thumbs": "Griff",
			"appearance.thumb.auto": "Automatisch",
			"appearance.thumb.block": "Block",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek Winter",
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
			"appearance.title": "Aspetto del cursore",
			"appearance.hint": "La scena di anteprima mostra la selezione corrente in tempo reale; il trascinamento muove solo l’anteprima e non scrive mai la configurazione host.",
			"appearance.replay": "Riproduci di nuovo",
			"appearance.themes": "Tema della pista",
			"appearance.theme.radiation": "Radiazione",
			"appearance.theme.mosaic": "Muro di particelle",
			"appearance.theme.neon": "Capsula neon",
			"appearance.theme.harness": "Catena luminosa abissale",
			"appearance.reset": "Ripristina predefiniti",
			"appearance.effects": "Effetto",
			"appearance.effect.none": "Nessun effetto",
			"appearance.effect.stardust": "Polvere di stelle",
			"appearance.effect.nova": "Nova",
			"appearance.effect.aurora": "Aurora",
			"appearance.thumbs": "Cursore",
			"appearance.thumb.auto": "Corrispondenza auto",
			"appearance.thumb.block": "Cursore blocco",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek inverno",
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
			"appearance.title": "Внешний вид ползунка",
			"appearance.hint": "Сцена предпросмотра в реальном времени отображает текущий выбор; перетаскивание меняет только предпросмотр и никогда не записывает конфигурацию хоста.",
			"appearance.replay": "Повторить",
			"appearance.themes": "Тема дорожки",
			"appearance.theme.radiation": "Излучение",
			"appearance.theme.mosaic": "Мозаичная стена частиц",
			"appearance.theme.neon": "Неоновая капсула",
			"appearance.theme.harness": "Глубоководная световая цепь",
			"appearance.reset": "Сбросить по умолчанию",
			"appearance.effects": "Эффект",
			"appearance.effect.none": "Без эффекта",
			"appearance.effect.stardust": "Звёздная пыль",
			"appearance.effect.nova": "Нова",
			"appearance.effect.aurora": "Сияние",
			"appearance.thumbs": "Бегунок",
			"appearance.thumb.auto": "Автоподбор",
			"appearance.thumb.block": "Блок",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek Зима",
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
			"appearance.title": "Aspecto del control",
			"appearance.hint": "El escenario de vista previa muestra la selección actual en directo; arrastrar solo mueve la vista previa y nunca escribe la configuración del host.",
			"appearance.replay": "Reproducir de nuevo",
			"appearance.themes": "Tema de la pista",
			"appearance.theme.radiation": "Radiación",
			"appearance.theme.mosaic": "Muro de partículas",
			"appearance.theme.neon": "Cápsula de neón",
			"appearance.theme.harness": "Cadena de luz abisal",
			"appearance.reset": "Restablecer valores predeterminados",
			"appearance.effects": "Efecto",
			"appearance.effect.none": "Sin efecto",
			"appearance.effect.stardust": "Polvo de estrellas",
			"appearance.effect.nova": "Nova",
			"appearance.effect.aurora": "Aurora",
			"appearance.thumbs": "Control",
			"appearance.thumb.auto": "Coincidencia automática",
			"appearance.thumb.block": "Control de bloque",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek Invierno",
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
			"appearance.title": "Aparência do controle",
			"appearance.hint": "O palco de pré-visualização renderiza a seleção atual ao vivo; arrastar apenas move a pré-visualização e nunca grava a configuração do host.",
			"appearance.replay": "Reproduzir novamente",
			"appearance.themes": "Tema da pista",
			"appearance.theme.radiation": "Radiação",
			"appearance.theme.mosaic": "Parede de partículas",
			"appearance.theme.neon": "Cápsula de neon",
			"appearance.theme.harness": "Corrente de luz abissal",
			"appearance.reset": "Restaurar padrões",
			"appearance.effects": "Efeito",
			"appearance.effect.none": "Sem efeito",
			"appearance.effect.stardust": "Poeira de estrelas",
			"appearance.effect.nova": "Nova",
			"appearance.effect.aurora": "Aurora",
			"appearance.thumbs": "Controle",
			"appearance.thumb.auto": "Correspondência automática",
			"appearance.thumb.block": "Controle de bloco",
			"appearance.thumb.deepseek": "DeepSeek",
			"appearance.thumb.openai": "OpenAI",
			"appearance.thumb.claude": "Claude",
			"appearance.thumb.gemini": "Gemini",
			"appearance.thumb.grok": "Grok",
			"appearance.thumb.kimi": "Kimi",
			"appearance.thumb.glm": "GLM",
			"appearance.thumb.qwen": "Qwen",
			"appearance.thumb.minimax": "MiniMax",
			"appearance.thumb.deepseek-winter": "DeepSeek Inverno",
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
		WHALE_RUN_STRIP.frameW / 2;
		WHALE_RUN_STRIP.frameH / 2;
		/** Strip footprint in CSS px (asset is 2x). */
		const STRIP_CSS_W = WHALE_RUN_STRIP.frameW * WHALE_RUN_STRIP.frames / 2;
		WHALE_RUN_STRIP.frameH / 2;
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
		//#region src/client/effort-slider/runners/deepseek-winter.ts
		/**
		* deepseek-winter runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/deepseek-winter.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const DEEPSEEK_WINTER_RUNNER_SRC = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAABDAAAABcCAMAAACvM7UWAAADAFBMVEUeHSlhV2xUUWpeY5SdkaEhI1lYUWodKmdcZJkkJVInHixSWY+em6UeGDJmWW8oV5xbLWKbrt8zOqw8UJ1GPFk5QXjg3+k1Vm+wwd+EcY2faKGTjJ85QXmtreM4R4ZpZhdlkNxEPFozO4FaXfBlaZtwGRiIbXghH0w7QXpFN12KbHH/AP8JfPpkqaulcXEVEzg0PYPezeHFvOKUj6fCmq9QMTiFe5H/f38bYhT29q7lpaVmLKf/AACs8PD4tvNqrPn//382PYGqonMA/wB///8+UZJ6hrH/f/9gbcGqVQBKKzjk3+d/AP+/vz8zM8yHfpdBP4GZzJn/qlV//39//wD//z+KaHB6gaFugbi6tsViecbi2uMAAABZaLP79vpISJDy6PFSVJY1NXVPWaUqKmlqdLRka7A6O4TOxtVsZ5Do2uiNiKwoJVdthtFlecbX1+07RYtLRnMAAH6tqckaGE6vpre4tc3Huc2YlbH+//+nmbDNyugCATV4c5WSl8qHeZVkW5AAAFR+fn5adsc5OnUAAP8zOHKPhJnY09xAPoXw1ttZVHYyN3EIByxVVFQhHVHzyNNDPG0oJ04xN3AnJ1GyuORccbpchtRlWXUmJ1RVVapiXKQvN28ZGkkYGUkDAQ84M1knJ055grQ7OzsVFTUmJlUxN29rktqZo9OFe6Y6RYiHi8VLVZQUFjJJVZQVFTd/f/8mJlcKCS8XGUgvN21bYpZwZHk6QnpKSG4qKVI6RodCSIsXFDdKR2s2NFQ6RodVbMIOCjO6wulMSGlSZaw5NVJoZ5UaG0lDSo0VFDoHBA05R4gnLGUqLGUAf38oK2QXGUwoK2RXV3ltaYpYVHFISHBYVHGoi6ZLW6PIp7hDS4vpu842NFUbI1T//wCnm8U0OFKpqapHVJQcIlEPDEUbHGXJtbomJTdqZ2sAVVV1leMlK2RGVJSOhZNLSGpFOldOQ1l5do7d4flsZ4Z8fbIA//9DTaO3sr1/AH83NVJWVHUdIlUAAKoTJVLFrMcpJzFP+r2kAAABAHRSTlMRniAY5OVkG6Wj+lwPVN4REvYG9mShCxD86genZQlTBfuV1gTYC+xezdylAQIFBZKg9ftq/FmrAgUEBAQBBAQFAmEGAQKY3wL9A/12AgQFcd0FAwICBH2/bEO4jQD7/Pv8+/r7+/z8+/z7/Pv7+/v7+foC/Pz7/Pz7Avz8Cfr8+/sDAvoGAdH5/Pz8+rAsA/z8/FCQbvz6+/uPA/xObFEo+jD7BC+ucPr8/ND8zhSxTwLRTDAx+/r1rw2u0PyPT5L6/Pxx0W0IjLBs/G+N0QKvE3EKz5HRrvzO/JP8jC4B/BMEkE78+/otBwP5TnLSUvv60PiuBwH8+gIxzm0DEvwQf8GwNgAAj0BJREFUeNrt/QdgHOeVLoiCCAxiUKCilSxZjmOP7Ul3ZifP3Hv3bnpv973dF6u7uqq6uqu6OqLRGR0QGyQAkgikABIkQZCACOZMilGiKImycs45WzlYsiRL2u/8f3VuUADkfTPvrtoWRVHqH3845zv5nBrhu893n+8+332m+an57gq++3z3+e7zHWD8+/80dvw72ETLm43fdoUVK1a0fPea3wHGd5//Q9Gi6NfZfu4ThFjjv/UuOr57yz8yZTR+WwhvbL2vtfHbLtHauuJbAsYe869v8VkLCv+WBIZTxNZ+6yWEtd+S0X7+u8Y/fFvK2PhvS5itrfRr74beb3GTK3CNGwZODPR/u53QL7/7dlrKij2xPa3faoU3Y0Jsz7ckiz2x+/7Q+EcTJ//mn45/Ww3jj6G3xvivHf+2u1nxrWRrS3u7ENvXo6sHe0b+dJZLtN6xWWgePnKs54sXZrkCbjLWPHiDsX3s2IOLZn2DseZnxsKrw+rA17MkyZaWxhV/NLr41qj1xyCLb8ntvbu/DYSzz25A+IZvt0TvwFMD67+erYbRfAfIUxjctePs4GwRs/2Ndlzn+iO7Lnl5thhFu4gJGy45O/vLaH7jDhDEhiO7zj74wOw1RuFaoXdiYKK/ZtZqliD06wmfz7dVvFhon8USm+mX/Z8HsYan8+aOWVJoszAR9SUSvtXKxKx2AbLaJPQHbTiIzzI4Kz5pBJt+LOw+suPhHQObZvsi7Xe0x4R9oPANs3yRxs3t7S1Y4ezAy7OXP5tx/o0PDgy8XDv7JTYLNy84qKpSz2ffgkeEBeqFq1erA7MEruY7WjcLz6irV68e21YrrJgNYHD0viR1OnF6rGfn7C2s3kdTq0+vdgysEH44O4Mdn2cMLKEONDfOXtFbEF2dWL1922cdsxEmJA7vEHY/nEqlHPfs7JiVmrdxyxZhvg2setrnGRAumpU103+VcCLhS/hsH6pfCDfP5jGO1F945cM23+nTCZ93drvoPRINX3kDHSTh89wzu4Mw8EyePu3zpbZt6pi9eH/GCINJeppnr3p+kVy9+vT2bZtmp2O8SWyyIbl161a1Z17HrI3tmgVhn+9Dn7fz2lmx2e/pl9sJwm02x/pZIQbb+1VBH2jLp/b8d3+YOWBghX1z5+6fCFvZGg/OjjD23X5SOJKgk5AwmjcrvJl72/7bsQssgV20z24X7zaz+/TZwKp/mC119RpYwfqh5YuZ7wI/cvCG4IUfZYnPfMSqs3nVL24Ihj9IfphgB1k/C8CI4THw5TBdZmKrfIDrLDNCzueaHz0NugyTfpFYLT07i4P8Xth0pL7+o24f3YVVnc1B2IXO3XR7mJGWY8Ms6KJVmLfh9pP7VKzwoS3V83fnz84htZGTxYcfemdJnMLGXmFj1Mp1vv7ZrbF47sLeD2xA8MSHqQWz5JHbFu57mImzhKfnhxWvOg0No7knejoR1U1JMgth1ALdYmv49MNJuozEh54HZwMYzQPRyxMG38WHqXsg5mf+GTbCifputgQoQ/jDbLDikvr6+Ud8uV3M+C7ahQ0wA3wJEDike0quFdbO3JLoHfsQOwhDv/BdnjraPnNWbRE2OpgYwgofvHRiJLZnFvbMvjFbgpbwJZK7jsxKl98j9KxmsEXgFTw2T1gxC6Vx347w6mASjwp2VzfM/EUaY809qXBYv5x2YUsNzIosmhckg/WfnyZ97cOt98yOUweM8IWfa8zAu1CsnflddBCBX+6LRmkFyOXZgGcjljjtCxlsFwll+LnGGWsYzcKdKSKMBFtjtTTyXN3MjfaB1USaRBYgD3/tzE/SLKw3IFA/zO3irefaZ0XhuEmN7eK0NDJzh2+L8Ozh1ThIkC2RsLw884P8Qug5TWcgZr9hYPj12ZjswvoU4/aEL/zIxBfNsyHOeUJnKqhGEzabQR62upmTVkvjFmn16lTYhiXIp/Tlitk4TSWfeZCH5w9senFWUY6fEJ8zwgqqA4t+8YuZX+cXuE4be5Rg9JIXZoFaLf+3BSmiLCLw06ct+4XmWTzqF1uxC0JgWzgoDc5iCeIRoiuIdVvQ0Ceea5mNFFAZaQJ8g2P6cK0wc8BoF+gyuDBSb3h0JPbG1TOGcAgSonBwfOLhXZecnJV/bkHqQ3MXSexCuOPjWfCZwaWqzweR2B+beZQDTzJGtIV39UWTO96alcdz2ONbHSRbwNhPQYJZmMvNm3akDD3aZfXNp3++aPPMwzSCsKmhyT3qDtu6h08SDbTPVEtpuVkY6ZQflbo168PczzdjEl/xkNDj8ehZaFvdiy/FQepis8Ac8TRUFKvvw+DAhv2L6hatnYU4IwK3gi4+2N17wcd1v5v5Jmo6ubXts0UvueRZYVZRnh4uDH3W4ILBWfl//yAs2MoM9oQvOtw7q0hLu7DY+JAJdmt4eGPvrPIw/rr12W0eoz4INqnf9zHib60ds0BPKWUYZGb+Z/zj7ARJv99jGGwXu+t+EZsFYcCc6NyeoiV80V4hFqtrnUUost+Uqr7U+ubm2Zjczc0PDOzobBiFDv15f83fAU5/P1P8BWP2NzQ0yLLme3T4GZLuM3MBd2CBjRt6DouS5JdUSRL9P5nYyP50ZpvYP7hAFiVZCkp+sXP45IwVz5thBz0D2JLlYFju7Hnm9juEF+pmSl3zXpxQDgb0rM368L7aq4XYxzMGnbWt/dJ29QPgb3i49VLQxUMzJfCOxv9tXD2digJ0Erfhnx9qmZUgUU8HowQaH9HdzMqp3y8FU8kodAy2xKyct72Ht6aSBrbxAV1u4ywAA9/ZuX68pzOg2R6+6+Ss0g8okrlg/EgnHBCP7q65Nh/ynll8Y9Od448exi4+3/0ZBNqLH89iiS0LGi55NKBZd+yrWRGbufMAgBG7qtM9Guj2WfW7WFS1dRZhmt17OwNygxEMiI/2DL4+Cyf2xvU9oqRYFEVVLJK/c3jG8mjjnZ2SxeFVLRaLgr8cDuUnd830RTcOyyK+7PBiCa/DooiPzp1pBsLNd40DccxNKJLYifSvuhdneqGvNzTJh+1qWDoc6IRojs3Cf9DfsLdTDoSDcueC4ZOLhNr2matsEz09j32etWrD/Zu+FmZB4WtrXxjY9pPHPjesiQWLZ2OokmCOzbtn/Mjn4JFdGzYJs9kFZPumnp5LjoyGbTt2b6m6RM03Znc23zXeKZEwih6UpM4FvTNFDAqHLmZLyGpKFDt7iMBnhn7kt9493AmRKB+MQiR2rq+ZKXHSD+xd0HCYDpKS/IchEoUZurfwA1+AUAWNi3wX4yNvzFRpFHYzXiUGIW5zWI7BTpzBUYhT75SJySyqCkZTaSlxHGtcMH0l5y6+APs4GLs6LGLnYiH2vemj1p2yYil8HA6HapGHBeGN1ulfxfp7Rb4Dh8NcRMJlzAQwYDzsG6fDOFRcJ+5D/MlA3czYBFKjd30nQZ9iwlbPCPSUmRLGZ4OgLb88Ngbi6FywYfNsUr5GSJDYjajs7+whAp+hRAOf7ewfB5P4iTqlzuHds0o76O/pFEVZioqkNvZXQkbNuW12oXeYPQgjcQeRp3TJuzOh8GaS67QEvsvpAs96+4wy6khXxpsSWRCTqEyenaidKWTctRdkoaqO/C4GPpup3b1+r59YzZFjVeknc2PTXwIn7h2XGU44LPwyHF6HEpi4VrhoxXQrfx64Uy5iU7aMKsny4N8IsRXTEyG9e6WiBYjVVfollXwG/3rR9Ph0d6eSe02+ECkrktQDoRRrnWYyyrhoKf84pNHboSJsnjZd9GIRR+kKcn8h5XI6T7JlvAB9Dg5bz7wgNM6Iwk1tSwVs4UWB4J1zZ4LgLOt2fQO/D4ZbFkUerov9/QzlESzEnCBhcuQn78ZmQuDNHDsLu4AY6Xk3FqudLmDATu0FeeY4jNO56lVIktRMX2srkkUOvpZX2gv0+7p12udY31lE48SpqkeyI+n06+nvYt+9ksVRxGjYhUVej9Vbpr2Luwq7yC8SwF1cMG15cpdc9G3VoXq9RGKOXVjgjQumxe377lXU/BawHW9qu9fj9XrUYXKcrZjGMXbLlvwKqugOONTtq1cnTofDq/UFc6dVzBYT1hfxOpwYFocHeWwpz4WpTtJjfzgNdt28z9wGXaNCwsCznVjNo6+fripN1OnPnYVRBT2wpIjDsAk2b54uackFsjD/fljuPHmtcMfm1mmTZ7G25WBi4DDe44V2YUYUrqoF7FMdUufEoljzDJi9WG80NyIOT5/ASfyuL19CdYjP1Jbm6EwNGI1Ilu1UHEWHoA+UP+ng56CsRdO6z9hdWKKYy+hWFEU5eKQWoqR1WlexpYRR2SYcqiRadgD63vj99EgLkkgtsLmDI5di+RxKxrR2cXOpRCQCUT2AcsWxAwZWbFqPsnGBWLgKOYCTpIKrVwdTq1Pj+zZOQ+VqrBEWy0U34T4vYPGGKSEjFQzrH8zZeC5XK/eLMrwwWYv+1nT8VmU7PFwaPi6fLfzw3OkQ1gKpAFqWpvPcioeyKVaHg+Fw/J0578a+iTQ6hLo7/Y6CBHGfJ0PDQWbL6lQwlfnoto3TqQxpITXHkV8Dj6Omtm73bE8RbO0XYg9Nx/nZOy45ivDXoXo8cOhYUsirnmZ5SouwZa/kUEsIFCso0i5Q59rpwhZoa02R1khKgiJJj9UJV2+eLniOS6paqq/REkfg1NncMs1kqful3C4KGGyRPq8V/n7zimkARkz45WFGWPxKZVlRPanVIPGtF6b6hrdM60LbF8hFKiMt4U0Ft25NpVYbe/dNs0xncW4JB1vC4vWmtmIXF16Ykge3TA88d9uhT5g44YCB5nBsDwaDW8Gq8uJpCbRGYeO9RQeBYIYwpKvwbE0F7ppe1WnvXsWbfwz/8fPc3u1IiE5oYU0Lh+uf2XiO4pUW857u8q/Jiw9VufU3TZYUXOKar8tls1ltofkbv/FC98l5zZtgT77V7UH+QERz2azs4/urqZ61g1IvuOZbwAtwRtNvjlsuBORENL6EK35dTWvrFCKo0QzTLBC9eeB2SLdiiRQio5Gw5tOQhhA9MS2dUWbk7WCLNJ0HwghSSDEcTESjHywmF+A304Vs8RaoE0uoQQZbqWDyg0f2TYcwVtA2vDlHjEgS2pPaStpWMLB4utXI+zoL2xBhYzloie2e1akFG6ebl74vdxIH1/kUUvo8XoDnvukqKYsLqqdDOQz/g3f71mAKW3l047k0DDzpfT9n73rZnWLBkMCrnud2bD9toyeJJCJads6WqVWTjhyFLyiSyg4RS/wXD8WewCS+sPbBM1Mbm435vi5Fajzugu0C6UYJ7MIXDGfn9E6jr8DuvPpLfpSm844r3tU22kXEF9HeQfJU7BtWaKQHKVKUmo4fVzyIEmtBcHtXODQfdvOfVF/hd7+7j1fSb3EreRGiWMTjt4pbfcQiJqv6ov3nTM/+ORl3/hJ7PeA+eCEAp8vkdavV9s6W6mvcvH79BjzXA3QTBZPo+ecfV8dSeE9idUIcWsj22DeIsr8uwguHYahSwHIh6MGW34U1fEL4p3M71n4pqgXzEqzqllI+l6b5XOYK2pxzSKOOtaV0QUfhmEOqUoJdqC3yzuKp4v8r9qxtydNFwZcD/D2ubPcxbYuu1Bf6YONU4rQlR98twPDcArQEtC0vZfX9GbQtLRQ9cnJK0Mk7STroJPkblRBl9qpbsQ2ojVoo9MEzNVPzSGP+SrELR55JVtIuiMCDwWg4/Gk9OHUqOfJm7iBCzZ3+EuXVDYUN95mgJULvPPNZvvyrZgofdscKEy9MJ7Z0/Dduz2q6zhxpRAeFc3jV0VggJtwpOYp88XhVtydRkGc23zs153QNkQX3S3+xR0qhJU7bCgRqA5+9OGX3Dm6R75NLPCgQiSqWAH3mWHXxFK/KMnguailawvzYf+NOnYZQzclla/TEoti5Y03QL/K0uf3CSRD5ahfbAuNS+iW+r1reaKPQf/8992yg36yXC+rF85GvoKYRbJpbsNEa4PZYNWXzHkliQcstReCbWrVq1dNQknKagdXGFwG7VztK8z2dPQP788zObtKIrFoVwS7CwUgeLWgbxuKqDv7mDev7mZRZ7M+7StXnv4rAKFudiIRd+T3YrF2PnFN/bREKl8EMfgaeiUSkK78Pa/T2c7k+i+nC5DX5eAAQnkdwfK4QzoHh7ZxTDxcMXaZteRmPdNk4+oZOLJpa6Wtv4UvIas4Hrlj8ROCrfYlIwsb30QUhMLXv8wdvMja5y68WOWGwC/CIj3jExgn8tlhMOOdBOoQ7xTUFHqGDqLQLUDgDcV/o4hyPlAPGhp6e4fUsIVws8nRCQVLVracTOSZjn9Dt/2vV+9y5ZQNR1s7cEtyVbxiGfhApdeEuThjsU79xilft3b+ptyBH+E2o2+EX07GLiMtavIupXrW5t5kluxbhhYrMLVVPJXyar2iJT+cK/8sU1UC93Lorps7ng7gMlD9EfAUWsWonqgcYvrhnYKC/GY/SoOS9OGCzVcELV4e1Ijajv5b0VrUEOgmur1//J71FePE0loicJt3Alhft9HdfddHcyb7nHxwvcs6xJVaH467iLdBhPl1cSeONwm56S/H+TRtKd/F0ZHUimIccU1Ox1u+sxuQbKFPs3vU/yD0IbG52F1giomkFPYmOFL+9Kl18eT9gi1LVzG2wN/0KwMfAM2grvtDk4qq8+sDu9f37GYnZC9S5/auvnvdABoTDvvwC+N+c6nb3zi1b8FQ/gJNvd1HIavt21QJNyReJFL1I+Jlz6Y3N3BIo8JkKj+t2ny+iFbEZeKR16v5L7YxJ8v45xiO0CwBf/lmtocHqpVcP7KeD7GlpNhUlcw3DIQXUxIeJErXxpPBQVcCg7UudG/Ir0Emep1cN01X4Cg+CxYzd1Y6ypVP0+ylfY31hCcvzTz8NwvD5tHAxYYBJqutsPX7Es3s2mMzOon8W2sVXKLjKC1XzPtJVL3TnPT0/8f8ESwj35jnVsp2kKg6iRXwlS0BNqVZ9dc82v79nsDe/RF4w0y7yb8pvNXqykraANHQFyrb1xdgZXE48sjqolaCFeRlTcDtaJCy4X8lbmMZyzqlFAtWmMWXl09eFKQHDYi9onXAlwUW59fl4HrxtkXjGIBKppqYQt0P+rbHsteevwpuKRCJh+IKK4NsVIW+K1XdxpRxoERawA8gLTG8QBcmfJ8gJQ0/KXSOtwTAHT9JaucR6cn9LPfNu7izoKE/TfYYTxKd8DVNVsj1cVTcZZtoWCmNzKh/8+F/hUVeRDNDM6zBxuCr+NgoPiuI2UFZHXpCAOpm2FYT+HE6UEEZBNJdIgXu2dfYMFokzok5a4qsUCXZXMXXallRzArcKg/JPeiZ6yd8p5y+D7WIr5GFYK4Zfa/b1KrtozR2kYN/lD3KaX0aR3phdLDxXARiIi3DC9t/VWeARkCcpr4mgr4zCre9UJnFBc2a+PaVnd5H+C059+mk4lAgubMVHsc2pymfkE0Mm0Pp786hnUVctp11owWLBzv66snKJZmGDZErVYaVg6hKzfwUV2lcgTy4Ws5sq1oCf099GB+kczLEqXsRDFA5FnhRoWwE6iTIqXSH5XUgLCnehgs9QXolM5PwWXFo0QpcR+nE16OMvocoFbvekng+mjDE1lD+Clg4EMkh6t2q3Vy6xQhjmRnJR9C8VVrePSfpBPW7jJ3DpbvdKdx/2Yf2gqsrnZ6EhWVSLlvBs13VJD+euMWQE3H0GHavqq37BUwzc/nzALEh4E4xGI3mqcGlZPU4s57tuSsBwWDrzqpLDkYo8HQF4hrUi6oZZQXbN7dWu834H6d7+4QWSo0iOPP0Vh608fHKDINI/5YtIw815QeLg1Bk5XSxHctL99SqkxZZQ4JDceG9uAYvhWr6cS5IShQ2v80EVD9lzQuct+OKx9QVxplrGljMeYV6pAngyNWVn5Ys8J/QwN+tw3f4itXGVi3aR11Dy+EugE6sGGMyUUdyFxAfV83wwiHKpYoUvGmeiJFJprDbCccGZxK2UCiOItKJHdYVCTOOJ7hZ+X0EX+8wUQLeYi2w7vNshEVfjfwW8cRlxkirWcCV8NnPSIgov8BmimCQRwwXUstlCBmPVrhMcPstgy/QAOQvpjDhIcGswXGRMaGmDvbCvkjxxEM5mRazqSKmO1Bj4LKuZm9D0PneT2wCFuh6pJE/UG/NMHmdBgY6m1O2oAVEsjDldtlBgdKXdaZcN3Mlj1ZJ5ufYtFXmgo5drQQojWvwGkUMo3WeXlyHDT8R1PFxV0bmXJUIWecaCwZAh0R9KIfYaWnrlSrtst6ex3keV5NlISgpLSSpofNGUgw4i6UFuA1gj3W633R0gNJ5TfQnG5X7SwbnjILUakdSt0aSRJ24t+p67L04381E1C68nF7Fry7noUkEQONaI5KWhK5IO6ETvvkq6yEO4cv+4VJACcKCAS8IFzdUVihP6Wl3XCf+hUhZxwvZvWKDkAj1Y4tcIl4ULCpvNFQ4lXFNIAdoFfdf/xbBSLItwEKaCmwTuCsYZm7nmTrEEviyN36sUeETTIM9WB31FFI6DuJjm+Vw5YDQKzTIPvha5GlNh5PaMJXUjp6xpaWml253GGlDZ/kOlVOV0KZXQlmM7MUkoB3kuEIbbbdBl3FZxEtqFpZRJaBewz5KFXVgjmb4mtztLwvFElSfJ6Wn+/HVaokGHh7Gqy2oa28lRsKru4tZqpRgwl5ALOoqRGPMYyaRkaKYYMgJ9uIskLfFItSe5t/wu1FA0PCayJGSNFohkwCKyLNujOMicaoCxwU6vKhb5g8KpsEG0qipRbCIRdTfZRXycctyWOFEFPIUeRtlS4SosWmK7pDC7WfLZfh3ECk5RBGI4JVeVu0CTiQ2dZJNIhYwYFSEi3c8d4jCNXEMrV8q0C9Fu2FwnqhqaLMVULOSDq2AQfhdimAmAtNuNbTjtGbj8qlxnR2O7bL5IPtwfDapjuoSNJW38RbIr3Xa73U2wNb9aUf6gVFiC30UoatnuINiKMrJw2bTASqzgJmlUFXPGc5hTUMI1IwWdT4/nVAPNIB7REc+r7og2Ffimw/nE+lR4jC0R4poF3J3EZnhSG8FW69R2pjPvrUwlxsbGVPVgnkdc6YDbLacJf49UIa2W+3NLFA4SgZtvTNXTtpxyEtXlJsbs1oer+DDWCjw9SczR1hqLIxQ1DAn6m0R0gfvU3SvlZU6nHYzmquLM/oPANXi/UkRbeFaUSyHL3cYQx5Ab7E4nmMRF5X1VLoOb/GJRyUMoGjSwhCJiF9hEBLtgS6RdtuqCmS9RLFXDoWCULSFqtItfG6ALGUtMuqqKROFP7pFKloBUCxmh4EFiPInp4XFaoW+Z0w42A3nGqlTUO0uuE4sgXsY595MkrjNNaLFsGdhENqqB5wMosVXMrM78LsIph0i5QchPB2kGmoA3TqwgiQGt8i4IL3g+TmETDkUPqn4KiybVaJdtaCUAR8YKIi5n0lV5kLXCvsOW0iXWKNGwJHMY1SO+eIaIgvBCEuVgFfWghmBLyd+Fg7kfXEFV4iE0FS+SvhV3IS4DbNn1asiHR93EcvikYvCMaoZIyXxYwso4xL6MwdYkaVvVzF27UgbhCIEalP1g8RP+2ozuUUJP0Qk1JfFIpYYBkcgvw6lYCpgT3QrIAXBpTCZHAq/YcRQ76sCqq0pcDVfsihkSUB1Bg9gM/hXdRdTpigSamCAxmFxurdzFYLHCRpBjCYWiKZ0onO8iEu9+xY1XMTm1ynVyB4pS5NKPhgy2hBRgPKJFjCbahj0J0PmrCsBovgi7UEoJA8IouFUXWYqnSmk5Q030IqS+Jqtxe4uwaZtUQuEOziRMIkhQgF0G8TojDDluDZ6s8I8hs/5+f8kSfBcS1Q2okk504c7tAhdaTWPLBSGlopOEV6cO8uAsHcQYxU3kDlJNttfAraQULeFgrJrCNbByLcqUcoNXl5Eqb0+SktJakR7KfRhK0UGUaMpPeTVJaSzqchmcVcHuitgXcVUBz42d+TTw3DYUhwHTAL9GgyEt1EfaBfagKOscolpNGJlKePEukK4b9iCjEfT8qS3CVAOnjATcdSi+MqrQ1m6/xVJOF5IRRWI74kVdn3YFX2G7cBLkKKIOPttToa/dzxwpuV2QVMWXHUuBepPSWLAr3u2W2UEQSwHmQElZW9kmjJN20aMCtiwmfOhdrri+kuEvwVZfsIoUIPRUKujitMqfSdFttmCWHpUjn6hVoQtQ54CfFyPlCdyhbQ3rEvO7JQm2Ak1urm3Jkq2K5gk/5f1cIubdOZYxKGwQyyBPZiRGoHdynQ+CJFKNzcAjCiX0iPklVC0V1GGz4Y91MnVHaRcm/vourrLEPK55FsllC0yiJHPu0BI2FwlEfhDGI2WA0UFJfOX1QKpibOWbkhTdZ40So9KrMgq3VZDnPGGLyFJUFaWYSaJM3zgoOaCupk0mAY6JokurcCtt3iPcX1SGYy5hBEU/04klvctmkA7upLsgdaEKn80Dq6rFFE5pNWqQv7GkGl3WuLsJB3Ey2loWrMLt7cJdYhmTgMKDfidPNlJ9Pp1gj2QirRGq1DDQjY+7CIsOAkUtuFVZaol2+Xyf2jJN9G0m2teBzxD9KttF7QauX5QQOG3Dg6RESKKQNdNE77lsmbJuHZYQ0++WxhLv69jyk1xyqVLyrFLoch9lCmgut53TBPaAFcTAu6We7I5/beaEBbAuKmShMsDw1q1YQ4tbDbaELEuEOaKYLNsFBRTG+XcLdhHIRFKDgD8EAbs+tXa/gtvEiygKw5xgBYU35sGzBLZUFSClRuE77QoRcTqpnFhat06UXBWA0UjoqZY9qoWKO7GfqBENAcGJyTj+rhNVrYLA7/td5RIEW34nK3VlsNUNwmA8IkpOo1LDQP1fp6XkMugugimnyCr44JmyxUcZdYI8AVuRSrm8Igd8edoi/I1u5btAWUqXLRqwL+OySCQCv63cbIfW6DR3UXQXRpiBGLTXZJc1COWVDkIE7oyb5lmxhtELHVwpF+0W5WDU8gkYNhyO+uJkY4IwREYYegX03Sds3OaoeFSLqKZQdRFFsCdsS79SLBKNeH+lxjZcySQWP9uFSrtwZRmTYAnQxToxiV1UTPfoNb35xVVBigXkiStBlqkvTZCzjB0EGlwmUkUw7/NXwBahJ5YxIq6uqC3eRDRBkEO0JQUrniTnzbGIJZUGihEOUjoLvFFclDlFB+4Cf8ucLOWzFcLLIv/5ahG3M06LUiQhbPhCbif0R0Uk9UAiTXxThTPnMAc4xV4mCHR42OB5tgbdpIJKolvkH3l/KWCAUWUvS8JWS0raAUESUpS0UNwWNHeRX+Kz0oOgYfBPcu9YXBHvVQ6yKKQt1GUNkFGlyDLDC/y2ttKZY4JnMXmioDIV5OAZtyYLsEUHSldRG+83M6SKtS2LI+hVHPBxdoVsfSvZEk7FoazDEsm5ZciHfxqwVOwC2pahEI8Ew3FbhHmUOF3gJMFyDaMAfCWsKoXGPgFpITIQdmWaTB4RFYe0LPP8yYolcnhRJBHx+7EoNUkJajiIuQt2qQqjznJFfv3happnNEjMjgTmT23xle5lbAmJ2fFB7k8vAoxCepK/tHBZDabIa4qTjNIulGWywqWRXtbzD2mJua+WMYkaZpTxKeQZZ5Jl69ZJROJ6RdvA/Z0KvwZ/EVmwXXhSCewi6OqT8ZaSnN/FBeWv2rivs3IXpLQFg7QLhOxHTTchCIPIU7+tfBfNXxwu85pyGNdh8eIuwmGN72IZo3BoKXoZba0VBnPyWC4tAPRnUTIRRlw1S6yqKLJdYVqCKNdWGNz8HF7JXnQXQAxFD0VDoZDPBoOE7cIt5bm9sTxSw1BRtJcmqzocmk9FcyYr3Sb7ap/J7eJExRIbGFI4/PYy9TMcMShEZAvQQcQCYCzrr8iZ6uEVLFJxcb7KlCVEW0JoSGQnsnSYd4G2KTsrQ5H/xSyxlUracIgGRVG1qCveRAddJ3KFSVTkH5dTZ85RCEeKWswlB1kosyvq0tzMJHLaFb6NcvzNv0ipdwyLGfBE20jbsg3ZmT3jNJGv+91SVu1Ara+ZkumXSiq9osHttMSnOeqUl/EllnVfUH4X+7cVSk+KdjFmcE5F2ux7uV2sY5JEqqBOM+IPWVQCnsyZ7aIlbH15HiFOdZo8UgCMf23OIbi/KIRH1aF+HY1zkdhu1ZtIGCnL3CKnsXsrMvo6eQmM1+8vEWcWf5otEQZh4EEkJU8Y91dkUQ/zGi1VKWT6s49f7/LZULhhPQTCWEevmttFc/UAHvmlSqWqX4900S5s6ZWMz8TcEuWE8SYyG3l5VAm3411xF12aFg/SXSjFdyH3l2uNL/NdeJ2ypVgaqA4tqEK9sGqQhdiFKOcF86YKeQZjl5xY7sISVKrrdbgSBrldNa75iuIh0bzPinlCjcLOH4/fP37nYO5FzPAA/DgsbTds8lffFTnE6ClPrumgFl2d13cukEsfFS5XtkQXc5hiB1eYdyFWGZ4wTqQjNhQDBnn70K6WKjci5jX25Tbh3F+Rp/+FqfLZlSJlC+qWHhqL4k1t760sha3yu2j8Xd6dU65tJRFuDwVdriF76YuUI18+6Ve12EtKqC3OJHq9kraVvpUO6ihoW2VL7EHEX62i84FHolTJEorAXBaVYh5xN5dbEzkCL7oLvgsJudhd4FSovxIDTxP55NfLqWLLYUu1XTg4s4fD1pCbEXieR+STZYDRgUJdP0k8f4O/9D7VrqAaQkp3xHTlOPNPsr+CVbnWKjaVOUPUrqgaRO6YJjvZj88/SbkkgbV7r+lBLhVGFkc4CKumCy4l0+Yu0qHLMtj2+3OBL0epWNU0KGw+q+aWlZKDlBMGdmHqfLJcdhdaRCWp6grIzC8WyN/Fg2UF6q2c28XrG0o6xSBPE6xKMZa0nb9EQJenWIJZRusXLNgwKOZ0WJV1TTDMEHnum1I9Ge6c26uWDfzfc/4Ui1nnb4mYMfKAk5NUXzzAn0bsrKnaF7C3Jqc+Sjy5xhIy61N100kYqO8TmaO/6i72rR9esGG3mDMPqWsP3QVPMDLvwh9Im/oO7qICc/bd78d/cv/eklJy1eLysawBTTajNGnzNqXOMuSD13ScKFy8114C4fBgayyZBjoK/+lXmDgMedZRDuH3krNR6nSX0UUwCB8IQgugToKtPHWiJ0VHWb4Ubzsh3VtGWo5IFL4YRp3nhi3WUIoMdvyUklYe8ISEjTGm89npJpTAVODJqZMUmPJdQNHRo1Ciu9wcPJ3u3F0MsIPUlJYHDff03L/hC8lS1HaHov02RuF6k/kS6YI8a63oMNApy53DC3LmJlcXFJrPQhSaYxIpR+ryvIrLaL6Tlrgnn03Ne1RR5I1lPxh8F1LxLhqrkBZ87Q2lsp2iI+wgcVOqQiROwarkAO70i0hxL60QtZQtoYjpZYpkCuZKl/y8LwbX9+ZyyHKiXeNB8q7AMvZFJ5hkKtmem369T8rdJnkw2lSeAWczNwFbWxsS17H37azWCKkZFfImYEhw5oPJvLlYvcHFGIIj1rgJGOLXFffZ2BxDLoapS5vJGGwJYve0+SBierlOorHqLsxxjrvFvK+STqJ28SUifZxT5aE4+x3DnN9V6Vi2AXNHL8mDJ4Me1Uzly+NvfV9OJm4pe1XsYfcXKOXbkvOe8ichumCLGCZaydnci8g7q+DW4D33rN/fU4o5oM4ES8PjUV1oW8vM2+ys0m1s/f0996zftK20fcWk1ccJfCX/YuBHBbqozLzFEvev7+8sQz4z8yySI4wf5Xiks1qj3QfvGd6wwV8Onla2i0hO8xzK7aLzgnKnZ+527zT5i1SnNfSq/EkizONJ+4jnJMlAefismUTR/l5hPLcEN1HU5TyR2xXgb+nsTpOmQ0s8KFTpgdOLqq8cn0lmnZKZMavlgl5SNkcY91Q61IX9Px4c3LTeX+pcMqtQtD5njrbO8SRYA0V0Zm5hYQnOZ74AewlIVUbhEn+SxsrOayQNlLxoJyU8aObgDZmsKseXZ0wm6axWoNTe/sBms8WVnykYjq1xM4+vmxO4hMSSOAMMgGRNtZKrjkKSpJnWbS7hMtUKBUusIhSmf9pUZYnGlpufM1+EBxW9qZCZGNlN6hpUaCzxJAMM7KLaQeb9vL39Lsm8Cy/VcKhmMrYtfxcha9okrSp30fwD9mtnia9O7eKl+SGmOpOj0pZdpnB9q79CY+Mv0txZhDl4lS5OnWGTGpyZ5ekceFYsYT6q0FlKF0Ezq1FnTyKdC7ZyRcm9eerkS2nmEhnOZhAk9pyqVDNFK96dh0sJPMirNlwZuQg8GXnKvVNQ577SXSilB8EXf9RXYjGXZnrWgP/Pb1+Qp3BmJAZ53Qe8Y2z3ihi16aY866nanhAEOl5wOoLXx8JmSrou5whj+VAecyrEGZ+LZpIn/FNkkHiCZmK9bjcpPIRdSFPsorEk0MHUHDhODbPtg26S57KkLaelVJJnIx+hxVlVZVIVpSSTPP/NdoiWgM4nRq1Z8y7ELVUEc3t7+wozt9vPM1ZTZlq5SxY5aWVQRNLHD3Js5xRFjTzCy6PCaiJkFpFE3KaWg+A/gY60TpKrcjst8WN+Aj+J1dU+w0z91VeaS8StruUGY/upl+g3d4EiBsWTMMxE/zhnkXXiJHahS0jlkPoC1Q/ypfmokCNkWG2Nch6BE4QxuyLpEG/SOe4C99lsei5FC8vtTkVNVWmIw9Y6wJYmcdiC6tlSucLaeZsFLtslU5zl6CLA6UJZFrJqpoUHeba5ovFZ+56L2vku1ij8VlXDrA017Ox7ChS2rKltiT+u2EXzRehZv9bUttgucmYmJUaa2gGSPHUzH0SsqVA9W9r3CBet3eIvpk5VdXFmz7oZSkjLDOAvp055Q8UuGtsv2tPent+FyjVPF99Gssm8gIwtvUzikoSBZ02VbnRmWFP0UkZFKmUiX47N1iHXMi4ilxaq+LGqfT2QANaTvwtKd4qbWniOSSRpuSkSRfG6Kk3IG6lzTU6esc6/W4NBc4k+cwniMxMwflqtLPEPjS0ti/lliKznWSoYN5cwtQNFjFg/zb1q5ZNAqKJRSl62M+rcGuIZs65Rp8Tlsc8akUwSr85n81AfWfBnBxOGqR1w4IPX9FOrjXE7McnXU81P8vM0CPy6/cNQkstluFH4EhmfLaLFRSmDIIS4fwpuZ+CJmILXszURpiR9KDkawwuQg0MPZZccCmWQOSTKj86bqh0oHWENHtXhudCXDHH6jruZhiWtQ9bTa69hFwrtYqouFINK/iDe02ET+LT3Zb4LSsFdPilmSEf5n3dO1firM6dtgctWB009J8KcOJJDIu43GGHI4Pbm6t00juWXIB4xl9BkU4/Xca5J9iK0xBRNdDhgiDyGZ8IWfAcFbSsiSjnYaq7az3lDnrRAnh5eygLScpuumMDyvCCZ8lF5Qp3KqdOzNZTfBafOvvwulgG2mqu2niwQONVWBuPFS3CdTxNNPuuneE9NNQpXclk6iuPCXBl2hMsiQDj4bpUuZdYhRHxMmGI2TA/vsQWvisWTCJqEYUty7cAhgu+YJFknimerTy3IAQaLXqmrw7kXyZh8hiVIqmakzJS7aOb+aJX0HMWyNZGTAqaOkoEUMFkVtPV11W2Ysp34jJbwRbu4k05nPiVp3TLaBWIDyrlkO69eoBTalE/TNcZmXWk3Vy8UZKqGnoyLGd0RkKc8CCs/Rl4l6t40NeBj6cfJUTsji3WOoSXnnXdeOiDp6GPw0+aqt/kfhMdYX2sHEkwNqSnKmWxlE6fNdZn3jv/mN79ZcijjcOz4aU/1XbwoHGFpwJKEZJiQPMSM5RCr/qAlHOlD5/3mvCvod5J8dqrGN8wkUWGRoBlTSGeVslr8PfMu1kW17KEfhcRMBnfRKUwBGP9dZ1559SaChokXcBQyzHF0afX1cdxKBi8yMkUzip3HTG2LADgHW4wucKNIrO6qr38yI+kZyT7FEgg9yaxwghxDiuozC9eYZ4uWWEawxYyrdTLC1M3nVNjol1QiR+BZO2ezZXFQp850JiKtan05Nwu7D+epEzpf1Gx3YJhLiFmsN8mybGSxekM3E7a45gn6zKuN/CB4lNxBsMQgLVFT5SS/ZK8qWTyerb6gwYt64ixCQq+q27riROHnJIxxE/kYYSRdjDBCAS7PMo5Jm/b4a4a4bp2jT3yqenuQZoGpBw5R8mxHZX031XaixDXAHWyZdYar67XI40Rb4lS7oOpy1oVfbPOiEx2V9VAFYHcTl6rr9K6uOETiOjrIlKzK75N0aBQksgoSCOYkP4hj3eTy+KF6LOEgqbpzijYpv+RpwA4UMxoyY1UqIeGOW4d+CMx+3o9EuHUflacIcbxI3M6qvFBo5ZfZVVjjr3C8kBzv/WYUlXxpPZNZtyMwUPU6oWBEg5DrlLbgl2VTjARzNnLmvPeDklMMxQEYL/X0VwU+UGfI4CfRdbFB5x0jkjkPdOan572P0YtZHTwriRdP0Rdpi25eZyoYZeUK5Ky81W7ClvT+eQRbdJ2Pws6cqlXVXm7VpLauvtxga9hsUXaflFodoCUOZQCj0qPipqkmUR9WGV3cYkF3q2yQLaHp7hxdLMEaS0jbkjrl6qzaKHzNIVxicsTgrwr4dJpLLA+l658k/MoQqzafQ+eDXatYVnMDD3eaXskVDJBWKFvPBAkDjI6qu+CChADDu9pnLoFUavYmuoN2Ef+KdsEAo5pvC/1BTNhCq9zVxCNsiajb1Pkympatf5JIXXKLJ6uaJI1/JzzKX/UgsioDQ5ww4rlXdehD50GSDBGrSoETVXuxbRZO9nH14ODWoCEFeOXbofwSmSW0xI9wEEcgMFG9Xfa1zeN+kzBAW25mCljjx5tySwwxPgtADRexi2rtb3AZZu9IMYU5vahbYXzWxJidpOr7tMQhnANP0lNdz8k3OJGCpy+Pyjrv8bWSaeEgz8x7nDwJMALVRWLLc72fm4aRJB2283PYhl7lCp8kngc+a3If0nEXu+QHp9BRNkbj/FklxS9yNrOlOYtIUCpCCfET1RaHgnGkszqPfE+4LuiKOEjho1RALkUSGbupbA79SLP5rxdtwYzj4duHqw+AvFSYk3A9z+aUKaJzktejs+Ay24c+lLXB3WQ1Mrp+5KdVjZqOWPOA9rxIsIXT250+3k0kwAQ7HeQ3Q2RkvqZn1q07EhgRpmgod0JirwpVKRlwh/ll9DWZu/jpb5JQ5kNp0MUNj06Bv63CkQB/kdTqy6OBkOlee4UvIbnPGwrIcjZN2taRzql2cZLyB+DCoO4T3d3cja2vXMakssPBkS+TIZ0vsL+6Bt1yhOUESuLW1YlUhjN7aNSdYzO2xNANDlqic+cUbboflvxo74Fi34RvazfvS4ICJ9HcBaPOIRD4OikgV9U8m5/bmJRIFin+KHjEHmVLBEdXLjNF+xBtY8kSwpy+wLwKpyd9PhYGgwbrKQpKsneb5JkxJcm6zHnnoUrovUO0j12Bt6pROIYvfx52mMWifqekmf54u+m/AJN0NzW9/yO8iONI57wpXmRDXDdrfJCdarYqyO1Cyfz0NyjcHf1RALvY0ffWVHyW1plxxZaImp6YJpPPsIsht/u8HzFW/elEdXl2tfBR5hMm26WDklPijJZ9hb1IxoG7QPwtENd13TE/cE/VJW4W7kKZrWKeJGp2GOjLmcuB97rC4icO26Su3jBw74Gqd/GGcHvQFZYog8tiiXOjCHQhm+cIxG0+uUGyGRnHYycGq26i8R+EOdSeMQiTxMj3NYmulJ18CUmz+ZCaDt0zM/ez6pCzOSbUu1CNT6CjmGugjpDXJlGN5fLlPvlVyWqI+mPPVN9FS6z3YTQEYKYRPK/c7Yq0cjkPW8s151JgjujYMdBTHbbgU69PqMoaTlt+s6dI3NTXJD0et1k+ccBBlgFpvTXVhPJsmLwocMMdDMhJ03XQ5+QHCfz3WRtu2haUMvptPVPQRUyYP8lhS1cl1CqbRrtsutcgh+RAIJ4GXeyYArbeEAbjk4xHDuvJABRPxma5xAVRPG80KQf6sleAPEltbKy+RDCisgpgSe/rDvOMluwrXFGiXej2QF99mngk0FNV87xDeCaScPAKYOR0muk9RpPT1Dzd53WPyqNLrnDQLjqbqzYBjgkfJRIGkQVVu5rRjZA9J0mWLHFpCJ/YJiGMTiyo+qqbhd40/Gl+mr+kiKrpxY6b5TigraHlYf/SoE0H5DzzTPVpL4uE+YkErCLaheIw3a4RM6K6TtSfjCdAtzZU1j18ZEH1uQubcZ+axF1KkAQmqzKRSPQ59J6WWMpEoiNz3YIXhOpN5DfGwSK5+jfWfg7I5+ZkIQ0NaR86/aoVd3HDiZ5NU0iBRyKu4EHSOx1jPrMBnN6U47NsxBZteFWyoXHV3MHqtgAg/GK0YtHik6rDtFLRETpgR8Cfe9U0q29sqa6lMydqa6fQ4oWJzrCNhbpc+UZ4xKk8PL4O3l8bhkdokfh11Xx81J4a+eHU3cHlSkRCXbkWRsGVstu8TrixuzxtY1p66Eht7eapbjNNSdyTIL9omLc/tv46YM8BBjpahP0NKrmVbptqfjkESdCm0dgOZCGaXUnoMkzAyGB5P8BzUnR8BPCsquesuKgnYguxB4G+ZkI4Sqg5m4lDr7lsSOCxGX2ZXScHd065i4TKpYDid5j9VfScebbkpxGbHa7TEEjrROdIVaEqCA8nXEFKh1ecft0kjF/35RKEhpZ0Ja7HEqDOGyY6D1RbAtj5GJLigzq7/qjZTlUju59d55Il2ocINRN4Sic65021C8gRg8wiRTJjmeQnNHcR+O9DVvET0YeDOHIHqTJm4AO0+dEMw6GGc+QZRE8Sk8LTmk2TX00u1zP6wturu/nahX5UbruwAEoAw2YvvdBKp8kkffFVtuj1r0a7kJNxcgrC4CexBWmqjJHz/RKTiDx0lra6wvZXjC4offMHNk0hBRqPYK+TNLXYMWmKIlu33QQMMQ2qaXhVt8Fx+ggO0lpdtp8M4j4Zeo7lwVPOUbi+3KaJryZtmYA09+L+KcxM4Qhku4aWTsE8nyGhkCrngOAURwy3oZrN0C8WaqvfxC8+Fm6LUF+XfL9fG9UdS+YuJPIgn75wa2T5k39ZbUowPpc1D/iprY2rqGca3tQtBUSmYjgcxvLl2mmU2dj+SvhvKgORe/a0zxNGnHLEldsCD/dHRt1Fu7C5tl4YXm57bW7lEojgtaNHdmxBd4IdJKHl10jeSrUfCoWEcRddN90UjYT0E5c+NAXwPSSMhEFbqGEh0jLxguMvM880wJZnTAuljyyq/XoKD8Z+tA1xaSSNHEauHV7QNNol6vpiG2tbo8XTP1300BR9x68mKeBjdIFCWW5xu4LunIWXidi6nK8GoCpl5vafnGqeSZLA00CcJudopIhqPlCzyhp2vqpb4RKa299fdYl5Qq9ODblckWA03zzTNZTfhb7K1uVvwC76gL/9U7nodHpTLRg1csENCofmcmZxEJvzVTu0Qv2l/sGa6nNJYoxVSRjl288n3E2gLfMy8KoeSzQS1y9e9NBUw12GJ0Gc9K6+XE9A0JbIaStDWQPBNiSxZgPvvjGFSMRs9SvoLrBEvpupC95KcxdSZrlVQxw/FNIv/t4USzT+UzNYFQuEWZtajhdISgwwwcxZlTrlZ/Xr7qidYujDIsaqNjRfMyK560T6Wo5JIFVtW2+MRtJDVe+iZfObjY2xy44wbi9qZRp3k3FGYUC4gZA1cOHlnM+eq8S9lj0xobVWuDNq5dzOwRcd5BAUCHAEz0jp5cu7Lqf+4T8TflE1vVKoBUfKRkG9YJtoCjzfx20S+GDQklKjbdZX6M+m+hbr9L/a7XK58iMNoK11N/XpfcxExCKEOaxD3c+Ef6g2apjUHKes2WzFLZxt+nHZfNR1Dj1iXX7h5ZfbrKv+H8J/W30OR+MbsV/G+XXmW7raum+ViMKZqhSyQVWC9oLJJlNMdd4svGUPMtLSco1Z8U8I1MjLeFwW+MteZPmPaqccgtEbIHQNPm+oIVeuA5xbzoMnxNPWm8a6soeu21w7RawntkC3cTYrXAZymItgy3eTJ6ql9Ue+rr7En9QKDwZ8tqLutOQQGmoSy3ahGYcGL6udyqf/oISLKBEkNuO4WfXA8Nd2040q+qweqX1hc/UxAx3/zdoTERJGeYFm0zJNAWlIXMaZJGLDq+JJInOnHlw2kXGVEgZaioCyTXEGwdx1+YUgnfoLpp6VcFmnZnP92lZo92vL3mrPmICxLoN/yXbxWrXZfo33gbZaY3WPRgqwx+4z3iRTSFph5AlN/sILwy5i1VjVxK9G0Et/2FYsmREhCZRIVcj2yxm3/8tUUcBLx43i6yRJ1KSjEFvmblPDtSp8uQ/b/Fn1TvD0qbPbI8Xc/uv3XrGnDXtgGSKpgD4p4lpO6Lp8TjmBozxo4u6BBwcnnElNbJqMsH2wfk4Ih9ozQerVJWUUfVK8YtVy+ldoklJhTrw8cPTowIMTTj16mIdG+BrUoMVuGCsD1DQHARpHZDntgvqs/GklZZ4cGbn56mOKjBZURRziQj89I8OuE/VajijazzLL6WdVJt60cpt7xN7tKgJPMiaOyzqKKdmLIHgGCYGpINYrGxdNJc4+boDHwFXoZ8063gQCy6iCA2Erw7YcHcRtywGe+ek9QllTuS9k1ma3SOeLdK8MmG7odSI6Wlx+OYZ+rZp6IFNrj+hjdGHNNyonKSAzNsvoYpwTuO3JucK1VdnsTy4Sat1Rk8DNu0gkb+3TAxxx1klY4vLToE5trvA3VSizowNstlBO2xJFAwms1OJQ5wFRyHaAc/jyC1225T+rySVkFwFGY+vaFSseekEYkDSXy+R4Igx0t4qSCkyvmpEeX7VcY+MwflZlIN59K1Y0tj9UM2A38jo0/RLsswcmM91OJ3+SJ/Eil+PPl1ehrTfX/se1a2uuFnqcGc3lKgBoArrWpOQG6FD/inVx13Ltcrruyl2Y1/u3wm32ZEG202bwImm6DFrB4Qi5lqMMGP/Bla1VBjJtaueZHHoOL0zyTAI8A5IpVSexizCd82d/UoU8+ycm5l0mLLTb4/nrpAhgk9se0l+BdQVplslknlxFvGrFXZRSZ2vrig7hraPHjl0/cK+uupM2kz6hX2Sa+twhNBGS7TiHGtcz3FYILa4g8AdFVtzs94uB5OEmd4hxNNr1DtkxzRQ+JBkKbAaiXYtrbItX1JYNdG5nS1B3Cb+U1GU9whagv0J9bkPSxFfQYgWG+GRkMv00AQaN0ahItbrnGC7rWI9fDcmBPPxiDdgSUsTeBJUNd6E7MnF+F9pfVs2W2rTp5r9u3ya/0u0yB6DwLLxb7cm+UUnmr6pjYsDy5axJa6U0am3/wdoVrTcLm0aDjM9ynaAjmQZRd/cxCM/omdByhp62H03F7WuFd+USnY9s3ZVyMrNMFhmP6FDYyElje6eKecY+5wtvyxJDvhx1utJNsgG5zHYBl9aqVdrltMTPqs0x6mhsbK+rE+aPJk3y5J3f+251RzN9QGDABYIfq0weubJiF40dpoPt0h3o1+kqtClHWFcOFHYxiSXC1N8+tDFWUw4YOe/jBGqQQ1wm0qNCpMp6cOVxv11WiMAzkCT071b9ZQV5Nu7h13nA6WxI2kwmwd8jkEVRA+1I7ZQGqGcmVxFhuKxVlsjFRxc6xaaAxi0jugwwakNfRDyO9ijKOnMXxOzLqzRJ2Xlg4cJ57V9vOuZHK9gC8sF10CSH0OQKQhUGs8MRWcUJ42fl2muj8BYo/NjEgdoJucFwuQrSyKavlPWMGxowdoGA15O0AnZxcfmr/qEDbaood3Pgekl3GwlTxUCfRXRp1CcD6K6NPgOZNCIsTy8nCq+vKT0IC1dfBZcaPs5AVGrKoPraldASQbyHbEwmIVWxBuRyyMrOuDw0tyz5YW3zgKIcO3p0m58qE5B+YV/ZDddTJo1ukXYZ4SvJ4afUW3T4fI0WWP7azy4om0HcLoygC1xn57Zj8HbgC3Z3MoKi44iGgQIrZQdKyJL+w1SeuS7MBa6tfnE5m11E2yDvHtQANYokEI3/l1ocXsIUmjJLdI51jqQWzzLYcv1oZ2V9UfPEMSr56ZGlpCyZK7BcVbecCcnU9xebMLRoVsvBVvkSjT/IBa6egsZmKltMaRx9xZ50AH5JxdBDk3qELfHkxVVTncBqKx6qu0qOFJRXnOU9t5xM0qNSfvukOLmcL/+zKr6xxtbWxsaH2q/e5c5oeaGKyvomu25gD6z9A4T743yJ5VWQrx3zw2MYZnbzLnTfC7u4rgNXRmA0oEfQshcUvm4ddmGscjH+qZDLZGbW1V32ws4LBkAVTApwLtP0JrsUB5MR8hGbxTmzE3j+XRlgYHjngboDBw6MdEogzyFyLWHgDyI+dlU1dESm5ZXIqEmGJtMMwq0/EoS/q0yhq6tF4GRCziKgY3KJKzrkbjKkSMDu5kwSD+mP0xKYjVJTeZ+bJu5euPDA1wNy1mB98xnHazp0Rt2I2yFV3eCRyUj6CoZblWOhWjr2XwJm7+w8eokcDTVl4jnoiyOIqqMYEqSFc2SMkE4HwUle+8syRjtf2C9Zzj511u+8pFMympKmQUH3OblSlsMZ/iTwmBlpfpB3hFgpebb/oPWsZcfAwFlwqh4UG9xZzFrTgvA92FlQQDeobRnwN8RUIJdWf3E5cO4fWTghST0jV912VpR1XX7FHQh0B0bRpBxtXUFW6PHEbCOHlH4t8tproXcuFv7hjpYSHX5EUSa+/NOFO5KS0+9kH/urrzahqyu6JweySTcN7RVpKqgoB97vPjTn4pN1n11cMjI39sAuy9FnL4vdMdLTLVHzJacd00tG3X3oXWwfDQTkSdoFRbLEdOjTUDw754dC3fcuKG043q8ol0xc9dTRY6LkxzQEOD4MI5k2Ak2vNJH2jPGsbj9L6mbAvvy1ORWTPDpWPHAJsA/I53eKScPelEQzfAy7DKFnuz7mSOq63+5nCe5c1mo/WlxNO3jgwMKRTQ9sGsAy9u6I6amLpPvgoQvhLmWm6MRN/gvNubRKV+fz//EHqA6qFeqo7WieLtCwV85oMolESBJHJJh+jQm6UCWBv9luysSF2LOMEAKDyPhQX5OaNDJgM4It9EcydIZpFYIE7/ofGds2bxr5CZoO248PBUORUDyoN73yiqgakzrOQdqrIxJOP5kDz/KGXQ9cNR9579vO4kl0SIE0Js+B34Pdo00qsgTAIpDtxGYEnljDGilk4tXkgbP/KPROGfIMu7U3cfKUV1LPYL9jMkrd02Qkg3BJYl2Fsahl1/l74YGBHZIfs+w6A0ZctDcFJpGgMElt9J1oT60baHnjxwqqaf2temdxpaKGdNkdO7bJnZ1iMpmkJdLpIT0JDaXPMRbVVcItSNVMxMoeZHn9X5bv4g7hKsuOkQPnD3Q6ncmk2LRSD4UxQAPSDNiJmpKog1jW4UjCq8Vnns8tr6OGoWzZJbx48wjEqg5KIuiDcE9EMvhq1JhkbyIy2c7Icznu4ntljmNBeEJCAOiyA08hvC0y1A/0uWHcyQCLpFsyFJkKWqRAOqRpr9XPuTi2KFYizyaOQSJL/rNPLVy48FHIYDA5Wt830VvKcnc6KgeQYwIzEUcSRzE7d867Wy4oD+i+ZFkoHDjFGoybtZd+EQTpXEauBCSgyZLHg56va9q8XnSG+uCxd8LprBaaU5iasxY3cVZor71qYNtBneVNAzJkID+arcuhLldXt+TwesdQXeLxgO6Glszl/uNYyTaOKtcg76tu7gkqVXZCtbEDtNDIX8ZNyOSG8VIbSociBg4l0+/MWVw5ovsO4W48avPOZ0d6RPFVyDCoiaN9o7K76VWQtmIYYpuf9eXse/9Qtr7+yrmVs8J+L+wEdeIE13ciM4gIHD/diKf7ZMRHVF1X9TV+6mOhiENZ9DKr/1nNVMN26XOgEwcJkM5HBl5AbsJimCVlkZnBO8nNjFX1P6w21YSVdN880okdyxCDQ/hf4PgodiHpyahkIYGiSDwX17a8/odV3GsH3t51DB9RhNSTCcHdTU3uVwIYf2FHzEVfw72vaa4AEY+U4sWbrQ8ctShP3X3qLKVe0BKY19HXHehGBqHTcZC0A8lNmAMvNHd5vTZn3g/L6mQRCpWUpxaeP3KKWFJm5Gkn8kyGwlAjMarP6yc7VhHZdb4zp5pZNmBRTv3zRI8MstJJubLbVxJd2OVAA9r/Sv/F4qTxD9D6QqhSegevel/FXO6zlvnnz5s30cnwHp5Boi2iiiYZeV8q2i3IFj9ueigeom3M2VhlFy9ZriJyefaIhLunQ9AioHEsZhf9aO8hM3mm14e01xhhlJPn3wo7nzgl1N0h1O0QnYcltIDuA3r2gSywiIrsK8MiHaYMkcAhXEZ9es4FwoutpYsMHt0miUfvPvBQ+wSfAUDXye4iwxKqA6rHcpBloR5G8lhg/qILFjWX2CMwRs7e3UMMKh2jFUTeQZp6H9vtITb+CFwaBIaqnpu8qXDo8/pPlzz2WLFg3SPMVwZ2sXQahbshWMM16gvLM/pQ1YmmAVqIaoG9HqsPcSO2cmHmzVphoaXnkh0sY4w1zKKesuiEim6Cdp5XaFi8qJU31DVrUkja6frzKy/89SMlMbyOmHB228hLu+bvAFr4zfJxmbhC/pTmcXcHDNR/Aba8Xi/4rfuxxipDanEUy7MsqjqAYzj9Yo467Xo8DK+Urnq8KFDxeFQ/1PKLhUrIue/nIC3l7KlT1/uJOskktBNt4UmcZCpTJQSy8xTUW0oNTe4jaFC1uaPSGHn5krNnj54a6OkUo0mZhGog0NeHVdx2cEfI8FoOUwReChyqr8+m59QIf9tR7rndcsmuHce2bUPHF/TbBfgTfcNShuAiH8pB1SMGWAtNSJJQKAsC/16srGvu/qOKdPbU2WPUNU8ibMB7NtmbhmysocekJHnIh4zT9B3KZrPvzKkp9yCvFSYsT7B0hv7Ow8Tty/LXSVchSd3KLbD8KUp9KP6aBh75y5oXv1cGGP8oPGV5ibvqMjxXgYhCtGfZIFZ0jLR42RwM7AMplsSoFU8iCDssE8LfCx8f+AnBBU2kwRLLnIFQly0cCBBJWHSeMS6f5x66uIoP+ueg8QPCZfjdEYlziZPAC78eCnYZ7oCE7pbsMg52B467waiVS1wmHLAMwMp76AAtwXjVKaNZOiapyEkt2y2rnsMi694tjR53BxBkqfTpb7rqmHj07CU9RzupCwB+Pud2Eu52KZuBJMEtKF6virt4f05t3aXwKRVskkbhZnTrkvwYw+I/1gkXBGcSxqqyzJMxopLHgQkxitdzE3p4hR9eUn9kzvzBgkuqeYflbqD4T5Iss4ckO7co6DQNOndyJbdujWazaYCo12LTstYIXNoYRJ/Pkv+BcEqxtLXlGsSyNj9+J9+K2YAnGcXYRk1LGJJH0YK6Nc7KKpYUSbORopEqZqMg7GPZMnu3WeGppsLQZ8NhQ7lFtYa6EauOdmlzeoub2m1jdOPIL+D309vadT6uRzegnoQpLQKwFbVq725+o4pQPSoNvPTUU0eppxHbAlOVljHoxKgdjN4xNC2qqjd5PD7rlYsuvaBSjoxYLCO1defXLjzbbX+VERcJRbxvdzZEgW4Vu4jqFkKdFAILsYeqwBacMTtAFGBVEWnpMr7fQJDjDkRD3WD36HbPwcNUWKf6R0ffn78oVukt3bTDIj116ug2UpRF4jMicP4ctkAgalEJsajtiSS7R9EOtOIqnms+69hBGcEvjPToRJs4xjJoSSZhIUtW9XoNyb/G67GI7tFHEQJcVHdfmer5FKirrm5tHewidhFEmXYsk9U0+CCckGbgVNbRC8or8cili1orAGO+5Z+F8/e0Cgd4k16sY7f7zW3E0ymLV91qSGvoOlcnbFdeW3EZHVcLuyzXwIIV7jhLbnlaYhnJeHYbWreBg2xHWpqlzbPGs1Xz/XmsMlB+R+PbygT0tdqRTpkTxjJaQuSEEdHHLKoHGeNttIsLfdrC2KIqwbf926RjO44dwy0w/nA6GW1Bg2RniaiYQ091dThPUNP+r6iRiMVKVLYvB6ASgttJPc3JRJEJZtkeIN93CE1sUuEkaOsmtL7S5i6cP7//s6+L4nZoCXXqwMgNktkBm/rK0ZexhD3D3WRdIAwM84Rw9XgsPl8SlXlgvsdqcis8a1GgcVx0gzmlgHM7exS0TItzXkX1Fo2OQ22iZWk4mbWml+OPi5n9QYV1jFjj9RbzOzVLt0eYc17j9f5IMwFHayoAI04K6MOFJagtKW+w5XAUrYCH7TZ7EbESYAy8CQbQgyAK2GJwlg8ndgjPojL0jJ/XoJitBNhgBXvcrIvULkyF2UA+SfEAPPtjV1/a2t5Y4qLbOeDnflOzQyUtQTgeMHPcSUDJ3SHXmOKxhGH2xyrCXuevuKZtlxD7RSxWd8I8hZMpbPYAu4kk5vdIySiGdqlrPGt8GCn1RmWof5OFYLzmABzZYoPdlGfOZXaWXR4OGBGPZ/tWUvpuusmyevnD9VfOeaS/tJhm5y7vLlIlX3jrUXgKGK9CyZDM/j16eAwr/BkxCVSmMVvXnD+/cvDi/lL6PmCxzBPW1tVdLbxbuEvQuvke0Qs9qaALDmVL22+xhO3PKRRydXspeN4N5SBG0YEeMjP9RFcADM5lXQHjeaitwWhAAc+jG47typ2X/mlreeuei4RrSMOYd9HIvU5n7kngFzeDRp8mVM9p+OYwCB6c5rM9/EJlDkb7ReefOXugbuHCHuCFM7eEHOC3EY9j6iOGW8cNx5qbLB7EemJXb65i3A34f/XU2WP+PKdSlpTcbY6cVz2p1UhkgB7ssWy1+h4RXqx4VlLYFNGfZzKyuplgZsoS8ReW6DIcSht0aYzCiwmlRnfHzl8p0lMLr4K9rbA6K/4BbOFt3Z/ytMCx1XB/RAxJ9aasoUOaL5uNPpbr5QaRKnmPCsLINsX8cCbBo0IsmnwWVi9M8EoKqc0SSerW9Co+sZy5D373u+YnLCMP/PMOh9mv0VyEXSrmxfFcuO4mDsVaN5qfZOKawWrrNua38WNoHn4L/BP0KQYMHIQFaa0hNj+UlBW35WBI160aQmxW7UjhPbZZpIW/UmkBNo0lvwQYlMUlbUYy1zlGBrKgRjBKJdXWbIHbj3mfWHgq13Qy/yqiuFLnZno0ixQ06RAAczX4JGwsLu3+Rp9nt5FgZ9MDzJuQuETLcugMNzHXChwJyho1FNrb/lxdpeIp7JAm3l448VSnXywiLafdrHSCxkAq+WgyhTU0afx/auyoAIwDa84IsR+AVgakg7LpEgJd5GBrMhG+EINNQ3FIlLZUBOWAPlv0tqIQXKvw5Rlw+w/q/lG44KxuigCoKTqPzcIm9KVSkGIg8YMWUhuTtnjcF5pT01q0BFCLWWfIBXGKpkSjBBATMCIJjOKgJBHAjke1dT2284JFO0u9Sq2NN8+3vH1g4VNnnWL+Q4jLzxFSE1tTp9FiJakrGAShWS/sFer2lAMGmavSqZeeEMW8FKH99LFJrlZtqBuuP5qg+RVMJAsmwT31p1Wi09CBWQ6O2e8IS/hp9hNnMiOarO9iiUvSGq/k06SFQL4KI3FiF2S7xCgrJwfYXDF+G6GoblCjVQzHs6Rs0U542EryBmLCpmOW+QtHOsUcsyrmQZxOt1lNElfRshuDz/weTIwxZFgCc+b0C/+Uz8l5S1FGhAM7TD3epHBy1ZGCwblDS6aThw5FQ6rk8Ye6Q1bqwNKVE6rtwn4LTLMRf14umzYFdxiyAb22eNBAgDOpZ7MBCX5U+VOaj2eNzMkrv9dYzuxgHdtVtWBQ8PkMkIm0hjZKpUKRbDZ+SD7sbiLAoMBTLpy4RzjrPXPVDg9UKfyftxXJ+z7BW/CKR0ft9gBjeF+fnxw0mstIfvXV0OKCjgI1/gELW8FL3ZSKdB27nmDTtdyBpMaKt+Axct8aN5WUrIlb58Ncthx4FtRvoRVMzOEAGmATSVzvs1F8sOOjPhUjppITl/5//4damDR/nfc07tymLNw5TzR7zOYRmE304gPSZaaXw6mgWOSIYa+rqKHuEPY/xaZakIWVI08+781M2GdND2DMv3JcXqpq6r01d5QXOcXaHyBPypcPbIJfysktzWV2bltxZctqU8UAYiVATkwFTbLs4OjGAvbBnzPfezeh4Vs9ObFMuqvM4ppWI26NMg9iIGpLgAcM3egiSIzcXgAdLPG2umte3cJ/7pHFYuRjQ1ghDhnwyQEaQySvsUTjTe/8+sIjpYoOjNX9EKpSTp4x6INo101hhukAkp4NseZn0NiC+gbhoRfLAWOP8MA/k1eqaAk/9dsx2FHSlBJoH6UJranDNLlA3VYb+/j3ZZbRyDFp11lZMvnMVKGdAR6u1o+7mdoIGoFFMGYNS0ebK0zV/dcrysIJZ9FBSggjPoooids9pLkwmoIq1h+98rMywDmGwIBwNC/OTFbFaeSVcR51H4Jjxx0IuWgisU0PdIUR2grdloPgtbDvjgoH8u1Z+Va4wgSz02e2FaXoYAMcZ4qsSnFX2lYUI26MPfCE95SwDfzh5exeoHBsZTREc86NbvLF4mmjNl/WDSCivjpWjFPKS7OrFLJnUZWpcj7LXQelHED5RmeQUUINOLKtPpjTbimsx11W1xHzICuELRbv2wdg8ZDx5UdY1S8pJmQgNNp0q7sbvnCE1JpGszZqa0HrTtp8UaP7rlhj7i5OeedDfW2jRVQUaq2heUYKdfIHhx/vG8piCilWY69KRf9u8E54CMF/bOM5c4mz3qewBMMLpqbklASn7O4Loav+EKuMBLu/ag8EFPjg6olktXe2FF5kArpvyzazszZ/Eg46TneERcy77WB18BnCmocBjZ2LhEV7yvDiLQWC5CnK7rLkqMvJWF7O1VIT6OCd0+SOkKT7q9YRvixtO4sARa59H5dFNA6RwVakq9vO/FTAYTQpAruT9rO4CL3ahfb5yq92nd0mSTncQ6BZkbspsSSS1micKhZwN71vHETjbAMRBqutdJA90Ocpi1SqvLKT2BHL0zAxzc68XU3HddL5otGmiC2u+T4tzWZ+cIe466xfKUIM5FQ6JT4FOpQMUMDCPZq1YsCpZItKlwiLCv6YGvNV9m9Tdl3TIxU51PlIBD3kCg2Zff2bRj8FBlrsRlA+y6zEouyDPRT1X9jek3sQRhSc2ymeHFrJLDZ7E+rl4U8JhKP2w+9cObfsWXuUszfPyzcLz28D2gEbWf+eKQXcMPL8UtBvhzr+QVGkBGlGlieahV8p5tCLYg0Y9ESjtG1Bme/jPckLPzWaZGTJ9M/25tWkl9pOwbnFvE85JSNn+ovkzSZRYDe3lT00GvBrXWzUNfIsV+TyHyyWXWs83BYwpaqpcVGAFQkl6APkJG3SSS6NrkPRQyjNwS2l+/MTNJD/sAZ9WdfkxsvkEZRc8rc2BUZXuqHu2K5g/bueBIzKqWAmHR7aZ8qzdrhBLHXXQDfwtGGwDFlpTpkHwCg664ZIZ7PKkQ3RFEjqJOSPy5hcmHp4oXBtPoPiJe9CDhhehZGhWQctswDDK30UgCOOwRJRBCuwCUwG1AOGlt6dv04SqacAF+w61La82gajpglFCzR4XmahYni73PJxpFx2aVHmjInlROoOy8I9yB+zePMAnKNyex9xCeXZyyLywYKBW5F96j+4sK40ToLZAKLl7QcObFOKxECOwNMs8Sls5xpgmLenE6+Ye1d/rLzJ1qkd0g6/Xyn6PhckIaLORDZL41CXOYFdBKBG1iBPUbwIMBqF5lOAOr9YpLwycQaKjg4lMcFZJqKgaai3nndYDsgYXEBgNqc4OjzvmLJrlyzmVsCHKzvOptHRrE50RQuITbeuPCwdRnaJLUtrRLfkQ1+/EyaUJ+qe3ZbrFE6LUBafJLPqFq37uJ2zWRNF7mXU7++KCbGP24sBAyfZptzdPmCOHOPPwTEcxMXugTsPm3TKQQD937Dwyv/h/13qPJAs5xOnlRur8PYOgSztOQvcnVsCHvFDHxQhH/IrlR3Nb1yv8HkTfBum/e/OBn3o5LbM9LjdKvvRwwaTjbJgmg9yZju45G7vWcpNZMSZX8KU7cdHkfKQJaOTSbRuOzlYNOsQy3wdNNlkBfOmnzWZPWe48yXscoObsrxpXiQmlTNjyxD9qBCihI5svgfwfcLIGTW3whr+shYuVWUKmcs+pEQT/zEAgtcPFxHU9YixoDZfk3m31/vENcf4KqiIVHNUjsdoIlFud7szLms4zbIEoZK73WrK6H749sIems+otXVw9rStidJjKJ+Qc4uJP4Td8Ws415CePsT2yI1uuK6/udjGHGmb33wNQjkeVVoKOodrCu9Htj7SKAKs4jQaYEsSELGldfQLld/LT8e+CAd5onmCKzr5sb/UMo6C3VA6m/SgrwsONgq+U8bRcYfN0Ls4/raaEZIn4Gr8ldJWwF+uwUoItjQdh16xEi8aZkK+y52EB9QaWnLl/C0ldZ2II77wMQkSarpukjgjUCwxlGDWGTlB+Zkwkc4RimqhR0ojgc1HLfPrrqKhJDk2Mx1t9pVGRAsNUZo9RZBE3lYC/UnQD8E1tLHI24eBZWevGhCLecRcoqnp1gDi98sYWTglDOM8hFCpGqIszPhgkXqwSbK83Z5fgpnufkafeBlSE9n37QFdD6yEHow+KWGDrF1tcSEZ4y3lTDu0cEdhDfLws+43yFfqG+Vzi5eRJiraD6vK2A1zFyHJ4G+KACMG0DmFEFpuNgFdJ7sRUk0Ceh8bc467cBKxoWgJ3A7Yii55ZGOB2yegvh4AQXD3GOsOxViNTFvIIx7PI08VwtxuY1JGQhUks1aYzroHkugpJKZbuC6vWgpOCLsdQtXd1MfcuU49eWj0FRle/VCAngbD27+X1zDazvROcPW3SAHmoX+o4aO4U+YFhYkHtzYw1efj6sFgLkD7O4hVS36FYj8GsoWAnpluyrEBWTgzzPqV0NCxG8/666L4RLswTyGzn1+m15zyqohcuIM1MPGXPSw1TLSSqRvK2oLJBZtj7Tnld5fnzLx5bBseCxomKBy4GLc3MQZF3DxsDTIPI3qmPK8fHz9x+2dFXuRfCE95d9UdUzxtUWOpwnw6opm/wCKBOsKw8RDIkTU9JEXBPXr7pRizU+JGfttytO5XAJ2kyEZciZ+QcUM/G2E8m0bd+TWW+cSy05xin33BkY/mnqwtUhqbd1n+090IruEYBDhMe8YKoGUcRF5peqd8SZldCTKZfIZOZ4JkvsCEraPeM5f9yuJtY2pKkbVJOUuUPuBeJgd54r41m7ZGArZ4SDMe3b2iKNn0lHeXcI1i8RZJEs6veFIE1wNMkTc5XUsf0g0XVgRmbS7KGhiwzG9+oTBKhGEWQw1iitHjlOrD2d2gvUTSUNwmI/FnCgpGB7j0beEADbrJoxYlaZFclnEUYDFjEafIzCSd0nn1QDCypDeWc4PEms9iiZHiyVgUPSKxyjIp3FS14GTuRiuqyCTVjVZozL+9O4d+SKQDAL8l5cSyyaq0F4Ityk3hmViE3+5bMYpdix7y+a7cWGKSNFMKxa8sXBF3mK3ciMSb0qAKLSqRTGWRQZlSduKT1ojNyFpdH9Tkuf0pZu8y39YacDv3qdCkNWRvgTLgJiPXDNc9+1w+XYt2U2TgUG9xePgUQKOtjfNqXtlhL2LKQaSmkSvJ1a1bfVFrN/mEtOtyAPyvHS27vGeeILqCUFxTAFDR72ZZktSxlv7H85bCUbSQtSURGXCl84H7+y4Q7j7DFehi2iD8JQinRBs+EltmocnQkJQIxzNGvHtxcRrayBpPG9PD2ywKU6VJlbc3MNEM14WbA4YsEZGnw9Q3O1k/53ux1lgu7+AJaPLXEIt4FL/yCTcnWJIR3YS0XSIBLYciWVa9lG6KhBdcGsuVdJrk2fyScuptP5IC9KV0mSRH4AwLUFI3+dXCaAjiwmRr9DNG9noQ2L63TrjjjrI85Lq3z28/04ZO4SqPGZGSwfhLDGfjISJMJMrnolFS8LpYZbLTNfNfomMoYxy0eIQZtEjevWSu6MmKJnvLKA6/MmK4v0IaL6wabu9e2zFvR9sazuuUEerlUEx+FDdLhcN9GsztinGzQyh+bRqKG6EuX/TifHXURcJV3jO9Cy0ej4kYecJwstxZRltEF8zzjEMdSrvQJyIyWBxbBYuMMA3a9EPnfSGFBNyVDDFYz1UN2daHVL37kbq8hfcH4VnlzAN3YMhsztw1OZVpB8cBoSBPtg0fS7AMka8tbGQeezeWi2o2QhI9cWDzUfCp19SVcva/392EHw+iAKmYyqPRJAdh1vRNumy/Hip6kyeUkfsGuFtJVfMDyzDj1w1JBm3eCIbChk77wZkgEhOf1mPu7AcnigFjHtS+7x0zBas5sBwnkRtMD7CN6m6XkdsSm4qgrU8X9AMY/67rTOneSrrnA7/y5oJ4SkGqgqBw9FczoSDNbBRvJX+s1ZpydQfoXiBJfp/PEkKc+wkviRIvzZjhuorkN4XiypXOXBcxPMhQF4JOgcfpt9cJV+fJ84H5JrfTzHvy9/FduN1uM5MNYpbiklQHZmRtuhYOBtIR4+JYntLrLhXmU2jBSyl7pEubPke2C3oOqH1k1zAiDce7su4MOpR9vq81bwwceOutJzwev8r0cAUBFhiZfgbazBiQVFSBkURbxhqzdZG/M7Rg8caiup61wi4CDDCH13KQEwVEu5zbguFL6UQcKwPvUQlUJB00tIdrF112URm3n3/+HTvwppJ/TKKm0IqfugKEdNHhlJEMzUqvkP0A8CPIMoLGn8eu/tPW8shX3cg2CxKvo7y1qd+O8umUA5yWZeOLu6zJW6FtpXw+hxjVbVcIsdY3NreWpcmPWDxtftS+KH4zMQW0COqW0aCFEjDYfNa4mzlJ7O5QMIN6/a+u21nAnmffPmPhupY5d408MvCBEFWQnWwnGZJIw4sRouT7JJvbUpJ/9uUOz/xdjDBwo2tULxAIxCXJDeR7piulWed2nXE63UrWGlpuQ3TijcIS8xTLvPZtJotAGilK3kqEaUXvyQ7lt6dJoE0i+BRqmHtBrDgsi6KFmgN+02Bm+q+pqcA6Y5xOPRNFHjYPJQ+BaN3d8+Hn++vWfIoPnHT7v4T3OacBK7mBYfLx41QihGV4gosv9KnR1DSpNwVg7SbfK67CIOXgVLESbfIqDDzcaMBM6tN0wnR3Nqp2d2vU7L5rTnGUZJd3x8iOfMieyXgL6QO59iA2HfEjN0tXhEOh+9asZqA83FbkwP3yCRLu5rvyQByqmkiqR21B+63JXAktugb43XpaTI52E8lmC0dpbT5lWcPVC5rl7CV2V0w20VUSqSavM4XNHXBPGkPQqbOLC/V8qJe9Gz+7DalqEO4MiKnBqZ0Q3I7xjEBQaGzUEE3LQh4F7KPBxJ9Fh56J1bbm7V1aAeoBOwMNB1hDfEJ6OIjLAV6zryRx30eGti+JFjrdDZ9/NLe2tMDTc5PFT3hhoWp8P1MQCLFJ85XQpYvka04WReqJXV6nDmFFDRc2Wc4cqNvWBo+lI+dERmAb/ms7GFxNpCRKv4KVhaCLNpRK2QOH5grtVaozF+46Ov9M51NPKRg+tNQfZtUz0Unkt8sG89+63ifjnbmDHZjwXVfeaeX8OuHALhoMnORC5HAInaZEVKnKrKC6K0793JwSNXIJhUVbeCRW3tWj8cADL8MwUoLo4/kJx74GJo+BWhgoHc2k9XSEOpg7EX0TpaRbTxjdhx4pa1hzBhBOWW64UeZJkZlJY1cTBvmFkHfg078iskiiYlEfYsklPyrUXIHd569ZwyLMFrP5JD0q4QVy75FVSYixjHFqmiW7HqIx7NndxVX2zU+0nRoRGYd4vHntFaBDSh9Gg5M1QZojS38yaJXIdWXgC4G4ZUQxl2DWKjebcRR3dCvTIaGIS6wJQhxKVnfgzi1ljtd5CNmPSN7CGm2c44nZ1RSqtWCxM+05rkWAOHHf+249eWRiY3Gs55T3iZFT3rxsX2PChkgHiUbj+RY0Eu3mVjhDMA5J4/7bHGDQWbxnLAyBKWJP8TNKzkHIPwz/C5Oly5xk/9MHDIOwBew8BIMeywHGRcK8XSbQWIC/bV5qZszYjEZR2bvzbWxoZqN8a1MfigAQ+9AeLRor/ffzDpAYaPvPSFuBDPDzK2SU8XyKRLss8WwnnCrahECST8/Ek+MPFXm3hOb5nt9SHBBJwl6RwuWyk0NOH+o7RZIkjC4ibD5IQDyvG9205i5aZHbVaEciCAIcHjQ4ZPqBn9KYeXCB6sfEsMqKr5CUzBIayQ9uO3TiaqGol1DHnsajXu+Za3YR4Pi5afcJ+aECJP1Ep8MHjuN+QpFuVscLoT/UojJWnbfraPuI4vHWk97K1IMkFYxFkoZKdW8OEDr3X3bD8oXRastuElY0N5fkwq1d8Ts0IW5uP//8uifYOJAgD3H7QipKuFiKJuv3KjuCqahkD3z+mVC7uXlFcxmRth9AOt7/a76fnoQFuMO6kkqypoe2LOUvOKXLad2oHDduK0+B+Dky2M60QVczxpSxpWwCHGqZM6kUSuu3G8lwdjkFFCPgdCpWDaYM/dHP59yGoOq1xUlX11hQewO8uGmN07RrmJtVutyKbtOyHVVgepzPeR1LRsJD9NvlS/Luxg5ik6sYYAB0vG1+blrLTF+TwgkH9E7yAExabWFW66P1GWkjDfsqVuI4tWzjLEIMUjCMyHkxllJZVIAsTqhrQZ3LwtiKWHHHmuYd3jNHzSWYbUUqsEKRM3vgQ5+BTUF7tROSG3FWLoQ609L+JOe3POVds8Niqko5iwCoRaULQVuK3GRR6ppFingogL5dyRNzX7+01Ep89gmvaeJ51pC+w45CkUOEARAcNjuqwe9BalNTXLUHNaZOf7qY0KLGdPWNnGEH8JBAbWO8Ch3Y7U4aoSt07oNpcnO8EOWM3qTbgn14JoBOjrxQdDtAwt2rMk2cJAikKOrfRCOqslIlHzXe4fOl3I6+0UhYN8JA8ViBLoRnz2CFNWOmMg+6wP/JOSYGgxkSJczJqRvIpgvYEepWg9HMM805ujhfeOvU28ALj0SihLidpb2ayO9MoWQCNisrm7LprOVe1hH45TODG4ulwDzL93EJl3C/PpOH7ENpF6jBS6RIOKM0pY8yAOKkvi5//89jly1a21HEYZDJVwm0hHowZ6bKVOxvBChqnzIcIndmSFQfrQfSSdRL1X2vvHxiXt2B672eMZhWFLxSqDsI8WgYrC2ijjmVUolXXkVIkzWmtD1SvaX+Hqqn/vJu2a+oYwHDnDDQFUf7+3Q8rsvbHTzMgZJAm23JxuptSUEmJy/p9MM6MswOrbo0ROATd1NbUEKcYDi1DCd6pqKD23Mt8xFlvnv+E2ekegWYs5QqZcPI0UoBPAPdZrpnXHYGGZ1KUsU5Drz99hmvd2mAAEOkfDiYeRKiQqJdSviCKnnz0wkCMMiBIWtUtA2h15TtqwU1ecq66kDzgfmQIeAQPKviFD/5BFonMJzyD4JEF2RPwOR3hYkwbEOHxfMe2V2et3X3GeYF8fARBQjgUYsRJkik4NZUhrnHEATTqTEvWSTdteUFV/PmtzHF1bMGeIGwOdYAVVM9CkWXyBtPAQHkNjLAiaS75tZ8XN5A4qUb6Azk0IEWzLojEfatJPQ87SA3ZRLXyep0MM8zYg0+Eot9XFdsJJ6/9suXmInXhuAXzZskAKYyOMhmUUuHElD50lQtGybHjj0UbsqEmTGQ3lcwSVrqhJ0TxGUqY3eJzO5PnNQbCj/5tfdJkAao0yo0bDim9O1NK6PwZseNOYLZ+nYz6mFGzqBw0oQdhKspf9cOvwNF7iHVXXG0QUinXXGauCiH1VeQ4fjokXeF1o5cjf6phf/J4vl+G8qtQRleWoE2waK6jhQbZfEK6FVLEtFrbvt29daGj+bM/Q95Vb71vgd20I+fPx9PAtjwM2YVSUUhf6lKs3pI+8NI5rjOxmp0R9UDpgjKM9hbT1i2jVy0lE5h2gJkcgdUeluqJWeR4iY3hLUWSBAOD/3Vou9d0FiuyX88bxu60Tp4oFpxZlkXnq6o7kBWELU8sFNRctIwdGS36Okjwj8sqmxGNO8o+ukjhE1BEn8gB/1wN0iyw8DALdURkJLhXGO0oRO3Dw7+uLky3+jL9fdvk0hVUpNAp1zTF1Rl4yNCj0V+ZYgbrtElF+/78fDuWPl0rJ3DqO2RDh/2IxXI7EcUDYwO6WnZrxLHwj5yUiwv6AvNLe+AhpLwiacWXrqwp8GtH/YjW92gq0A6EDhelA/xAupDt+KNE4lwWLUHGkBNxc7b37XvIHF6CoL1+x6Vx4vCvrDuSBmwziTy7biPj/bRwZYPhWwOp9EdiES+WpJXXf8vcGP/f9Z4bvotMp1BH0xJ+cTZPRlQt2MJCbgLdY3cp6+uzOjyaDr9fpMR+qC2tCj8S/y1wcKcW14GOmSeM8OI0NbYKrFSXpmFFdFKp9tIBx69tGSJ+2iJCQp0e5lA80i8olA+ji6xMp82hPYWt74fIQWD0iXF9OLSvo2xTVQ8QbuAxkVqtIV5w7EL8reiBBtMKgfirixLt42sbAgY+mOxFR+3lsy9wGdgDZndQTL7YeQ5SRE/TkyCrmfdJDlQwaFB6aPYF5hd1gy0dwxd90IeMP6WTVog3CL08viXKkwXdyAnm8Vk0i7qcUpwzPIRpO2I2Bj1jw3315jOwlbh6Jn5Fu9vPQod47fcuwWDCrUnTooSNwRcacNHCVxpNpJDNgz3MxdfXFvk1z8fthX9cGYS4DYpdYFoQWXKniTn0onZZWL2bpMRDCwElz30UJFL/oFT81+6u/ltXMRv17ABiRBGDU1kppphXXIkJBNMZUNTj1Gb78SLH7eXytPmA3jZAZUynj5hxoCcjsBr7NluUOSQvzGsknRUF4OrVmUPaXN+GGusaIDWfs0274Wq02Kq4UGzJVw4OoZngXrgIIsCPU/kJBI0reFHhNYqHarrFo7ULfzxwredljblcBrNjLmSAW4PG/hEg11m90BS67u0gOSUh8vqd1s6mu8H4NzS1tYmISYvy6zJQb4Xpa/LV2j27Iv70BPHaS+dWI60p3tFWuHGNot8MJnMDZOOZrsDGLErGg50P3A8H9RYGmxlF8sO+oMv7gVR+gFbaA7Db6IrGXWA31ms6TUWmSV+A+iEH6mJlZtnFvHtfzyqQApA4QLmsPxHQ9qeAomh44DEGhjo6UPvuR1EnunzlsyZU7ASG1e0nyExeOYSBhiWT/AiTsTGtKiueLbLNEcpGHYwIwcxMDRHxuwHZI7tLHFYTux6+yXwaBtTPT00WZum3aCrHlodsonBQA2ojhxDkELxSiCqv1tsnyFj9aWJU6zq0cQLMMknitM9isZlIC2RlC5CjaYmCe499DtFMsWjr8fai3sRTeyY/wR9eYydBHIZGjBpWOgegR9OU0hhTaN6nzSMyBIdRS36o4uK9ZzNkEJ3M3PZI10ebOOKOGNVdIthbNbERUoopFGLDmhxKdmdDgYCS57Jdw1HM9BTB57dBZWNZQHfxGJwfj0A4ZPm3ar0SITSOcQgctyhpSCd76M/P/kZVXK059VwdpNPUPEChDsxCUBBGlO3q0BPuBtlXvtle0+6HCdDu+OPyLKKvdFaxO53nzmz4+0HKAj3WzZf1k/tPSzK9hTL9GLcLhsAL9ZoFFVDxm0xFOlWdvc/4MceDD5jljr441G3O1jnAFZNjJaDmW54KyOHUEiBNtkfl9UYEXi94PfetIYHe6QkxS4/1UUSiRBIKZVQHbonWpFJ8EIO/bRWaC+tp+6gtvzk1JKkpJ+5xnRNM+e+YyIRucjRwwcuIt0cWqi9f1tMmGoGvXD123BBoKdm4D3DVdRZOR+SpEqdIVi9OlpruSvimvcAOdvabryRO/z8sp6NFK1S9EHlqc+ugnOGS2f7NXfSNfAVDiZlOVhoXNvV5QoFtQLoAAYquzJ3wFaUlyrKLcAc6maS1Thi+TCWwyljmF+6zwEzC/ARZOpSdGNFaBZelNhCxKy+D/+k0iaxjHBrF7rFIDs1BRtPWsa4Hc5HNQpSTz9SkuqJe5w49Z+u+vL8M2QQRNkAoghtuSt00KGCVVMpy/bUGFk6elQze+LGe4s1xhjDHHCXehOEEQQBCyvoNB4N48pxDB0m4sFUEHaS7MioehQN1G0flT7mAYlLxP9MgPF9hSVrOjNxsAlBBUz37Q4FsVLQDDqS6d2HfNbSrHC4x84naeq17LoQfn3oW1wuB4xABo0Wx7aDsjxswEAymU5nh/jM2NDJkmaFe77cRVhzk2f+Sz4scpOH0YSBsUwenAOs2sTQ2PraKCGp6MQUjejwyYsLXn2CjdiKXSotcgNjdy/jVcPWlZbUbqaqukYxvFPmGSlwVSLwEpmziDnViiTrzrt3vXTNA29D3/otZ1XqaIw5bEAMlC8H3Vm2j8h7qDLVnzeocVisrqKBL2ltpwi1xnQ4U/wh8t9IhBjIilcpcWllk5sZq4e6DR98hZctKg0NNP5HYNh9a49abvKkoL0imMdyyuHk264iGogkae7AXImktmQgTuU+/UKZmXhf+33tE28j0uFBr0Kirbhpt4tjY8bWVBC9F3TmcoMmB3UU3eI+Ks2AyMHWwpGFL00s3CUpt2B4BezC3OAHI5NBH+FMKB7OdxfOJqPjr1f2gm9d2x4TtjzY85PD8uGD6MHrbOiO2yoY3RbJPv5knAWgnM695T2y+6l+og13euONbbfAPfbB0K3oQhbpqlwE24kz11PJuPFGYYO8za/cAuK6yUNpJQq1Aq6KODaUAbuSGyrPsbMTuhpDrRvbpKjujpuI1RVG4cJooFs3aC5GbuQJkoxaKxuGX3Y/9Ls1a5YCcpaqZrttUvzQEQlzVZApBMbPjX6xvvN17OYqyHu3Zc1N6ElAQ5TNI7jiKo2+Q78vBfLRiOTb1Ns+KC+D/k9PnJl/9zUsWK7yti7I5ESOkg4FISM7xiQSA7Axo/ld1Jct8exRWqJ5Pr0GE6pwItO4Ai0cDQWT6mQyFIxqXGn0hfl1GOVepZFTu54amTcfDgjwGQDDspQ6nGohFHeS0gnjkhR5VzAbNcktcaJM59t56ox3zZm32y+rJ8m8Bg8KK9HWhdYr3rAkpVQWV10eeFUMfuijbldW39ziim7Th7ELgY358xZ6v3/ThRbpllsUnQA4DFvsteUUkeUNR1Qq3vLpFPd5pzfWWk0aXkZPMqaislpixYjwjm2VHMjAUPuYWz2NP7YlokjYCZ8sjwOamU+EOZ6xMSxxkPUzdkUhksWD5OWTyDfzHloY6noQHmDX/BqhSlsk4XwQFWvB5PVHXLl68u2itF11IMbA6oOgKRirU3ZZ7bu9coAFcrt3tGH+soV3LjJynaGDKgYmqh7FsdWAdYbaEpGzTvaZ2yu9hVR91RyL1b7ULS+VMAgUrQqD+ZkJJlnk3AlZeOm0d4TKKbMwbr6QiVsxppZU2MP/T707arhKvhyPP4mZTDAUNMrNGy7tO9DReM/1ndsU8OpNN4FZewbepoSU7ei9m6Rupy42FwPe6Mcff5zcVZToLbvLBhB/2Svs7lS8tMKN5Ga75N29gXiwXEuhRuLwlUVksXO8v4w0bn7wrR5qhOL5PiGGtJSqrfI6krXod+x2shsrx+S2PNDDslVJ0Vl6GG0OzWyBCJ4Eujw0A6MwKAqYs6XsHs//XewXvzh/vocya+D28EPls+UeI5SMG7oejeYRizqzGydLUcu81S/PeG/5PhE4uiNIEf79LswBQh+NKKZVabaiE5VqGAXYegl2zW+90IDRYizuspXfQcmkkYerNx0/5SWBNqYuVdqWRm0VT1GYfoCO/VUIfP+zmJuGxhrem35rgTg7yJQq8Kq63Y+WcqN6PPtek1OlLxsh9OS8UojVfVxe3v7syAiiV9JNv71pzAGLOcmnAobRfV0fhbOPTY8Qg75EIiUHkC1U/1mFTF27Z+0/Cm97FXgyVPGWNnOk6vIsK9F2qCh2zWYPuR2nE5iCjtlT8bmVUrkDTTAX3vB9yftb70Gp7ZaDXTkvn0FSAK5PB+WmwC8trVbhmpZOCI2VBknsuWvm3/3WSzukpHSLJZl/EIgC7AJyxOAlLn4KWmcwTun1WJWpZ/OuuebANW+PLNy19BZFjMcTZgYzuqPoByFIoK8A0MOc5mxGl/ZOlXnll9XGLhvupM5bhw8aUXJF6yV8Yr6rz+COyyur9K1thkHBmOTGNuUWr9Kz8Mru6PPqEExE1MVokVC4fsmSQ5DXIXIFIAdBdm8pg9DNaJ6wcf02BhhoRYa5HvCdSInEn3UPpQNH5l8557Er/2oOAiZPP+6iqjpC0/FqM9zut9wI55RHGji55Y5xe8MrmTg+Gu+8TalOofjjejxCWg7sInlLZbuU+xXoKN///o3oAab4h6+7Qium7LxbxRYJ1c/911jlPbyMVgmk5sAwulHS0fMxYd6kyxeOosGyrbAcpQNuqaLytZ+yACu4ZIfAYGX5tmLDLjfeIxx9+PbXK7CbkthQDs24XZfhmrdESo5Qxq6uSP27ZS/aeB+T02eQ1Pdbj0N2QqClXfkhGLYi3xK1lw9H0aWvYmbOm3t+UdeOTDjoA3gNGdZA1JbzbBVvxRUOxePZdDR4xevlV7GHzW4TroIUuvC3Y7iNg1ru4EixGfOgcy6SIZyOD2lFmsFYLxT5XmsKXe3rhPOVNb/97ZhqaVtzUDOjsUFYl3BEKIbDyUsO4DoNhAMLYtXaMl92ynKLfweiLPqYx5I0TVVKLFe98MlIMq+9JdNCSu29uZLFOoRfjOxAic8lmFLeTRWpOWvbFaJp1Gh0ZcCL4OTdbALImn1DuFaoKtuFe1iT1aWSkY7m5To0WAfcQ6qM3qLwMnEt2PdM5T5y5P7ZVS/95LCFMvrD+ZdEO7pwBB6+vI5gI2nXdXvl7J0W4eVOEYo40q+gp4BKTyycX9Dmzb9HdDnKSCVUhcbXCuv9ZE/cCO2gTdk2UjPhdqOZdPyKJ+OPP45CoV/WbBRenztniUGGCsLmsn19leFSaMrTO4B2PktHhHk1/axI7Hlbwmc8lhtTWVM792EdtnuQNElSMBrL9RyYKPdQrec2mm/cz5pKr0ZLjz50eUbCAuJwj8cjT4ZZAQTmtYry7jJlqfGB1roeiVs12y65BOMDN85HxKyc0zBi63O0ev2PVWTqs/s3DMuATiq/tSylqFGoTBjz32M+7FA8WHWAUF2n/xOWs0Vaip5FOEGzFb1FboG0vrd/iulDF42gcwL6ubZRpF2x6MHi1yziV5gI7/zV3C3VvFJfTkB5PSxbKOUf4AV3g1aKOCj5j8cNaHxo5TBedc7igVPSGvCIvAZqBiwSKRt2lU4Nw5jHIbRayT5eH9h7e7Vmxn+4b97IS2vaztxgIdBZY0myGXA2LlYlB7wZJFMNat4Il9XkeF2so6KBTvv5l9VdthCR3ZtugoXmzU26ZfE3iFTVsRWLUJ2JaHdAhfu8ttrYs/Zr7p6oW3gY0luS1li6h8xRdF1x+HUccEWoMC6oVBHMHs7WCtXmMD90/mW7799GzRv8hzH14r1w/jnITlOf1yW4MNF7xiANsrh2uCQOuL+Tqa9rlo6hPDWnv3KaBMMHw5GIlgswaFV0A1gl5/9AWN9J8cyl3aHwQTTv9VUx2WlfkTQl2aDT1YoKqbhFZsEFRuO3WPyDsauP6EOBaBePmCAnOqijU7Ndeh7zKZAWuKKSvOBvhFi98UZitB5h0Z0sr4daL9iWP/1nmB/K/7vFNKYzS3gxXlth1bS0NLbgops3PdssYBjNJl5Z+rxL+2gnDbdgH0D9Y0FXUGb/7sdC1YmkQu/LL0NbuWjeCsIcJ5Is/yyh9pzs7f2sZsvi2+ekySiiwn9yEu3dWYVVLvviephGlqP7Kbb3kLCpCfMGkqgT07q6NFckFEpfEcgERj+4WqjrmIJfd/uZuw7RGkW85Kp3r4hHCr5fk0+TuNCmwInXq36/f6LHb2HeHA9lTilyQzphK9H5utDv3+4+KcTuqD4j/MCpow2k6pAY8OvBbncyrpXSBM5ipLtH5/bmZsuUjzoYeemlTtaXg2BLymKqS0CPxiG84uGQkc6m01e8j1xzvV57XApUH/l78/l1B2p230uihCgLDafQfN4Ix7OkU2TTh1D2lnwPvmQQxcObphoteNWu+dcMdMqU8Oo/CNyP5ODXFYG3UB0TVbP5H8bowKv/+wrAgHSfh16Uu3Yhnorwlzo2WixVo9TrykCAYNIwJqPgteDJKtPszDnhqPe/pU05WH+woTuUW8LVhdIg+GRg7UXDrIeYa65wddUF1svEJPhYDkahcxWOYo7X07T8LDKMS3ixGoz3dpqceiPTP+1HDM1VKo8KLxytSlyNQsv95DvAqzJPhn/v5yFb3keZn5rl0rI0nM+FVM0q6lIPjy54iMT9P4G0mDASQT3+OP4XyiYR+pvD21YjXCJ9XhurEIpvCptkZ6efVAwI5i3CMPW9DbBNo1dO8pkXEYttXHEBJsAa0Qzl8TZsEqpPsm/ZwzstweXl5lUtyT8XBDN75Petd3wvtui2+T+lRsfuQaG56oW05zXRLW7mOdaRIlvUd+2ExpUcmek5f6i6jQ0TExuwRkdNa+19g9RB91U0SJlMpvv6sk/Gn1z1VTzq0m6PVZ2A3FjT3C5s8dNVeCwDb7EudVtuqw9qJi1gjg/SjeDPCUijnwlTfl72c7rwwAEson3swjlYwqaRNycSN7LorqQH+oWbV0y5wDg5GslpCSPxIEIUDY++g547GA0SDmGYxRWZSRot4r4NKLxoCgYhrZGMK2yCk2fDfBoTsDKgJiczVzz55FA8bAzhKLZ0Q+yCqTbyMjHJjcyTjWDL9QMoAaeIsDsaDCaHgj54n1dFWPlH3RQrNF7UPO6kKIsFBG50g8+iBbEKW5f5UNF5C22AaNZirBIwyFk48mz7NiaZJcw4wLAXrdgHgyKhiOby8X+K91cddvuHL4dhVbHbsCwVEWRmc6XLLEVzwvPcyqG9jKgor4bRBbnkLf4FJ9Kaq7pX3mpsqg4Y95BP/sbvQyxT+gE6+e2/fU5Yq1Bfof7F57xbVdFpbL7fdB4gtgAHV2ft1SfnPGzmGuTW0LKBaITmEKWrTF14E8TJ4hM3stSW/ktjsX2jcASHQ7ZVkacjyV9ujsUuHSe8QB8Gcbz6mNlN6yFXB7b5l24baBY67qQQBmoRsUg6PmdxrBAi+uz2BRD7e1+ozuzsQG++yeBh5zjlWNlP1JUIwD95CBSx6Lbxhr0/nnJgbuP5a1dw2d/AlthLPa1XtKxYe0Hrita1Qm29L2rnxUbj1QfZFxK1KXg9zvto2OVgJBEPLMF82AhLH6sXYlPt4A9kWkk7jo6w+2XzmhvQfYHsImTL1sefXoV6yKgxKLRPcQJ4vB6kFtI33XTTmm0DpsnQu7dvtA8Togzj8cgq1K1pc6vKddNd2MkjRh6KGJHX8uLYzgNzzzu+cuV7j8f/4sknn38eDUoDc2Jv1C16MTbF8HjZDFsReSJldLhumI3kCKyGzmY8mQ25QCUhpMwPza06eg08u4dFurEG3NA3Lu2ZqK1lJchwYSWjhv6ej7WzhPL8+QuxqY7yP0KcKSaFW5ay2JduzrK3lftOUYX3T1UBgz73kki8idJfpcAHgVwKYIVj54pqgUTqAvnJLcSrdBeItWxbeOCjpFbs1ynM/o7XVoWcnfd+AoF+y438OhX/wCKh95E5SKVxVTjUffH5QmHoTvGjEKdCktwEp7z01MRDAuV23TaKhJywqyi8EIkGAsP/IrQuqnaQl5kYYJGBNsuOCW5k9D/2fjQUj0QwFSVe/3kfIv+TlN2dOCJUG6n38j0P3tPJsQ+V0S0PDbqbKE4SotT05G4W86xtoO7uYuZIrTC1UIPBz+MGu90soZI1+72rPJS75c47a4Rv/LQI/dAP7u0XKox8ttjX01piPTVLcF8glOYlbVy4gNVoyAuaO1qm+OratY25GtZ7ecG+PH5iTv38RYsejYa4RhvaOAWbmK4ldhdv8n/8w7XD9lf5ZI+ofshF8ze7kg3fi03N8POEL5hVgj6MbLnv/a3wNVKzVzbYG8yEskInjmqfB5p7d9+vMMhBvOfswCah+VJhLqpVm5DLi2mTriV2B/XlXzT1Eb7o7CGtEaQFNjs1sUXYYufdC9ADGHVGgTATrBBG+6Za4z5hkBrbc+SzMNoE5rj3DvfXbuq/raGJNef0xbPX9Z7jETcwAodYvZHBVlMgkQgm9RCrHbaVxrBCxZZ/CYW8OU+4x481sIhFOjI/kAxOBrKhiLUs4GPTrqytPqh2Z6fCBDNYtU265Cr8V8PoScca95YATiRSf/L3e6pd5wP3DNwjo/aM7rOtZ2I/c9A+QzNjEGP2abxXtSvSFUxeMad3imd5tmfges7t31ceRHJy3Yt31MX+Zm8DsnbTofhXIWiPSUQnjdChhkuF71WZKY185gETcwgwethAiM3fE25rSEcgSOofjwcW95/HSqMzhhZZ8nU1odjxJevtfD3yBo5uoib1YHfWQh2sseSksPn3xKRfLwC1OOU7p6JRaAwtyMVAdgl+QvMCeRk14kTe7Tu1m4sTDVZsFqb7uW/DOGogqyrd7RTA/OYVGneSYgQPannc8dLb9qJ8f7hZ+OZFOojE4WAdfxeWGIyN16/oMi1EWATtU/9o+ldr2ws/c5BjFLxigSzBOLK2wjXnAN8fXib03nN02yUgi3l8lx3XjtvZ/BrMhYahHMH8odaOc2++R2m78bdIeaJBMi2tdf8yDvHet5yPVNbdR04K51BRgDmkRvdI5JqysI7AW+xmfSOqSGzJJualAsMvEVqnWqZ1cGBksEciWwBjOS76ElTS37+Fs/IgmvEk+dSZ3im1RSzx8oMTA/5bPACMGy1Hr9prpwq+RAaBlXikRKGnoZHFzF4KGNREDGt8Hy62TXV7m8K+hDFkXJGleX42NoKcgnlX/HmdIFS/0wcG+9/CNlgGGTnU/36wyf6qjoGPGSjvIbgaNR/kc/TK2+umEmWkMfQOSLfAMbXmFJtFGds0TgguGZOBlQEUQOjxJ+PpjNxfZb5VzivUDKpw0nXueEu47IXLGDNcfRs0NiiNf/EXTz6+Eh0pdV/CFZlK6Ythejx0T5Zh07ZtvzCvkf7sRNBA8NG1apUrfTsehuQjPLh9R7ZM5Vlqv4i02P37KasXpr/T7H8e+mmvCRDNwtdErvb+xnPyGByXXMWgEBUS5K+oEgVobm+fJmTUCFNaLo2N01ph5+7d+yuIeQX+5IXdwz+e5i523jV+/+BnvDgAkDifV6ggOa3nWuEcDNvY0lIMUjVuVo28993P0tbc5O7bylPxKgYRF2dFNAs/5gzrbMIku/T7d9WeGy1bbhZaHtyGxNWjbwl/f1EzDSey2/siYR5yyepzBeGbHoIk5csD246eekv4+CE8xTgHDEzaCg6Bql7luk79uS6PmUcvT0w8uL8wuQpwunlFDQ1MkVkzifqdsW94TjTdJtjqaR+EV0t3+XzB9JPxodEPHs7G4YKFiRiG7/Kji8upp1jEDJB+ANBZ2vsxuhYYroQv/viqSDzjfuTRK9KPPw5fTHovpYSvPcc2Xv4Vir6OPitcffPaF4Bc9iAazDyOMejZ9xEs+ot4JPtM+fzN0kRikMsWSAFcpzDvTRDPOLW+aZj8sz/Tb73i6bSdEg0j9gkhdnX7n5zjSXo33DPwVr6SFWT5wudylrg98vQh1oXseS07d0pZNA9Bhf33XA+1benATiqbB7KcpD4zcdbRb8Glmzet5K1ru2+/9NI3zy0SSWFHKwPSPAkxbKHbhdo8+f7LyfHx/mnIZEbj69nPHEe84yFhtp+Wjun9tG/UESo+v2+e+TKoM2tsxeXuJn8wmtI51eT6RbHpfrsRigpsugUwU+pzIrHr5DlMCjo/+X4vaywAyBbmd0bVgYZx2cgaa/7GHyo0Mynw80YGOINUUk6eQnT2PO/kpVe/8I02XeO8DiGfPdkOOcAUDPnEvHcbmEOZWk8iBfkc17CnvT2WmxnA9rS5nW+7ZoEd/Tjt0Jbiu8+NXBe146sP9lx/dKJmy16u4EA/CBy5ve6N2tq5DfXxv4jH/yLrXni1MCVg4PzbCDAQ839Z+IIU7jCyrKJGKA0be+OSVaueXhWBU+ad5j1THqVxBfF774Zerpa9TK31ngdyfWXYAxn308tpFnT8mdhDF5xLaWuMlYQW6TTyq3rieV3PwpWuS1JQWyJcesc5H7UjP5M+BxiD4a4QyzR67Th7lJ6Fm4RLv+Fte3dvyWeg1o1TdpSN3GLXLcJ65AxwOu+FS/575xZJb/Lvb+Kmqh6s3y1snh2TcsQYf0O4o71D+Lf8tEylirRMU0fhor5YW7iNa2wYLYrU9MZpr/ECNLR79wsf1zwWZoPUtXim5hu/3lhq9ZFdY+92mencsemC5c9zE6PscsQ01evnCg9NT9F7E1W8sT3mBu5C+Eveu4UcsKxPivNVybjtGzfS2Lpnz9o3q1AI7NaA/fO55zSMTC+yGWhg3mq7oQXrFxKMxYRFj6WfRJQWNt6VdYumBAxo8ryJWieCX+vZJFGkgtuijy6MIatrMB0JfRruYpkLL37jc8Tuo3u9kxZJuRLBzNPU5CMbeS1MU5SniqiW5MTtaTQ5H359PGgmkQxRQmEojrYSyXeFum8m6p+3FHejfYdKyGDjYnQOWc+P4B5qXzwXUZi0z7FnReuwm0+XCsc/58YQ0Zk4PG2B/CW5+WSHc0FzdR15Oot0CPBANH+jDPz/w0+78Aw9M7VtkhtmAqEv3HXXTualbuoLYIaabL+3dqa6UjN0WLSy03w+m/aYMC31pjGfYgzVcW9TIJe0NEe4Y5Zy4P4tAtofLWDKRkC6d/EskVzYuRdiTE8umO6PFjpuJlOXeu7unWsOc31R2BRPwPvQZWOz9KYEDEz5u37bPfd8sYE8MxtYwF73IRixUHjojkWx+flM+TnnBgzA55smhlPXGVlywSZJ6w0BbCHMEqbmC7Hp66zCMOuPJEWizOfapWlGw5apHUJT2Sj9UTNRMwTAEOWTMB+v/eb7bGnpyOUmu6Ho8YyrD1j9dYswuNc+vkWYtqwftlPr9p5FQrvw3afCF/uDN8b5AFuEWZ6bxQL9fLqJIQVmymsdHS+MN1E7NClAqfUz/VwrbIF1qofJa4uknsZZsfmG9TsFEgS9jOtk1Px+Pbt7bIa6ANwNXHBuu6wsh2AvDTAeJ6Q1i7+3RPMhknMABjj92QeYegAP8ia2dVGavBLQ1/p3/yD8Va4oQ7/35umKRWZNyHCFhB8+ue/hvPP1yhncwDyu69hRW5oL12A2wc0zvMcVwruUgs0+cETbB8+VnFNVAN5J7c4l1jks73K8edNMiGI/KYvjf/292m/DWM3tm//rRIwWxneUSzA+M6bdXMO+/Tprk+rURRTsNs70Rw+ypHjEvH568yy2vp81u0XeanKO8N/O8vC5v+5kd7BAuHnWBAIBKzv37nxuJl8ZxAl6/lpovyPv9F/CAptdXdHAZ+cCDPKF/OAiNjt7TwOPWD3YzPTvVuFkiNVGTqK45Jlrhemp4eOUf2gfvnL+u7AgPjLn9vqiJ2agYYCQyLBzDy+EvhMiJQmjflcIM3bRDQNzohQwStzWv6C/XeiY4TMQbEHh1TXfwxtLey1Me4n+vXuHX4i9IHz3mYps3XvH128RZuXdISpxMhVlwXMzBIzGRm7EUwOZ3bNg9rvsNL4I08bGH/r9LA9/wWZzz80MMdb//ubZX+TXd9rd/X8zIxZZsX588Gbm2ze3E7sd+lZGR0iuoawIpGbKuNoGaoPkHhFiOZ/eEcwsY43dQ9KCa6f3ivuR+2DG2R5qvFingv0MOpMNz4RdiZBkNHWp2ct6TyJbde4M8KZY2cHXUYTy2OyomfnSA1ijp1A11zhDytz89Xe48A3EPtsvdiCHiwcb9m6aeRTo9ZVmYNM9c8BYQYCBbhyS/uhnf4wr2LDXPZ0UPOEbIuff6rNZ+Oxe6lnYp2eS4/9SUhI+9dKtlLE6WOQY3NnARurRL/bd03S8xbaQRyrGc+9++SpCtXZRF/WTM2D5DuEHg3uH2ynKQGLgoH2B8K+zuEJuHeliU+9sfIYdjTxaLunX1c3KTM15mL7DhG+86Fl+XugfHh6+867F187mZfrH9+7de+/evYN/Myv3CaOtZZ3/Tu6w8dvf+1oybOCRmATD/7iEYc6BRe3r79zQXnAuNgsnYaiZTS3XTz8y2JJTtp4bZu08AyiB3lszU8TL1TzJqjjwT7Ngu83M/yon9XtrZ6kwM7KQPqhraf2Orf8r/NT0btmyZXaSuWZwL8+P2flHceb8EfJkGoVvbR9yFCStbXGJl75mJovcaSaxyuPzZgoXRYofTfzbNLPtU8ZyTYOZEHf/rK7gZY43zntn+6oPIeIv2u8UHvqOuf5dfho3b27GYJbNs2KW5pZvpcv3blgwPj686d9QQxD+2C5orpJjDtnwC9O2djb/oaZ0kZvH3e57Z+uXQmebBXY2hNLuHq6dxRX273Wzrw/ODoE3DVPaKUodZmsWvIAgufuz575TMP6r/LS0NLe0NM5WHv8R/Ab/3j6b+gcHB1/esnPzt3GP/O3Ond/mXmpP0iYG+1//4WzPsH79IIaDz5Lla+inf5sgRf/wlu8467tPFYH2h8Z/F4rB/y9Mt1ncTuP/EYUI/z59Qd99vvv8n/TTgVZtLS1/9ADMjPW+5mq7mPb3YaV+G48Qvv6ttt/8HR199/k/96fmuyv47vPd57vPd4Dx3ee7z3efP/rnfwdz551ip9PnGgAAAABJRU5ErkJggg==";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const DEEPSEEK_WINTER_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/openai.ts
		/**
		* openai runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/openai.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const OPENAI_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const OPENAI_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/claude.ts
		/**
		* claude runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/claude.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const CLAUDE_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const CLAUDE_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/gemini.ts
		/**
		* gemini runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/gemini.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const GEMINI_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const GEMINI_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/grok.ts
		/**
		* grok runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/grok.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const GROK_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const GROK_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/kimi.ts
		/**
		* kimi runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/kimi.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const KIMI_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const KIMI_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/glm.ts
		/**
		* glm runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/glm.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const GLM_RUNNER_SRC = "data:image/png;base64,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maQ/O3XX51+darmWBwTwSLK/PoGR4XyGXTzb8NCeN84NSmHirRyelbi9roOcjlr8UfueTX82c+65r+7ast01D7AE21XPEmMugYLXPnHXc299fvyroPE2vDIedey2uszGXNCKqoquq20v/2rq3lfPZR7CQ25WSJ0Fu+tSZ3twmwqdo0369LXS4LknxaPuxBp68PBrUl2uFc6h6GX52+4SXE7w6k6pjgqFnEZiS12azvgLvgROstit2VCdUbGHqEniF4T0eOj+QCAUsj72l+f6FL5CHW/aIO16PB7XiDbx/yxlezxG0U48eNc1siyW2LM2k6TpIFGN9oHPMjyegGFYp479SBbb2FmH8XonqNPdCOStTWuEit/7wusfpH0wLTi39jYa+DaCTOG0RNvweltt63yMqJORzLm1PiNFo3NgiWwIu7CN82eGfoRdYIn++jJ8EFvcZlO6jt7/UsD7ywf/r2O5PV18US04VZfQ2eVYFhd9cufnH7zfeP9Vn391l7S/g9ZgwcN1seqe8jbkvpTt9XhTgVD/3K4unW4nCOMzvLYlvxn3yUlDPpy3A57QS5859saeZ/k/0DWzriRcR4Kukx61Lxvyegw7cGpo6jqZH6SH5eqTOXENko9oPEEvEgp87wt/iQchgVGX/A2XD0ISIou7MELG985u9imcLobrsvm+ySzLEXr1Y/enDE/g1FvP5e7rpHPgKuqjziA2Iesk+d549dhbv7zqrk98YpeUo02pZj3yFzwSJGtL15XOPe3Xnhh/9dU3nvwslCopZkUDeUprCQzBIcSW+LWaYYTskDdgQB6ruNCgdrhOlZrQyBcgQrAM2yap4XXofvEieNPb6hIYcc3k8kGVtZCd52toFNegNfbUp85oDU5cqiz24fUEglyEaHjW5NoEnjFpCS64ZB+zQ3YqFfAENEaEEcRJGupy27GEuFDsAkeB8AqYgjwP16URdzmQnpzPVJYwPK2FkJG3LWhURVbroi2h2125pWi4ykAgYFtvTfvohlldur1BLMFpA8/qDdghwzYKDklP6ERtdG02CUtDCZe88AS2t2iHQoZhc1YFo5lT9QSzQV1aUOebUFKBgl0MhQJFhbQAlgjm1k5zhMkliQoygCrJgyzwqJ6QozAlqME9q4e2hqLxqOnySTxAfGJ4DROqRTaD+p76IvL0IJxLdC1E2gwUais+EmTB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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const GLM_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/qwen.ts
		/**
		* qwen runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/qwen.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const QWEN_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const QWEN_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/minimax.ts
		/**
		* minimax runner strip (16 frames, 67x92 px per frame) for the effort
		* slider's family thumb, inlined as a palette PNG data URL — the
		* client bundle purity gate forbids non-inline assets. Source:
		* HanaAyane/dsh-reasoning-effort assets/runners/minimax.png (MIT);
		* regenerate via `python tools/effort-runners.py`.
		*/
		const MINIMAX_RUNNER_SRC = "data:image/png;base64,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";
		/** Frame geometry of the strip, in asset pixels (2x the CSS display size). */
		const MINIMAX_RUNNER = {
			frames: 16,
			frameW: 67,
			frameH: 92
		};
		//#endregion
		//#region src/client/effort-slider/runners/index.ts
		const RUNNERS = {
			deepseek: {
				src: WHALE_RUN_STRIP_SRC,
				frames: WHALE_RUN_STRIP.frames,
				frameW: WHALE_RUN_STRIP.frameW,
				frameH: WHALE_RUN_STRIP.frameH
			},
			"deepseek-winter": {
				src: DEEPSEEK_WINTER_RUNNER_SRC,
				...DEEPSEEK_WINTER_RUNNER
			},
			openai: {
				src: OPENAI_RUNNER_SRC,
				...OPENAI_RUNNER
			},
			claude: {
				src: CLAUDE_RUNNER_SRC,
				...CLAUDE_RUNNER
			},
			gemini: {
				src: GEMINI_RUNNER_SRC,
				...GEMINI_RUNNER
			},
			grok: {
				src: GROK_RUNNER_SRC,
				...GROK_RUNNER
			},
			kimi: {
				src: KIMI_RUNNER_SRC,
				...KIMI_RUNNER
			},
			glm: {
				src: GLM_RUNNER_SRC,
				...GLM_RUNNER
			},
			qwen: {
				src: QWEN_RUNNER_SRC,
				...QWEN_RUNNER
			},
			minimax: {
				src: MINIMAX_RUNNER_SRC,
				...MINIMAX_RUNNER
			}
		};
		const STYLE_PREFIX$1 = "dsh-thinking-levels-effort-runner";
		const injected$1 = /* @__PURE__ */ new Set();
		/** The `<style>` element id used for one runner id. */
		function runnerStyleId(id) {
			return `${STYLE_PREFIX$1}-${id}`;
		}
		/** Keyframes name stepping one runner strip through all of its frames. */
		function runnerKeyframes(id) {
			return `dsh-tl-runner-${id}-cycle`;
		}
		/** Stylesheet for one runner id: the stepped animation + drag speed-up + reduced motion. */
		function runnerCss(id) {
			const runner = RUNNERS[id];
			const stripCssW = runner.frameW * runner.frames / 2;
			const keyframes = runnerKeyframes(id);
			const seconds = (ms) => `${ms / 1e3}s`;
			return [
				`.dsh-tl-runner-${id} { animation: ${keyframes} ${seconds(720)} steps(${runner.frames}, end) infinite alternate; }`,
				`@keyframes ${keyframes} { from { background-position-x: 0; } to { background-position-x: -${stripCssW}px; } }`,
				`.${ZONE_CLASS}[data-drag="1"] .dsh-tl-runner-${id} { animation-duration: ${seconds(420)}; transition: none; }`,
				`@media (prefers-reduced-motion: reduce) { .dsh-tl-runner-${id} { animation: none; } }`
			].join("\n");
		}
		/** Inject one runner's stylesheet once per document. */
		function ensureRunnerStyle(id) {
			const styleId = runnerStyleId(id);
			if (injected$1.has(id) || document.getElementById(styleId) !== null) {
				injected$1.add(id);
				return;
			}
			const style = document.createElement("style");
			style.id = styleId;
			style.textContent = runnerCss(id);
			document.head.appendChild(style);
			injected$1.add(id);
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
		//#region src/client/effort-slider/themes/mosaic.tsx
		const MOSAIC_THEME_ID = "mosaic";
		const CANVAS$1 = "dsh-tl-mosaic-canvas";
		const GRID = "dsh-tl-mosaic-grid";
		const SCOPED$2 = `.${ZONE_CLASS}[data-theme="${MOSAIC_THEME_ID}"]`;
		const MOSAIC_CSS = `
${SCOPED$2} .${TRACK_CLASS} {
  border-radius: 8px;
  overflow: hidden;
  isolation: isolate;
  background: linear-gradient(90deg, #05070f 0%, #0a1026 46%, #101a44 100%);
  box-shadow:
    inset 0 1px 0 rgba(160, 196, 255, .16),
    inset 0 0 0 1px rgba(96, 130, 255, .24),
    0 3px 10px rgba(8, 12, 42, .42);
}
${SCOPED$2} .${TRACK_CLASS}::after { content: none; }
body:not([data-ds-dark-theme]) ${SCOPED$2} .${TRACK_CLASS} {
  background: linear-gradient(90deg, #0a1026 0%, #12204a 46%, #1b2d6b 100%);
  box-shadow:
    inset 0 1px 0 rgba(200, 222, 255, .22),
    inset 0 0 0 1px rgba(104, 140, 255, .3),
    0 3px 10px rgba(24, 44, 110, .26);
}
${SCOPED$2} .${CANVAS$1} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
}
${SCOPED$2} .${GRID} {
  position: absolute;
  inset: 0;
  pointer-events: none;
  opacity: .5;
  background-image:
    linear-gradient(rgba(118, 150, 255, .16) 1px, transparent 1px),
    linear-gradient(90deg, rgba(118, 150, 255, .16) 1px, transparent 1px);
  background-size: 8px 8px;
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .5) 34%, #000 100%);
  mask-image: linear-gradient(90deg, transparent 0%, rgba(0, 0, 0, .5) 34%, #000 100%);
}
${SCOPED$2} .${CANVAS$1} { image-rendering: pixelated; }
${SCOPED$2}[data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(196, 226, 255, .28),
    inset 0 0 0 1px rgba(126, 190, 255, .5),
    0 0 16px rgba(86, 150, 255, .5);
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPED$2} .${CANVAS$1} { image-rendering: auto; }
}
`;
		/** Deterministic per-cell hash in [0, 1) — no per-frame randomness. */
		function cellNoise(col, row) {
			const n = Math.sin(col * 127.1 + row * 311.7) * 43758.5453;
			return n - Math.floor(n);
		}
		function drawMosaic(context, width, height, time, state) {
			context.clearRect(0, 0, width, height);
			if (width <= 0 || height <= 0) return;
			const cell = 4;
			const cols = Math.ceil(width / cell);
			const rows = Math.ceil(height / cell);
			const level = state.count <= 1 ? 0 : Math.min(1, Math.max(0, state.index / (state.count - 1)));
			const progress = Math.min(1, Math.max(0, state.fraction));
			const speed = state.dragging ? 2.6 : 1;
			const pulse = state.reducedMotion ? .6 : .5 + .5 * Math.sin(time * .0042 * speed);
			for (let row = 0; row < rows; row += 1) {
				const ny = (row + .5) / rows;
				const rowWeight = .6 + .4 * Math.cos((ny - .5) * Math.PI);
				for (let col = 0; col < cols; col += 1) {
					const nx = (col + .5) / cols;
					const noise = cellNoise(col, row);
					if (noise > .1 + .44 * nx + .3 * level) continue;
					const passed = nx <= progress ? 1 : .34;
					const twinkle = state.reducedMotion ? .8 : .62 + .38 * Math.sin(time * .0028 * speed + noise * 40 + col * .45);
					const base = (.28 + .5 * level + .34 * nx) * rowWeight * passed * twinkle;
					const hot = state.top ? Math.min(1, base + .3 * pulse * (.4 + .6 * nx)) : Math.min(1, base);
					const red = Math.round(48 + 150 * hot + (state.top ? 52 * pulse : 0));
					const green = Math.round(96 + 134 * hot);
					const blue = Math.round(206 + 49 * hot);
					const alpha = Math.min(.96, .26 + .66 * hot);
					context.fillStyle = `rgba(${Math.min(255, red)}, ${Math.min(255, green)}, ${Math.min(255, blue)}, ${alpha})`;
					context.fillRect(col * cell, row * cell, 3, 3);
				}
			}
			if (!state.top) return;
			const sweep = ((state.reducedMotion ? .72 : time * 42e-5 * speed % 1) * 1.2 - .1) * width;
			const beam = context.createLinearGradient(sweep - 26, 0, sweep + 26, 0);
			beam.addColorStop(0, "rgba(120, 190, 255, 0)");
			beam.addColorStop(.5, `rgba(226, 244, 255, ${.42 + .24 * pulse})`);
			beam.addColorStop(1, "rgba(120, 190, 255, 0)");
			context.fillStyle = beam;
			context.fillRect(Math.max(0, sweep - 26), 0, 52, height);
		}
		function MosaicTrack({ stops, shownIndex, count, pad, canvasRef }) {
			const level = count <= 1 ? 0 : shownIndex / (count - 1);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TRACK_CLASS,
				style: {
					position: "absolute",
					left: `${pad}px`,
					right: `${pad}px`,
					bottom: `16px`,
					height: `24px`
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: GRID,
						style: { "--dsh-tl-mosaic-level": String(level) }
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: CANVAS$1
					}),
					stops.slice(1, -1).map((stop, offset) => {
						const index = offset + 1;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
							position: "absolute",
							bottom: `9px`,
							left: `${index / Math.max(1, count - 1) * 100}%`,
							width: "6px",
							height: "6px",
							borderRadius: "50%",
							background: index <= shownIndex ? "#eaf4ff" : "rgba(234, 244, 255, .36)",
							boxShadow: index <= shownIndex ? "0 0 6px rgba(130, 200, 255, .9)" : "none",
							transform: "translateX(-50%)",
							pointerEvents: "none",
							zIndex: 2
						} }, stop.id);
					})
				]
			});
		}
		/** The mosaic theme: canvas particle wall + pixel grid. */
		const MOSAIC_THEME = {
			id: MOSAIC_THEME_ID,
			css: MOSAIC_CSS,
			Track: MosaicTrack,
			draw: drawMosaic,
			animate: true
		};
		//#endregion
		//#region src/client/effort-slider/themes/neon.tsx
		const NEON_THEME_ID = "neon";
		const DUST = "dsh-tl-neon-dust";
		const WIPE = "dsh-tl-neon-wipe";
		const SCOPED$1 = `.${ZONE_CLASS}[data-theme="${NEON_THEME_ID}"]`;
		const NEON_CSS = `
${SCOPED$1} .${TRACK_CLASS} {
  border-radius: 999px;
  overflow: hidden;
  isolation: isolate;
  background: #3567ff;
  box-shadow:
    inset 0 1px 0 rgba(235, 244, 255, .42),
    inset 0 0 0 1px rgba(154, 190, 255, .5),
    0 3px 12px rgba(46, 88, 255, .42);
}
${SCOPED$1} .${TRACK_CLASS}::after { content: none; }
body:not([data-ds-dark-theme]) ${SCOPED$1} .${TRACK_CLASS} {
  background: #4b82ff;
  box-shadow:
    inset 0 1px 0 rgba(255, 255, 255, .58),
    inset 0 0 0 1px rgba(86, 128, 255, .36),
    0 3px 12px rgba(64, 107, 255, .28);
}
${SCOPED$1} .${DUST} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  mix-blend-mode: screen;
}
${SCOPED$1} .${WIPE} {
  position: absolute;
  inset: 0;
  border-radius: inherit;
  pointer-events: none;
  opacity: 0;
  background: linear-gradient(90deg, transparent 0%, rgba(236, 246, 255, .92) 30%, rgba(176, 208, 255, .86) 52%, rgba(208, 178, 255, .5) 76%, transparent 100%);
  -webkit-mask-image: linear-gradient(90deg, transparent 0%, #000 16%, #000 78%, transparent 100%);
  mask-image: linear-gradient(90deg, transparent 0%, #000 16%, #000 78%, transparent 100%);
  transition: opacity 180ms ease;
}
${SCOPED$1}[data-top="1"] .${WIPE} { opacity: .96; }
${SCOPED$1}[data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(240, 248, 255, .6),
    inset 0 0 0 1px rgba(170, 204, 255, .9),
    0 0 16px rgba(96, 146, 255, .66);
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPED$1} .${WIPE} { transition: none; }
}
`;
		/** Deterministic per-particle hash in [0, 1) — no per-frame randomness. */
		function dustNoise(index, salt) {
			const n = Math.sin(index * 91.7 + salt * 237.3) * 43758.5453;
			return n - Math.floor(n);
		}
		function drawNeon(context, width, height, time, state) {
			context.clearRect(0, 0, width, height);
			if (width <= 0 || height <= 0) return;
			const level = state.count <= 1 ? 0 : Math.min(1, Math.max(0, state.index / (state.count - 1)));
			const speed = state.dragging ? 2.4 : 1;
			const count = Math.round(16 + 26 * level + (state.top ? 8 : 0));
			for (let i = 0; i < count; i += 1) {
				const x = Math.floor(dustNoise(i, 1) * width);
				const y = Math.floor(dustNoise(i, 2) * height);
				const twinkle = state.reducedMotion ? .82 : .56 + .44 * Math.sin(time * .0036 * speed + i * 1.73);
				const alpha = Math.min(.96, (.24 + .58 * level + (state.top ? .12 : 0)) * twinkle);
				const size = i % 4 === 0 ? 2 : 1;
				context.fillStyle = state.top ? `rgba(240, 248, 255, ${alpha})` : `rgba(196, 224, 255, ${alpha})`;
				context.fillRect(Math.min(width - size, x), Math.min(height - size, y), size, size);
			}
		}
		function NeonTrack({ stops, shownIndex, count, pad, canvasRef }) {
			const level = count <= 1 ? 0 : shownIndex / (count - 1);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TRACK_CLASS,
				style: {
					position: "absolute",
					left: `${pad}px`,
					right: `${pad}px`,
					bottom: `16px`,
					height: `24px`
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: WIPE,
						style: { "--dsh-tl-neon-level": String(level) }
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
						ref: canvasRef,
						className: DUST
					}),
					stops.slice(1, -1).map((stop, offset) => {
						const index = offset + 1;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { style: {
							position: "absolute",
							bottom: `10px`,
							left: `${index / Math.max(1, count - 1) * 100}%`,
							width: "4px",
							height: "4px",
							borderRadius: "50%",
							background: index <= shownIndex ? "#ffffff" : "rgba(255, 255, 255, .5)",
							boxShadow: index <= shownIndex ? "0 0 6px rgba(206, 230, 255, .95)" : "none",
							transform: "translateX(-50%)",
							pointerEvents: "none",
							zIndex: 2
						} }, stop.id);
					})
				]
			});
		}
		/** The neon theme: flat accent capsule + masked top-stop wipe + stardust. */
		const NEON_THEME = {
			id: NEON_THEME_ID,
			css: NEON_CSS,
			Track: NeonTrack,
			draw: drawNeon,
			animate: true
		};
		//#endregion
		//#region src/client/effort-slider/themes/harness.tsx
		const HARNESS_THEME_ID = "harness";
		const CANVAS = "dsh-tl-harness-canvas";
		const NODE = "dsh-tl-harness-node";
		const SCOPED = `.${ZONE_CLASS}[data-theme="${HARNESS_THEME_ID}"]`;
		const HARNESS_CSS = `
${SCOPED} .${TRACK_CLASS} {
  border-radius: 8px;
  overflow: hidden;
  isolation: isolate;
  background: #061a33;
  box-shadow:
    inset 0 1px 0 rgba(150, 210, 255, .2),
    inset 0 0 0 1px rgba(64, 140, 230, .38),
    0 3px 12px rgba(4, 20, 48, .5);
}
${SCOPED} .${TRACK_CLASS}::after { content: none; }
body:not([data-ds-dark-theme]) ${SCOPED} .${TRACK_CLASS} {
  background: #0b2548;
  box-shadow:
    inset 0 1px 0 rgba(210, 236, 255, .3),
    inset 0 0 0 1px rgba(80, 150, 235, .34),
    0 3px 12px rgba(16, 44, 92, .28);
}
${SCOPED} .${CANVAS} {
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  pointer-events: none;
  z-index: 1;
}
${SCOPED} .${NODE} {
  position: absolute;
  top: 50%;
  width: 7px;
  height: 7px;
  border-radius: 2px;
  pointer-events: none;
  z-index: 2;
  background: rgba(110, 164, 220, .5);
  box-shadow: inset 0 0 0 1px rgba(140, 190, 240, .45);
  transform: translate(-50%, -50%);
  transition: background 140ms ease, box-shadow 140ms ease;
}
${SCOPED} .${NODE}[data-lit="1"] {
  background: #dff4ff;
  box-shadow:
    0 0 6px rgba(128, 212, 255, .95),
    0 0 14px rgba(64, 150, 255, .6);
}
${SCOPED}[data-top="1"] .${TRACK_CLASS} {
  box-shadow:
    inset 0 1px 0 rgba(196, 228, 255, .34),
    inset 0 0 0 1px rgba(112, 186, 255, .62),
    0 0 18px rgba(70, 160, 255, .55);
}
@media (prefers-reduced-motion: reduce) {
  ${SCOPED} .${NODE} { transition: none; }
}
`;
		/** Deterministic per-particle hash in [0, 1) — no per-frame randomness. */
		function sprayNoise(index, salt) {
			const n = Math.sin(index * 78.233 + salt * 12.9898) * 43758.5453;
			return n - Math.floor(n);
		}
		/** Crest height profile (0..1) at normalized x, for the top-stop wave. */
		function crestProfile(nx, t) {
			const swell = Math.sin(nx * Math.PI * 2.2 - t * 4.4);
			const ripple = Math.sin(nx * Math.PI * 5.3 - t * 6.9) * .35;
			return .62 + .3 * swell + .12 * ripple;
		}
		function drawHarness(context, width, height, time, state) {
			context.clearRect(0, 0, width, height);
			if (width <= 0 || height <= 0) return;
			const count = Math.max(1, state.count);
			const index = Math.min(count - 1, Math.max(0, state.index));
			const speed = state.dragging ? 2.2 : 1;
			const t = state.reducedMotion ? 0 : time * .001 * speed;
			const span = Math.max(1, width - 20);
			const cy = height / 2;
			const nodeX = (i) => count <= 1 ? width / 2 : 10 + i / (count - 1) * span;
			context.lineCap = "round";
			for (let i = 0; i < count - 1; i += 1) {
				const x0 = nodeX(i);
				const x1 = nodeX(i + 1);
				const lit = i < index;
				context.beginPath();
				context.moveTo(x0, cy);
				context.lineTo(x1, cy);
				context.strokeStyle = lit ? "rgba(90, 190, 255, 0.34)" : "rgba(70, 120, 180, 0.18)";
				context.lineWidth = lit ? 6 : 3;
				context.stroke();
				context.beginPath();
				context.moveTo(x0, cy);
				context.lineTo(x1, cy);
				context.strokeStyle = lit ? "rgba(186, 236, 255, 0.92)" : "rgba(110, 160, 210, 0.4)";
				context.lineWidth = lit ? 1.6 : 1;
				context.stroke();
				if (lit) {
					const phase = ((t * .55 + i * .37) % 1 + 1) % 1;
					const px = x0 + (x1 - x0) * phase;
					context.fillStyle = "rgba(220, 246, 255, 0.92)";
					context.beginPath();
					context.arc(px, cy, 2.2, 0, Math.PI * 2);
					context.fill();
				}
			}
			if (state.top) {
				const amp = height * (.38 + .05 * Math.sin(t * 3.1));
				const base = height * .72;
				const gradient = context.createLinearGradient(0, 0, 0, height);
				gradient.addColorStop(0, "rgba(200, 244, 255, 0.78)");
				gradient.addColorStop(.5, "rgba(74, 170, 255, 0.42)");
				gradient.addColorStop(1, "rgba(20, 80, 160, 0.05)");
				const steps = 40;
				context.beginPath();
				context.moveTo(0, height);
				for (let s = 0; s <= steps; s += 1) {
					const nx = s / steps;
					context.lineTo(nx * width, base - amp * crestProfile(nx, t));
				}
				context.lineTo(width, height);
				context.closePath();
				context.fillStyle = gradient;
				context.fill();
				context.beginPath();
				for (let s = 0; s <= steps; s += 1) {
					const nx = s / steps;
					const y = base - amp * crestProfile(nx, t);
					if (s === 0) context.moveTo(nx * width, y);
					else context.lineTo(nx * width, y);
				}
				context.strokeStyle = "rgba(214, 244, 255, 0.92)";
				context.lineWidth = 1.4;
				context.stroke();
				for (let d = 0; d < 12; d += 1) {
					const nx = sprayNoise(d, 3);
					const rise = ((t * .6 + sprayNoise(d, 7)) % 1 + 1) % 1;
					const dx = nx * width;
					const dy = base - amp * .9 - rise * height * .55;
					context.fillStyle = `rgba(196, 236, 255, ${((1 - rise) * .8).toFixed(3)})`;
					context.fillRect(dx, Math.max(0, dy), 2, 2);
				}
			}
			for (let i = 0; i < count; i += 1) {
				if (i > index) continue;
				const glow = context.createRadialGradient(nodeX(i), cy, 0, nodeX(i), cy, 10);
				glow.addColorStop(0, "rgba(190, 238, 255, 0.55)");
				glow.addColorStop(1, "rgba(60, 150, 255, 0)");
				context.fillStyle = glow;
				context.beginPath();
				context.arc(nodeX(i), cy, 10, 0, Math.PI * 2);
				context.fill();
			}
		}
		function HarnessTrack({ stops, shownIndex, count, pad, canvasRef }) {
			const denominator = Math.max(1, count - 1);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: TRACK_CLASS,
				style: {
					position: "absolute",
					left: `${pad}px`,
					right: `${pad}px`,
					bottom: `16px`,
					height: `24px`
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
					ref: canvasRef,
					className: CANVAS
				}), stops.map((stop, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: NODE,
					"data-harness-node": index,
					"data-node-index": index,
					"data-lit": index <= shownIndex ? "1" : "0",
					style: { left: at(index / denominator, 10) }
				}, stop.id))]
			});
		}
		/** The harness theme: deep-sea slab + node chain + top-stop breaking wave. */
		const HARNESS_THEME = {
			id: HARNESS_THEME_ID,
			css: HARNESS_CSS,
			Track: HarnessTrack,
			draw: drawHarness,
			animate: true
		};
		//#endregion
		//#region src/client/effort-slider/themes/index.ts
		/** Registered track themes keyed by id. */
		const THEMES = {
			[RADIATION_THEME_ID]: RADIATION_THEME,
			[MOSAIC_THEME_ID]: MOSAIC_THEME,
			[NEON_THEME_ID]: NEON_THEME,
			[HARNESS_THEME_ID]: HARNESS_THEME
		};
		/**
		* Resolve a requested theme id to a registered theme. Unknown or not-yet-
		* shipped ids fall back to the default radiation theme so a config value can
		* never crash the slider.
		*/
		function resolveTheme(id) {
			return THEMES[id] ?? RADIATION_THEME;
		}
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
		/** Stop tint anchors: level 0 cool blue, 0.5 violet, 1 warm gold. */
		const TINT_LOW = [
			118,
			186,
			255
		];
		const TINT_MID = [
			186,
			148,
			255
		];
		const TINT_TOP = [
			255,
			208,
			132
		];
		const clamp01$1 = (value) => Math.min(1, Math.max(0, value));
		/** Interpolated RGB tint for a 0..1 stop level. */
		function stardustTint(level) {
			const l = clamp01$1(level);
			const [from, to, t] = l <= .5 ? [
				TINT_LOW,
				TINT_MID,
				l / .5
			] : [
				TINT_MID,
				TINT_TOP,
				(l - .5) / .5
			];
			return [
				Math.round(from[0] + (to[0] - from[0]) * t),
				Math.round(from[1] + (to[1] - from[1]) * t),
				Math.round(from[2] + (to[2] - from[2]) * t)
			];
		}
		const rgba = (tint, alpha) => `rgba(${tint[0]}, ${tint[1]}, ${tint[2]}, ${Math.round(clamp01$1(alpha) * 1e3) / 1e3})`;
		/** Deterministic per-particle hash in [0, 1) — no per-frame randomness. */
		function noise(index, salt) {
			const n = Math.sin(index * 127.1 + salt * 311.7) * 43758.5453;
			return n - Math.floor(n);
		}
		function fourPointStar(context, x, y, outer) {
			const inner = outer * .24;
			context.beginPath();
			context.moveTo(x, y - outer);
			context.lineTo(x + inner, y - inner);
			context.lineTo(x + outer, y);
			context.lineTo(x + inner, y + inner);
			context.lineTo(x, y + outer);
			context.lineTo(x - inner, y + inner);
			context.lineTo(x - outer, y);
			context.lineTo(x - inner, y - inner);
			context.closePath();
		}
		/** Ambient stardust pixels; the caller owns clearing the canvas. */
		function paintStardust(context, width, height, time, state) {
			if (!(width > 0) || !(height > 0)) return;
			const level = state.count <= 1 ? 0 : clamp01$1(state.index / (state.count - 1));
			const tint = stardustTint(level);
			const t = state.reducedMotion ? 0 : time;
			const pace = state.dragging ? 2 : 1;
			const tick = t * .001 * pace;
			const ribbonAlpha = .16 + .2 * level + (state.top ? .08 : 0);
			const ribbon = context.createLinearGradient(0, 0, width, 0);
			ribbon.addColorStop(0, rgba(tint, 0));
			ribbon.addColorStop(.28, rgba(tint, ribbonAlpha * .65));
			ribbon.addColorStop(.5, rgba(tint, ribbonAlpha));
			ribbon.addColorStop(.74, rgba(tint, ribbonAlpha * .6));
			ribbon.addColorStop(1, rgba(tint, 0));
			const centerY = height * .52;
			const amp = height * .12 + level * height * .05;
			context.save();
			context.fillStyle = ribbon;
			context.beginPath();
			context.moveTo(0, centerY + amp * Math.sin(tick * 2));
			for (let i = 1; i <= 8; i += 1) {
				const x = width * i / 8;
				context.lineTo(x, centerY + amp * Math.sin(tick * 2 + i * .9));
			}
			for (let i = 8; i >= 0; i -= 1) {
				const x = width * i / 8;
				context.lineTo(x, centerY + height * .2 + amp * Math.sin(tick * 2 + i * .9 + .7));
			}
			context.closePath();
			context.fill();
			context.restore();
			const drift = t * .012 * pace;
			const points = Math.round(10 + 26 * level + (state.top ? 10 : 0));
			for (let i = 0; i < points; i += 1) {
				const speed = 3 + 10 * noise(i, 1);
				const x = ((noise(i, 2) * width + drift * speed) % width + width) % width;
				const sway = state.reducedMotion ? 0 : Math.sin(t * .002 * pace + i * 1.9) * 1.4;
				const y = Math.min(height - 1, Math.max(1, noise(i, 3) * height + sway));
				const twinkle = state.reducedMotion ? .8 : .5 + .5 * Math.sin(t * .003 * pace + i * 1.7);
				const alpha = Math.min(.95, (.22 + .5 * level + (state.top ? .12 : 0)) * (.55 + .45 * twinkle));
				const radius = i % 5 === 0 ? 1.5 : .9;
				context.beginPath();
				context.arc(x, y, radius, 0, Math.PI * 2);
				context.fillStyle = rgba(tint, alpha);
				context.fill();
			}
			const sparkles = 2 + Math.round(3 * level) + (state.top ? 1 : 0);
			for (let i = 0; i < sparkles; i += 1) {
				const x = width * (.08 + .84 * noise(i, 11));
				const y = height * (.18 + .6 * noise(i, 12));
				const pulse = state.reducedMotion ? .75 : .55 + .45 * Math.sin(t * .004 * pace + i * 2.1);
				fourPointStar(context, x, y, (3 + 2.4 * noise(i, 13) + level * 1.2) * pulse);
				context.fillStyle = rgba([
					255,
					250,
					240
				], .42 + .46 * pulse);
				context.fill();
			}
			const coreX = Math.min(width - 10, 10 + state.fraction * Math.max(0, width - 20));
			const coreY = height * .62;
			const breath = state.reducedMotion ? 0 : Math.sin(t * .004 * pace);
			const glowRadius = Math.max(1, 5 + 3.6 * level + 1.6 * breath);
			const halo = context.createRadialGradient(coreX, coreY, 0, coreX, coreY, glowRadius);
			halo.addColorStop(0, "rgba(255, 255, 255, 0.95)");
			halo.addColorStop(.35, rgba(tint, .72));
			halo.addColorStop(1, rgba(tint, 0));
			context.beginPath();
			context.arc(coreX, coreY, glowRadius, 0, Math.PI * 2);
			context.fillStyle = halo;
			context.fill();
			context.beginPath();
			context.arc(coreX, coreY, Math.max(.8, glowRadius * .34), 0, Math.PI * 2);
			context.fillStyle = `rgba(255, 255, 255, ${.82 + .14 * Math.abs(breath)})`;
			context.fill();
		}
		/** Paint one ambient stardust frame into the overlay canvas. */
		function drawStardust(context, width, height, time, state) {
			context.clearRect(0, 0, width, height);
			paintStardust(context, width, height, time, state);
		}
		/**
		* One-shot `nova` burst painted at the strongest stop: expanding shockwave
		* rings, a bright core flash, stars migrating into the core and three light
		* blades fanning out. Nothing is drawn until the host arms a burst on a
		* non-top → top transition (`novaBurstAt`); reduced motion never plays it.
		*/
		function paintNova(context, width, height, time, state) {
			if (!(width > 0) || !(height > 0)) return;
			if (state.reducedMotion) return;
			const startedAt = state.novaBurstAt;
			if (startedAt === null || startedAt === void 0) return;
			const age = time - startedAt;
			if (age < 0 || age > 900) return;
			const p = clamp01$1(age / 900);
			const eased = 1 - (1 - p) * (1 - p);
			const fade = 1 - p;
			const gold = TINT_TOP;
			const warm = [
				255,
				244,
				214
			];
			const originX = Math.min(width - 10, 10 + state.fraction * Math.max(0, width - 20));
			const originY = height * .62;
			const flashRadius = 4 + 15 * eased;
			const flash = context.createRadialGradient(originX, originY, 0, originX, originY, flashRadius);
			flash.addColorStop(0, `rgba(255, 255, 255, ${.9 * fade})`);
			flash.addColorStop(.4, rgba(gold, .75 * fade));
			flash.addColorStop(1, rgba(gold, 0));
			context.beginPath();
			context.arc(originX, originY, flashRadius, 0, Math.PI * 2);
			context.fillStyle = flash;
			context.fill();
			const maxRing = Math.max(20, width * .34);
			const rings = [{
				r: 4 + (maxRing - 4) * eased,
				alpha: .85 * fade,
				width: Math.max(.5, 2.6 * fade)
			}, {
				r: 2 + (maxRing * .68 - 2) * clamp01$1((p - .1) / .9),
				alpha: .5 * fade,
				width: Math.max(.4, 1.4 * fade)
			}];
			for (const ring of rings) {
				context.beginPath();
				context.arc(originX, originY, ring.r, 0, Math.PI * 2);
				context.lineWidth = ring.width;
				context.strokeStyle = rgba(gold, ring.alpha);
				context.stroke();
			}
			const stars = 16;
			for (let i = 0; i < stars; i += 1) {
				const sx = width * noise(i, 21);
				const sy = height * (.12 + .78 * noise(i, 22));
				const swirl = (1 - p) * 4 * Math.sin(i * 1.7 + p * 6);
				const x = sx + (originX - sx) * eased + swirl;
				const y = sy + (originY - sy) * eased + Math.cos(i * 1.3 + p * 5) * (1 - p) * 2;
				const alpha = Math.min(.95, .25 + .7 * fade);
				context.beginPath();
				context.arc(x, y, i % 3 === 0 ? 1.6 : 1, 0, Math.PI * 2);
				context.fillStyle = rgba(warm, alpha);
				context.fill();
			}
			const blades = [
				Math.PI * .82,
				Math.PI * .95,
				Math.PI * 1.08
			];
			context.lineCap = "round";
			for (let i = 0; i < blades.length; i += 1) {
				const angle = blades[i] ?? Math.PI;
				const length = Math.max(8, width * .42) * (.35 + .65 * eased) * (1 - i * .14);
				const tipX = originX + Math.cos(angle) * length;
				const tipY = originY + Math.sin(angle) * length;
				context.beginPath();
				context.moveTo(originX, originY);
				context.lineTo(tipX, tipY);
				context.lineWidth = Math.max(.6, (2.4 - i * .45) * fade);
				context.strokeStyle = rgba(warm, .85 * fade);
				context.stroke();
			}
		}
		/**
		* Paint the one-shot nova burst into a cleared overlay canvas. Idle, reduced
		* motion and out-of-window frames stay blank.
		*/
		function drawNova(context, width, height, time, state) {
			context.clearRect(0, 0, width, height);
			paintNova(context, width, height, time, state);
		}
		/**
		* `aurora` — the composition of both layers on one canvas: ambient stardust
		* always paints (its static frame under reduced motion), then the one-shot
		* nova burst overlays while its trigger window is active. Because the two
		* painters share the buffer, stardust is never cleared away by nova.
		*/
		function drawAurora(context, width, height, time, state) {
			context.clearRect(0, 0, width, height);
			if (!(width > 0) || !(height > 0)) return;
			paintStardust(context, width, height, time, state);
			paintNova(context, width, height, time, state);
		}
		/** Registered FX layers (default first, all four effects present). */
		const EFFECTS = {
			none: {
				id: "none",
				animate: false
			},
			stardust: {
				id: "stardust",
				animate: true,
				draw: drawStardust
			},
			nova: {
				id: "nova",
				animate: true,
				draw: drawNova
			},
			aurora: {
				id: "aurora",
				animate: true,
				draw: drawAurora
			}
		};
		/** The inert default layer: no painter, no canvas, no rAF. */
		const NONE_EFFECT = EFFECTS.none;
		/** Resolve a configured effect id; unknown or not-yet-shipped ids are inert. */
		function resolveEffect(id) {
			return EFFECTS[id] ?? NONE_EFFECT;
		}
		/** Inline geometry of the overlay canvas (spanning the whole zone). */
		const EFFECT_CANVAS_STYLE = {
			position: "absolute",
			inset: 0,
			width: "100%",
			height: "100%",
			pointerEvents: "none",
			zIndex: 3,
			mixBlendMode: "screen"
		};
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
		* thumb is resolved by the appearance config: a family runner strip or the
		* pure-geometry block fallback (`data-thumb`).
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
		/** Inline geometry/background of one runner strip; its animation lives in the runner stylesheet. */
		const runnerStyle = (runner) => ({
			position: "absolute",
			width: `${runner.frameW / 2}px`,
			height: `${runner.frameH / 2}px`,
			backgroundImage: `url(${runner.src})`,
			backgroundSize: `${runner.frameW * runner.frames / 2}px ${runner.frameH / 2}px`,
			backgroundRepeat: "no-repeat",
			transform: "translateX(-50%)",
			pointerEvents: "none"
		});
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
		function EffortSlider({ stops, value, thumb, theme: themeId = "radiation", effect: effectId = "none", disabled, onCommit, t }) {
			const [dragPos, setDragPos] = (0, react.useState)(null);
			const dragRef = (0, react.useRef)(null);
			const [keyIndex, setKeyIndex] = (0, react.useState)(null);
			const canvasRef = (0, react.useRef)(null);
			const effectCanvasRef = (0, react.useRef)(null);
			const fxRef = (0, react.useRef)({
				fraction: 0,
				index: 0,
				count: 0,
				top: false,
				dragging: false,
				reducedMotion: false,
				novaBurstAt: null
			});
			const novaRef = (0, react.useRef)({
				armed: false,
				lastTop: null,
				burstAt: null
			});
			const redrawRef = (0, react.useRef)(null);
			const effectRedrawRef = (0, react.useRef)(null);
			const theme = resolveTheme(themeId);
			const effectSpec = resolveEffect(effectId);
			const Track = theme.Track;
			(0, react.useEffect)(() => {
				redrawRef.current?.();
				effectRedrawRef.current?.();
			});
			/**
			* The single shared animation loop: it drives the track canvas and, when
			* active, the overlay effect canvas with one rAF per tick (or static single
			* frames under reduced motion). dpr-aware sizes are recomputed on resize;
			* theme changes redraw. Everything dies with the effect (the editor row
			* unmount). Mounted before the empty-stops early return: hooks must run
			* unconditionally (with no stops the canvases never render).
			*/
			(0, react.useEffect)(() => {
				const layers = [];
				const themeCanvas = canvasRef.current;
				if (themeCanvas !== null && theme.draw !== void 0) {
					const context = themeCanvas.getContext("2d");
					if (context !== null) layers.push({
						canvas: themeCanvas,
						context,
						draw: theme.draw,
						width: 1,
						height: 1
					});
				}
				const effectCanvas = effectCanvasRef.current;
				if (effectCanvas !== null && effectSpec.draw !== void 0) {
					const context = effectCanvas.getContext("2d");
					if (context !== null) layers.push({
						canvas: effectCanvas,
						context,
						draw: effectSpec.draw,
						width: 1,
						height: 1
					});
				}
				if (layers.length === 0) return;
				const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
				let frame = 0;
				const resize = (layer) => {
					const bounds = layer.canvas.getBoundingClientRect();
					const ratio = Math.min(window.devicePixelRatio || 1, 2);
					layer.width = Math.max(1, bounds.width);
					layer.height = Math.max(1, bounds.height);
					layer.canvas.width = Math.max(1, Math.round(layer.width * ratio));
					layer.canvas.height = Math.max(1, Math.round(layer.height * ratio));
					layer.context.setTransform(ratio, 0, 0, ratio, 0, 0);
				};
				const drawLayer = (layer, time) => {
					layer.draw(layer.context, layer.width, layer.height, time, {
						...fxRef.current,
						reducedMotion: reducedMotion.matches
					});
				};
				const draw = (time = performance.now()) => {
					for (const layer of layers) drawLayer(layer, time);
				};
				const loop = (time) => {
					draw(time);
					frame = window.requestAnimationFrame(loop);
				};
				const redraw = () => {
					if (reducedMotion.matches) draw();
				};
				const resizeObserver = new ResizeObserver(() => {
					for (const layer of layers) resize(layer);
					draw();
				});
				const themeObserver = new MutationObserver(() => draw());
				for (const layer of layers) {
					resizeObserver.observe(layer.canvas);
					resize(layer);
				}
				themeObserver.observe(document.body, {
					attributes: true,
					attributeFilter: ["data-ds-dark-theme"]
				});
				redrawRef.current = redraw;
				effectRedrawRef.current = redraw;
				draw();
				const themeAnimates = theme.draw !== void 0 && theme.animate;
				const effectAnimates = effectSpec.draw !== void 0 && effectSpec.animate;
				if (!reducedMotion.matches && (themeAnimates || effectAnimates)) frame = window.requestAnimationFrame(loop);
				return () => {
					window.cancelAnimationFrame(frame);
					resizeObserver.disconnect();
					themeObserver.disconnect();
					redrawRef.current = null;
					effectRedrawRef.current = null;
				};
			}, [theme, effectSpec]);
			if (stops.length === 0) return null;
			ensureThemeStyle(theme);
			const runner = thumb.kind === "runner" ? RUNNERS[thumb.id] : void 0;
			if (thumb.kind === "runner") ensureRunnerStyle(thumb.id);
			const pad = runner !== void 0 ? 18 : 14;
			const count = stops.length;
			const indexOf = (fraction) => count <= 1 ? 0 : Math.min(count - 1, Math.max(0, Math.round(fraction * (count - 1))));
			const fractionOf = (index) => count <= 1 ? 0 : index / (count - 1);
			const committedIndex = nearestEffortStopIndex(stops, value);
			const shownFraction = dragPos ?? fractionOf(keyIndex ?? committedIndex);
			const shownIndex = indexOf(shownFraction);
			const dragging = dragPos !== null;
			const top = shownIndex === count - 1;
			const prefersReduced = typeof window !== "undefined" && typeof window.matchMedia === "function" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
			const nova = novaRef.current;
			if (top && nova.armed && nova.lastTop === false) {
				nova.armed = false;
				if (!prefersReduced) nova.burstAt = performance.now();
			}
			if (!top) {
				nova.armed = true;
				nova.burstAt = null;
			}
			nova.lastTop = top;
			const novaBurst = nova.burstAt !== null && !prefersReduced && performance.now() - nova.burstAt < 900;
			fxRef.current = {
				fraction: shownFraction,
				index: shownIndex,
				count,
				top,
				dragging,
				reducedMotion: fxRef.current.reducedMotion,
				novaBurstAt: nova.burstAt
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
				"data-effect": effectSpec.id,
				"data-nova-armed": nova.armed ? "1" : "0",
				"data-nova-burst": novaBurst ? "1" : "0",
				"data-thumb": thumb.kind === "runner" ? thumb.id : "block",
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
					effectSpec.draw !== void 0 && effectSpec.id !== "none" && /* @__PURE__ */ (0, react_jsx_runtime.jsx)("canvas", {
						ref: effectCanvasRef,
						"data-effect-layer": effectSpec.id,
						style: EFFECT_CANVAS_STYLE
					}),
					runner !== void 0 && thumb.kind === "runner" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: `${RUN_CLASS} ${GIRL_CLASS} dsh-tl-runner-${thumb.id}`,
						style: {
							...runnerStyle(runner),
							left: at(shownFraction, pad),
							bottom: `24px`
						}
					}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: KNOB_CLASS,
						style: {
							...knobStyle$1,
							borderRadius: "8px",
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
		//#endregion
		//#region src/slider-appearance.ts
		/**
		* Pure slider-appearance model shared by the host config and the client.
		*
		* Three orthogonal axes describe how the effort slider looks:
		*  - `sliderTheme`  : the track theme (`radiation` default, `mosaic`, `neon`, `harness`).
		*  - `sliderEffect` : the optional second-layer FX (`none` default, `stardust`, `nova`, `aurora`).
		*  - `sliderThumb`  : the thumb — `auto` matches the model family, `block` forces the
		*                     plain square fallback, the 10 runner ids pin a specific runner.
		*
		* A second, opt-in palette facet adds seven fields whose defaults leave the look
		* untouched: three level colors (`''` = follow the theme), the passed-tick style,
		* the model-button ring switch, the particle shape and its custom glyph.
		*
		* Any combination of the three axes is legal (4 × 4 × 12 = 192). The module has no
		* runtime dependencies so both the host (config schema) and the browser
		* bundle can import it.
		*/
		/** Track themes (default first). */
		const SLIDER_THEMES = [
			"radiation",
			"mosaic",
			"neon",
			"harness"
		];
		/** Optional FX layers (default first = no effect). */
		const SLIDER_EFFECTS = [
			"none",
			"stardust",
			"nova",
			"aurora"
		];
		/** Runner thumb ids (16-frame sprites; `deepseek` is the 8-frame whale strip). */
		const RUNNER_IDS = [
			"deepseek",
			"deepseek-winter",
			"openai",
			"claude",
			"gemini",
			"grok",
			"kimi",
			"glm",
			"qwen",
			"minimax"
		];
		/** Every accepted `sliderThumb` value: auto + block fallback + 10 runners. */
		const SLIDER_THUMBS = [
			"auto",
			"block",
			...RUNNER_IDS
		];
		/** Passed-tick styles: highlight white (default), same color as the rest, hidden. */
		const SLIDER_TICKS = [
			"lit",
			"same",
			"hidden"
		];
		/** Particle silhouettes for effects and theme particles. */
		const SLIDER_PARTICLE_SHAPES = [
			"circle",
			"diamond",
			"star4",
			"custom"
		];
		/** Defaults for the palette facet: follow theme, lit ticks, ring off, circle, ✦. */
		const DEFAULT_PALETTE = {
			sliderColorStart: "",
			sliderColorMid: "",
			sliderColorMax: "",
			sliderTicks: "lit",
			sliderModelRing: false,
			sliderParticleShape: "circle",
			sliderParticleSymbol: "✦"
		};
		/** Defaults: current DeepSeek look (radiation track, no extra FX, auto thumb). */
		const DEFAULT_APPEARANCE = {
			sliderTheme: "radiation",
			sliderEffect: "none",
			sliderThumb: "auto",
			...DEFAULT_PALETTE
		};
		const HEX_COLOR = /^#[0-9a-fA-F]{6}$/;
		const includes = (list, value) => typeof value === "string" && list.includes(value);
		function isSliderThemeId(value) {
			return includes(SLIDER_THEMES, value);
		}
		function isSliderEffectId(value) {
			return includes(SLIDER_EFFECTS, value);
		}
		function isSliderThumbId(value) {
			return includes(SLIDER_THUMBS, value);
		}
		function isSliderTicksId(value) {
			return includes(SLIDER_TICKS, value);
		}
		function isSliderParticleShapeId(value) {
			return includes(SLIDER_PARTICLE_SHAPES, value);
		}
		/** Normalize one color field: only `#rrggbb` is accepted, stored lowercase; else ''. */
		function normalizeSliderColor(value) {
			return typeof value === "string" && HEX_COLOR.test(value) ? value.toLowerCase() : "";
		}
		/** First non-whitespace code point of the symbol; empty/non-string → '✦'. */
		function normalizeParticleSymbol(value) {
			if (typeof value !== "string") return DEFAULT_PALETTE.sliderParticleSymbol;
			for (const glyph of Array.from(value)) if (glyph.trim() !== "") return glyph;
			return DEFAULT_PALETTE.sliderParticleSymbol;
		}
		/**
		* Coerce an arbitrary snapshot/config value into a complete appearance.
		* Each field is validated independently: an in-register value passes through
		* (colors lowercased, symbol reduced to its first glyph), anything else
		* (missing field, old snapshot, unknown string, invalid type) falls back to
		* that field's default.
		*/
		function normalizeAppearance(value) {
			const record = typeof value === "object" && value !== null ? value : {};
			return {
				sliderTheme: isSliderThemeId(record.sliderTheme) ? record.sliderTheme : DEFAULT_APPEARANCE.sliderTheme,
				sliderEffect: isSliderEffectId(record.sliderEffect) ? record.sliderEffect : DEFAULT_APPEARANCE.sliderEffect,
				sliderThumb: isSliderThumbId(record.sliderThumb) ? record.sliderThumb : DEFAULT_APPEARANCE.sliderThumb,
				sliderColorStart: normalizeSliderColor(record.sliderColorStart),
				sliderColorMid: normalizeSliderColor(record.sliderColorMid),
				sliderColorMax: normalizeSliderColor(record.sliderColorMax),
				sliderTicks: isSliderTicksId(record.sliderTicks) ? record.sliderTicks : DEFAULT_APPEARANCE.sliderTicks,
				sliderModelRing: typeof record.sliderModelRing === "boolean" ? record.sliderModelRing : DEFAULT_APPEARANCE.sliderModelRing,
				sliderParticleShape: isSliderParticleShapeId(record.sliderParticleShape) ? record.sliderParticleShape : DEFAULT_APPEARANCE.sliderParticleShape,
				sliderParticleSymbol: normalizeParticleSymbol(record.sliderParticleSymbol)
			};
		}
		//#endregion
		//#region src/client/effort-slider/appearance.ts
		/**
		* Read the three-axis slider appearance out of a `tlScope` config snapshot.
		* Thin client-side alias over the shared pure `normalizeAppearance`: every
		* axis validates independently, missing/unknown values fall back to defaults.
		*/
		function sliderAppearanceOf(snapshotValue) {
			return normalizeAppearance(snapshotValue);
		}
		//#endregion
		//#region src/client/effort-slider/runners/match.ts
		/**
		* Model-family matching for the effort slider's `auto` runner thumb.
		*
		* Ported from HanaAyane/dsh-reasoning-effort@1.0.1 `src/client/runners.ts`
		* (MIT): a model id / display name is tokenized and each token is tested
		* against the nine family token tables; the provider id is the last-resort
		* fallback. Pure data + pure functions — no React, no DOM, no imports.
		*/
		/** Token patterns per family, tested token-by-token on lowercased text. */
		const modelTokens = {
			deepseek: /^deepseek\d*$|^深度求索/u,
			openai: /^(?:openai|chatgpt|gpt\d*|codex|o[134])$/u,
			claude: /^(?:anthropic|claude\d*)$/u,
			gemini: /^(?:gemini\d*|gemma\d*)$/u,
			grok: /^(?:grok\d*|xai)$/u,
			kimi: /^(?:kimi\d*|moonshot(?:ai)?)$/u,
			glm: /^(?:glm\d*|chatglm\d*|zhipu(?:ai)?)$|^智谱/u,
			qwen: /^(?:qwen\d*|qwq|tongyi)$|^(?:通义千问|千问)/u,
			minimax: /^(?:minimax|hailuo|abab\d*)$|^海螺/u
		};
		const modelFamilies = Object.keys(modelTokens);
		/** Provider-id → family fallback (already lowercased keys). */
		const providerFamilies = /* @__PURE__ */ new Map([
			["deepseek", "deepseek"],
			["openai", "openai"],
			["openai-codex", "openai"],
			["anthropic", "claude"],
			["claude", "claude"],
			["gemini", "gemini"],
			["google-gemini", "gemini"],
			["grok", "grok"],
			["xai", "grok"],
			["x-ai", "grok"],
			["x.ai", "grok"],
			["kimi", "kimi"],
			["moonshot", "kimi"],
			["moonshotai", "kimi"],
			["glm", "glm"],
			["zhipu", "glm"],
			["zhipuai", "glm"],
			["zai", "glm"],
			["z.ai", "glm"],
			["qwen", "qwen"],
			["dashscope", "qwen"],
			["minimax", "minimax"],
			["minimax-cn", "minimax"]
		]);
		function modelFamily(value) {
			const tokens = value?.toLowerCase().match(/[a-z0-9]+|\p{Script=Han}+/gu) ?? [];
			for (const token of tokens) {
				const family = modelFamilies.find((id) => modelTokens[id].test(token));
				if (family !== void 0) return family;
			}
		}
		/**
		* Resolve a model family from the model id, its display name, then provider:
		* the id's final path segment first (gateway ids like `openai/gpt-5`), then
		* the whole id, then the display name, then the provider-id fallback map.
		*/
		function matchModelFamily(modelId, modelName, provider) {
			return modelFamily(modelId?.split("/").at(-1)) ?? modelFamily(modelId) ?? modelFamily(modelName) ?? providerFamilies.get(provider?.trim().toLowerCase() ?? "");
		}
		//#endregion
		//#region src/client/effort-slider/thumbs.ts
		/**
		* Thumb resolution for the effort slider's third appearance axis.
		*
		* `auto` matches the model family (deepseek/openai/claude/gemini/grok/kimi/glm/
		* qwen/minimax) and falls back to the plain block thumb when nothing matches;
		* `block` forces that block thumb for every line; any of the ten runner ids
		* pins that runner explicitly (`deepseek-winter` is reachable this way only).
		*/
		const isRunnerId = (value) => RUNNER_IDS.includes(value);
		/** Resolve the configured `sliderThumb` value for one model line. */
		function resolveThumb(mode, model) {
			if (mode === "block") return { kind: "block" };
			if (isRunnerId(mode)) return {
				kind: "runner",
				id: mode
			};
			const family = matchModelFamily(model.modelId, model.modelName, model.provider);
			return family === void 0 ? { kind: "block" } : {
				kind: "runner",
				id: family
			};
		}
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
		* snaps on release. The thumb comes from the slider appearance config
		* (`sliderThumb`): `auto` matches the model family's runner, `block` forces
		* the block fallback, runner ids pin one strip (`resolveThumb`). The select's
		* "provider default" reset survives as the ↺ button of the slider row
		* (submits the declared `defaultEffort`).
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
			/** The configured slider appearance; each axis independently falls back to its default. */
			const sliderAppearance = sliderAppearanceOf(tlSnapshot.status === "ready" ? tlSnapshot.value : void 0);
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
																theme: sliderAppearance.sliderTheme,
																effect: sliderAppearance.sliderEffect,
																thumb: resolveThumb(sliderAppearance.sliderThumb, {
																	provider: group.id,
																	modelId: model.id,
																	modelName: model.name
																}),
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
		const titleStyle$3 = {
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
					style: titleStyle$3,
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
						style: titleStyle$3,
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
			ver.textContent = "v4.17.14-rc.0";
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
		const sectionStyle$3 = {
			marginTop: "14px",
			display: "flex",
			flexDirection: "column",
			gap: "6px"
		};
		const titleStyle$2 = {
			fontSize: "13px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)"
		};
		const hintStyle$4 = {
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
				style: sectionStyle$3,
				"aria-label": t("sync.title"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						style: titleStyle$2,
						children: t("sync.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$4,
						children: t("sync.note").replace("%d", CATALOG_DATE)
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: {
							...hintStyle$4,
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
						style: hintStyle$4,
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
		const hintStyle$3 = {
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
						style: hintStyle$3,
						children: active ? t("card.sampling.hint") : t("card.sampling.inactive")
					}),
					active && inherited !== void 0 && entry === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$3,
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
		const hintStyle$2 = {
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
				style: sectionStyle$2,
				"aria-label": t("comp.title"),
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h4", {
						style: titleStyle$1,
						children: t("comp.title")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$2,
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
		//#region src/client/preview.tsx
		/**
		* Live preview stage for the slider appearance controls: a sample effort
		* slider driven only by local state. Dragging it never calls the host write
		* path — `onCommit` is just React `setState` here — so the settings card can
		* explore themes / effects / thumbs without persisting anything.
		*/
		/** Sample stops shown on the preview stage (fixed, never host values). */
		const PREVIEW_STOPS = [
			{
				id: "off",
				name: "Off"
			},
			{
				id: "low",
				name: "Low"
			},
			{
				id: "high",
				name: "High"
			},
			{
				id: "max",
				name: "Max"
			}
		];
		/** Initial local selection of the preview slider. */
		const PREVIEW_INITIAL_VALUE = "high";
		const stageStyle = {
			position: "relative",
			display: "flex",
			alignItems: "center",
			minHeight: "74px",
			padding: "8px 14px",
			borderRadius: "10px",
			border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.28))",
			background: "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.06))"
		};
		/**
		* Preview stage for the slider appearance group. `data-preview` marks the
		* stage; `data-preview-replay` exposes the current replay generation.
		*/
		function SliderPreview({ theme = "radiation", effect = "none", thumb = { kind: "block" }, replayKey = 0, t }) {
			const [value, setValue] = (0, react.useState)(PREVIEW_INITIAL_VALUE);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				"data-preview": "slider",
				"data-preview-replay": replayKey,
				"data-preview-value": value,
				style: stageStyle,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EffortSlider, {
					stops: PREVIEW_STOPS,
					value,
					theme,
					effect,
					thumb,
					disabled: false,
					onCommit: setValue,
					t
				}, replayKey)
			});
		}
		//#endregion
		//#region src/client/appearance-card.tsx
		/**
		* 「滑条外观」 settings group: a live preview stage plus the appearance
		* pickers: the four track-theme cards, the four effect chips and the thumb
		* rail (auto / block / ten explicit runners) plus reset.
		*
		* Every control writes through the card's `writeTl` path (optimistic overlay
		* + host persistence). The preview itself is local-only: dragging it only
		* moves the stage's own value.
		*/
		const sectionStyle$1 = {
			marginTop: "14px",
			paddingTop: "12px",
			borderTop: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.22))",
			display: "flex",
			flexDirection: "column",
			gap: "8px"
		};
		const titleStyle = {
			margin: 0,
			fontSize: "13px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-primary)"
		};
		const hintStyle$1 = {
			margin: 0,
			fontSize: "12px",
			lineHeight: "18px",
			color: "var(--dsw-alias-label-tertiary)"
		};
		const groupLabelStyle = {
			margin: "2px 0 0",
			fontSize: "12px",
			fontWeight: 600,
			color: "var(--dsw-alias-label-secondary, var(--dsw-alias-label-primary))"
		};
		const previewRowStyle = {
			display: "flex",
			alignItems: "center",
			gap: "8px"
		};
		const cardsStyle = {
			display: "flex",
			flexWrap: "wrap",
			gap: "8px"
		};
		const smallButtonStyle = {
			font: "inherit",
			fontSize: "12px",
			padding: "4px 10px",
			borderRadius: "8px",
			cursor: "pointer",
			color: "var(--dsw-alias-label-primary)",
			background: "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))",
			border: "1px solid var(--dsw-alias-border-l2, rgba(127,127,127,0.3))"
		};
		const optionStyle = (selected) => ({
			...smallButtonStyle,
			borderColor: selected ? "var(--dsw-alias-state-business-primary, #4a84ff)" : "var(--dsw-alias-border-l2, rgba(127,127,127,0.3))",
			background: selected ? "color-mix(in srgb, var(--dsw-alias-state-business-primary, #4a84ff) 14%, transparent)" : "var(--dsw-alias-bg-layer-2, rgba(127,127,127,0.08))",
			fontWeight: selected ? 600 : 400
		});
		/**
		* The slider appearance group (preview + theme cards + reset).
		*/
		function SliderAppearanceCard({ value, write, readonly, t }) {
			const appearance = sliderAppearanceOf(value);
			const [replayKey, setReplayKey] = (0, react.useState)(0);
			const thumb = resolveThumb(appearance.sliderThumb, {
				provider: "",
				modelId: "preview",
				modelName: ""
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				"data-appearance-card": "slider",
				"aria-label": t("appearance.title"),
				style: sectionStyle$1,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: titleStyle,
						children: t("appearance.title")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: hintStyle$1,
						children: t("appearance.hint")
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						style: previewRowStyle,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							style: {
								flex: "1 1 auto",
								minWidth: 0
							},
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(SliderPreview, {
								theme: appearance.sliderTheme,
								effect: appearance.sliderEffect,
								thumb,
								replayKey,
								t
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							"data-appearance-replay": "",
							disabled: readonly,
							style: {
								...smallButtonStyle,
								opacity: readonly ? .55 : 1,
								cursor: readonly ? "default" : "pointer"
							},
							onClick: () => {
								if (!readonly) setReplayKey((key) => key + 1);
							},
							children: t("appearance.replay")
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: groupLabelStyle,
						children: t("appearance.themes")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						role: "radiogroup",
						"aria-label": t("appearance.themes"),
						style: cardsStyle,
						children: SLIDER_THEMES.map((theme) => {
							const selected = appearance.sliderTheme === theme;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": selected,
								"data-theme-card": theme,
								disabled: readonly,
								onClick: () => {
									if (!readonly) write("sliderTheme", theme);
								},
								style: {
									...optionStyle(selected),
									cursor: readonly ? "default" : "pointer",
									opacity: readonly ? .55 : 1
								},
								children: t(`appearance.theme.${theme}`)
							}, theme);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: groupLabelStyle,
						children: t("appearance.effects")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						role: "radiogroup",
						"aria-label": t("appearance.effects"),
						"data-appearance-effects": "",
						style: cardsStyle,
						children: SLIDER_EFFECTS.map((effect) => {
							const selected = appearance.sliderEffect === effect;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": selected,
								"data-effect": effect,
								disabled: readonly,
								onClick: () => {
									if (!readonly) write("sliderEffect", effect);
								},
								style: {
									...optionStyle(selected),
									cursor: readonly ? "default" : "pointer",
									opacity: readonly ? .55 : 1
								},
								children: t(`appearance.effect.${effect}`)
							}, effect);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						style: groupLabelStyle,
						children: t("appearance.thumbs")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						role: "radiogroup",
						"aria-label": t("appearance.thumbs"),
						"data-appearance-thumbs": "",
						style: cardsStyle,
						children: SLIDER_THUMBS.map((thumbId) => {
							const selected = appearance.sliderThumb === thumbId;
							return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								role: "radio",
								"aria-checked": selected,
								"data-thumb": thumbId,
								disabled: readonly,
								onClick: () => {
									if (!readonly) write("sliderThumb", thumbId);
								},
								style: {
									...optionStyle(selected),
									cursor: readonly ? "default" : "pointer",
									opacity: readonly ? .55 : 1
								},
								children: t(`appearance.thumb.${thumbId}`)
							}, thumbId);
						})
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						"data-appearance-reset": "",
						disabled: readonly,
						style: {
							...smallButtonStyle,
							opacity: readonly ? .55 : 1,
							cursor: readonly ? "default" : "pointer"
						},
						onClick: () => {
							if (readonly) return;
							write("sliderTheme", DEFAULT_APPEARANCE.sliderTheme);
							write("sliderEffect", DEFAULT_APPEARANCE.sliderEffect);
							write("sliderThumb", DEFAULT_APPEARANCE.sliderThumb);
						},
						children: t("appearance.reset")
					}) })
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
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(SliderAppearanceCard, {
									value: viewValue,
									write: writeTl,
									readonly,
									t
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