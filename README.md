# dsh-thinking-levels

<p align="center" dir="auto">
  <a href="https://dshfind.com/zh/plugins/drscrewdriver/dsh-thinking-levels?ref=badge" rel="nofollow"><img src="https://raw.githubusercontent.com/drscrewdriver/dsh-thinking-levels/HEAD/assets/dshfind-card.svg" alt="dshfind - dsh-thinking-levels" data-canonical-src="https://dshfind.com/api/badge/drscrewdriver/dsh-thinking-levels" style="max-width: 100%;"></a>
</p>

**Per-round thinking-level (`reasoning_effort`) control for [DeepSeek Harness (dsh)](https://github.com/deepseek-ai/deepseek-harness): pick `Auto` (a mask) in the session model selector and the plugin schedules `low` / `high` / `max` from the recent tool-call history before submitting the API effort — or fix a wire level (`off` / `on` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max`) manually. Cheap tool rounds stay cheap; heavy work never starves.**

- [English README](./README.md)
> **Optional transport dependency.** The opt-in *Third-party takeover* (since 4.4.x) drives the `dsh-llm-openai-completions` transport across three wire protocols (openai-completions / openai-responses / anthropic) and is declared as an **optional peer** — the same LLM-transport tier other plugins depend on. Without it installed, custom-gateway compat fixes still ride the official `llm-pi-ai` compat surface. See the [CHANGELOG](./CHANGELOG.md).

- [中文 README](./README.zh.md)
- [日本語 README](./README.ja.md)
- [한국어 README](./README.ko.md)
- [README en français](./README.fr.md)
- [Deutsche README](./README.de.md)
- [README in italiano](./README.it.md)
- [README на русском](./README.ru.md)
- [README en español](./README.es.md)
- [README em português](./README.pt.md)
- [Installation guide](./INSTALL.md)
- [中文安装指南](./INSTALL.zh.md)
- [日本語インストールガイド](./INSTALL.ja.md)
- [한국어 설치 안내](./INSTALL.ko.md)
- [Guide d'installation en français](./INSTALL.fr.md)
- [Installationsanleitung auf Deutsch](./INSTALL.de.md)
- [Guida all'installazione in italiano](./INSTALL.it.md)
- [Руководство по установке на русском](./INSTALL.ru.md)
- [Guía de instalación en español](./INSTALL.es.md)
- [Guia de instalação em português](./INSTALL.pt.md)
- [Changelog](./CHANGELOG.md)
- [日本語 changelog](./CHANGELOG.ja.md)
- [한국어 changelog](./CHANGELOG.ko.md)
- [Changelog en français](./CHANGELOG.fr.md)
- [Changelog auf Deutsch](./CHANGELOG.de.md)
- [Changelog in italiano](./CHANGELOG.it.md)
- [Список изменений на русском](./CHANGELOG.ru.md)
- [Changelog en español](./CHANGELOG.es.md)
- [Changelog em português](./CHANGELOG.pt.md)

> **▼ DSH version support**
>
> This release declares its DSH hosts as **one bounded range** — `>=0.1.0-rc.8 <0.5.0-0` — written identically at every write point (`engines.dsh` in `package.json`, `dsh.plugin.json`, and every `@deepseek-ai/dsh-*` peer). The upper bound carries the `-0` suffix on purpose: under `includePrerelease` a bare `<0.5.0` would still admit `0.5.0-rc.*`, i.e. silently claim the next, unverified host line. This release targets the 0.3.0-rc.4 to 0.4.1-alpha.1 range; since 4.17.28 the associated service keys use dotted spelling (Cordis normalizes dots to colons on 0.4.x), so one build covers both the 0.3.x and 0.4.x prerelease hosts.
>
> | DSH version | Status | Notes |
> | --- | --- | --- |
> | ≥ 0.2.0-rc.1 to < 0.5.0-0 | ✅ Supported | This release (4.17.28): declarative settings surface (`.volatile()` schema fields rendered by the host; cross-plugin reads/writes through the `configForms` service), with dotted associate-service keys covering DSH 0.3.x and 0.4.x |
> | ≥ 0.1.7-rc.1 to < 0.2.0 | ✅ Supported | Use the 3.x line (3.4.3, npm dist-tag `dsh-0.1.7`): declarative settings — the host renders the Plugins form from the plugin's `.volatile()` schema fields; cross-plugin reads/writes go through the `configForms` service |
> | < 0.1.7-rc.1 | ⚠️ Not supported | DSH 0.1.7 removed the imperative settings registration and the per-plugin card seat the earlier lines (3.0.x and below) relied on — stay on plugin 3.0.2 for 0.1.2–0.1.6 hosts. |
>
> The boundary is `0.1.7-rc.1`, where DSH removed the imperative settings registration (`settings.register` / `installSettingsSection`) and the client `settingsScope` service. Since that boundary the runtime-adjustable config fields are marked `.volatile()` in the schemastery schema, the host generates the settings form from that schema alone (no registration call, no client settings card), and the plugin reads the live values per request, driven by `loader/volatile-update`. The 3.1.x–3.4.x lines target the 0.1.7 declarative surface; the 4.0.x line is the same surface retargeted to the 0.2.0-rc segment.

> **Version-range policy:** every compatibility line pins its host segment tightly. Lines targeting 0.1.x hosts follow `>=0.1.x-rc.1 <0.1.(x+1)-0` (3.1.x: `>=0.1.7-rc.1 <0.1.8-0`; 3.0.x: `>=0.1.5-alpha.1 <0.1.6-0`; 2.0.x: `>=0.1.2-alpha.1 <0.1.3-0`; 1.0.0-beta: `>=0.1.0-rc.8 <0.1.2-alpha.1`); lines targeting the 0.2.x segment follow `>=0.2.0-rc.1 <0.2.1-0` (4.0.x: `>=0.2.0-rc.1 <0.2.1-0`). No line ever declares an open upper bound, so a compatibility resolver can never match a plugin line against a newer host segment it was not built for. 0.4.0–0.6.0 carried no dsh peer declarations at all and are effectively compatibility-untyped — do not install them. **Since 4.4.x the 4.x line declares a single bounded range `>=0.1.0-rc.8 <0.3.0-0`** (engines and every dsh peer identical) instead of naming rcs one by one — the range formulas above describe the historical per-segment lines.

> **Language support:** this plugin registers `ja` / `ko` / `fr` / `de` / `it` / `ru` / `es` / `pt` as selectable at runtime through `LocaleRuntime.addLanguage` (probing the API; on a host without it the plugin falls back to `zh` / `en` and installs every dictionary regardless). No DSH fork is required.

In a multi-step tool chain, the model re-thinks before **every** tool call — and that thinking dominates the wall-clock time (a 50-step agent task can spend minutes reasoning between tools). `dsh-thinking-levels` plugs into the `agent/request` waterfall that dsh re-resolves for every step (registered with `prepend` so the session model-selection assembly cannot overwrite its decision) and injects a thinking level into the next model request.

## Preview

Screenshots of the live UI (dsh web):

<figure>
  <img width="460" alt="Model selector Auto dropdown injected by the plugin: levels Off / Low / High / Max / Auto, High currently selected, Auto highlighted — Auto is a mask, the plugin schedules low/high/max per step from the tool history." src="assets/官方模型的自动级别调整.png" />
  <figcaption>Native model selector gains <strong>Auto</strong> — pick it and the plugin schedules low/high/max per step instead of a fixed wire level.</figcaption>
</figure>

<figure>
  <img style="max-width:100%" alt="Thinking-level settings (3.0.x card shown): default level (auto scheduling), enable / allow-downgrade / allow-upgrade toggles, llm-pi-ai custom-provider model-capability table with the progressive per-model editor, and apply-to-all presets (Off/High/Max official DeepSeek style, Off/Low/Medium/High generic)." src="assets/自动思考级别配置.png" />
  <figcaption>Thinking-level settings, 3.0.x card (screenshot kept for reference). Since 3.1.0 / DSH 0.1.7 the level, enable and scheduler toggles render as a host-generated declarative form; the custom card and its llm-pi-ai capability editor were removed with the retired seat.</figcaption>
</figure>

<figure>
  <img style="max-width:100%" alt="Per-model capability editor for a custom openai-completions model (local-35b / Qwen3.6-35B-A3B), as shipped in the 3.0.x settings card: thinking model and vision enabled, support think effort off, thinking format qwen-chat-template (auto-filled); no takeover switch — the official compat flag lives on the provider row; context-window limit presets 64K/128K/256K/400K/512K/1M with a custom input." src="assets/自定义模型的思考接管-短路-上下文窗口限制.png" />
  <figcaption>Per-model capability card, 3.0.x (screenshot kept for reference). Since 3.1.0 / DSH 0.1.7 the capability editor ships no more; edit `llm-pi-ai` model capabilities through the official Models settings instead.</figcaption>
</figure>

## Levels

| Level | Meaning | Where |
|---|---|---|
| `off` | thinking disabled (manual only — never auto-picked) | model selector / default level |
| `on` | thinking enabled (toggle-only models only): sends `enable_thinking`, never a think effort | model selector / default level |
| `minimal` | least effort (very light tasks) | model selector / default level |
| `low` | manual pick for simple chat tasks (cheap rounds stay cheap) | model selector / default level |
| `medium` | medium effort | model selector / default level |
| `high` | the official default effort | model selector / default level |
| `xhigh` | extra high effort | model selector / default level |
| `max` | heavy work | model selector / default level |
| `auto` | **mask**: schedule per step from the recent tool-call history, resolved to a wire level before submission | model selector (injected by the plugin) / default level |

Wire-level facts (verified against the official DeepSeek docs and dsh's `llm-deepseek` adapter): `low` maps 1:1 on deepseek-v4-flash / v4-pro, while `medium` / `xhigh` collapse onto `high`. The adapter accepts `off | low | high | max` and rejects anything else with `UNSUPPORTED_REASONING_EFFORT` — `auto` is the plugin's mask layer, never sent to the API, always resolved to a concrete wire level before injection. `on` is **not** an effort level: it is advertised only by toggle-only models (Qwen3.6-style), and it only flips `enable_thinking` true — no `reasoning_effort` is sent; an effort-capable model never advertises `on`, so a manual `on` pick on one is stripped.

## Custom wire mapping

For hand-declared `llm-pi-ai` models, map each level to the exact value your gateway expects (borrowed from dsh-thinking-effort): tick a level and enter its wire value, e.g. `high` → `ultra`. The mapping is stored as the model's `reasoningEfforts` table in the `llm-pi-ai` config, so the Composer selection `High` sends `ultra` to the gateway. Leaving `off` empty means "do not send".

- Official preset: `Off / High / Max` (official DeepSeek style)
- Generic preset: `Off / Low / Medium / High`

> The visual editor for this mapping rode the plugin's settings card, which the DSH 0.1.7 migration removed (the seat no longer exists). Edit the `reasoningEfforts` table through the official Models settings surface instead — the host-side detection and injection read it live either way.

## Effort slider (per model line)

The model panel's per-line effort `<select>` became a **segment slider**: click a line's effort chip (it shows the effective level, or *Provider default*) and a full-width slider expands under that line. The stop count adapts to what the model advertises — two-stop toggle-only models, the official `off/low/high/max` set, custom gateway wire values; `auto` (when the directory carries the mask) is pinned **leftmost**, then `off`/`on`, then the strength gradient, unknown wire values last.

Since 4.4.0 the selector's own effort chip shows the **user intent**, not the scheduler's resolved level: with the intent `auto` the main label stays **Auto** and the level actually sent in the last step is demoted to a secondary hint (`→ low`). Note: while the model-UI takeover below is off, the *official* selector's chip keeps showing the last resolved level — that is host projection semantics the plugin cannot restyle.

Interaction follows the approved dsh-reasoning-effort visual baseline: the thumb follows the pointer continuously and **snaps on release** (one route write per gesture), the plain thumb is pure white in every theme, the thumb stays fully visible at both endpoints, and ←/→/Home/End step stop-by-stop. The select's *Provider default* reset survives as the ↺ button of the slider row.

With the default `sliderThumb: auto` the thumb is matched per model family: DeepSeek lines (the official route, or any gateway model whose id/name says deepseek) run the **whale-girl runner** (an 8-frame side-run strip, ping-pong looped: 720 ms per direction at rest, 420 ms while dragging, frozen under `prefers-reduced-motion`), GLM lines show the GLM 16-frame strip, Kimi lines show Kimi's strip, and likewise for OpenAI / Claude / Gemini / Grok / Qwen / MiniMax; unrecognised models fall back to the block thumb.

**Each model's thumb type is independent (4.17.26)**: expand a model line's effort editor in the model panel and a 「滑块」 picker appears below the slider. It sets that `provider/model` to `auto` (default, automatic matching), `block`, or one of the ten runners, stored in a dedicated `sliderThumbByModel` map; changing one model never affects the others, and models without their own entry keep following `sliderThumb` (default `auto`). DeepSeek-family lines additionally get an **original ⇄ winter** two-state switch (`deepseek` ⇄ `deepseek-winter`: the 8-frame whale-girl and the 16-frame winter whale-girl); GLM / Kimi and other families do not. Picking 「默认（自动匹配）」 removes that line's override.

## Slider appearance (4.17.2–4.17.18)

Three orthogonal appearance axes — any combination is legal (4 themes × 4 effects × 12 thumbs = 192) — plus an optional recolouring layer added in 4.17.14–4.17.18: a three-stop level palette, tick-state styling, a model-button colour ring, particle silhouettes and a one-click palette reset. The default combination keeps the DeepSeek look of 4.17.1: `radiation` + `none` + `auto` with every palette field empty and the neutral tick/ring/shape defaults. All fields live in config (volatile — hot-applied) and are edited in the standalone 「滑条外观」 drawer on the plugin detail page, whose live preview applies a pick immediately with no page refresh.

```yaml
config:
  sliderTheme: radiation   # radiation | mosaic | neon | harness
  sliderEffect: none       # none | stardust | nova | aurora
  sliderNeonContent: bubbles  # single-choice inner neon capsule content: bubbles | stars | dots | none (default bubbles)
  sliderThumb: auto        # global default thumb: auto | block | deepseek | deepseek-winter | openai | claude | gemini | grok | kimi | glm | qwen | minimax
  sliderThumbByModel: {}   # per-model overrides: { "provider/model": <thumb id> }; absent/auto = match the family
  sliderColorStart: ''     # '' = follow the theme, or #rrggbb
  sliderColorMid: ''       # '' = follow the theme, or #rrggbb
  sliderColorMax: ''       # '' = follow the theme, or #rrggbb
  sliderTicks: lit         # lit | same | hidden
  sliderModelRing: false   # true paints a palette-coloured ring on the model trigger
  sliderParticleShape: circle  # circle | diamond | star4 | custom
  sliderParticleSymbol: '✦'    # single non-blank glyph used when shape = custom
```

Defaults are `radiation` + `none` + `auto`, empty palette fields (`''`), `lit`, `false`, `circle`, `'✦'`, neon content `bubbles` and an empty `sliderThumbByModel` map; the schema rejects an unknown enum value, a malformed hex colour or a non-boolean ring flag, and a missing or unknown value in an old snapshot falls back to that field's default.

- **Track theme** (`sliderTheme`): `radiation` (the original, pixel-identical), `mosaic` (particle wall, lit cells + laser dots), `neon` (flat capsule with a full-stop soft erase and exactly one dynamic inner content at a time: rising gloss bubbles, drifting four-point stars, or flowing white dots), `harness` (node light chain with a full-stop wave). A theme only swaps the track drawing; stop count/order and commit semantics never change.
- **Ambient motion**: the default `radiation` + `none` composer slider stays on one still frame, and any slider animates while dragged. A theme can opt into its own ambient motion once explicitly picked — `neon` keeps its one selected inner content alive inside the capsule (bubbles, stars, or the flowing white dots), and falls back to one still frame when `none` is selected — while the settings preview stage always animates for demonstration.
- **Neon content** (`sliderNeonContent`, single choice): pick exactly one of four — `bubbles` (default; rising translucent gloss spheres with a rim and highlight), `stars` (drifting, twinkling four-point sparkles; the shape can still be swapped by `sliderParticleShape` to a diamond, four-point star or custom glyph), `dots` (the flowing white-dot star sweep modelled on `dsh-codex-effort-slider`: up to 22 white 3px dots with a soft halo cross the filled part of the capsule right-to-left; the field only appears in the upper range — nothing at or below one third, a sparse few at Low, about half at High and all 22 at Max — growing brighter/larger with the stop and accelerating from ~0.55× to 1× at High and 2× at Max; reduced motion freezes them at t=0), or `none` (a clean capsule with no ambient inner canvas loop). Layers are never stacked any more. The field applies only when `sliderTheme` is `neon`; the appearance drawer shows four radios only for that theme. `data-content-fx` on the slider root is a single value (`bubbles`, `stars`, `dots`, or `none`). Legacy `sliderContentFx: [...]` is still read for migration: when the new field is absent the first recognised id by priority `bubbles > stars > dots` wins (old default `['bubbles','stars']` → `bubbles`), an empty list or one with no recognised id → `none`, and both absent → `bubbles`; the new field wins when present. The separate `sliderEffect` axis still overlays on top.
- **Effect** (`sliderEffect`): `none` (no effect layer, no extra rAF), `stardust` (ambient stardust), `nova` (one burst on a non-top → top transition only; opening at the top stays inert), `aurora` (ambient stardust plus the one-shot top burst). Theme and effect share one rAF loop; `prefers-reduced-motion: reduce` draws a single static frame.
- **Thumb** (global default `sliderThumb` + per-model `sliderThumbByModel`): `sliderThumb: auto` matches the model family (nine family runners — deepseek / openai / claude / gemini / grok / kimi / glm / qwen / minimax — with provider aliases honoured, e.g. `anthropic`→claude, `z.ai`→glm, `dashscope`→qwen, `minimax-cn`→minimax; unknown models fall back to the block thumb), `block` forces the plain geometric block, or pin one of the ten runners explicitly. `sliderThumbByModel` maps a `provider/model` key (the same convention as the capability overrides) to `auto`, `block` or any runner for that one line; the effective thumb resolves `line override → global sliderThumb → family match`, so a line explicitly set to `auto` still matches its family even when the global default is pinned. Per-model picks live in the model panel's effort editor as a 「Thumb」 select (`auto` removes that line's override), and DeepSeek-family lines also get the original `deepseek` (8-frame whale-girl) ⇄ winter `deepseek-winter` (16-frame winter whale-girl) two-state buttons. The other runners are 16-frame strips, each inlined data URL ≤ 45 KB. The twelve thumb options in the appearance drawer (Auto match / Block / ten runners) are the **default thumb** for lines without an override or with `auto`.
- **Level palette** (`sliderColorStart` / `sliderColorMid` / `sliderColorMax`): each is either empty (= follow the current theme's own colour, the default) or a lowercase `#rrggbb` hex. When any stop is set, the unset stops borrow the active theme's representative colours and the slider resolves a continuous three-stop gradient — start → mid → max, interpolated linearly in RGB. The resolved current colour follows the thumb's stop (`paletteColorAt(palette, fraction)`), so dragging from low to top re-tints the four track themes (radiation fill/highlight/particles, mosaic lit cells, neon capsule/bubbles/stars, harness node chain/wave) and the stardust/nova/aurora effect layers, while the default empty palette keeps the original per-theme hard-coded pixels unchanged.
- **Off keeps its host colour**: when the selected stop is `Off`, its label keeps the host's original label colour (`--dsw-alias-label-tertiary` / `--dsw-alias-label-primary`) instead of taking the palette colour; other stop labels, the track, thumb and particles use the resolved palette colour (`--dsh-tl-color-current`).
- **Tick styles** (`sliderTicks`): `lit` (default) highlights passed ticks white with a soft glow, `same` paints passed ticks in the same colour as the remaining ticks, and `hidden` renders no tick nodes at all.
- **Model-button colour ring** (`sliderModelRing`, default `false`): when `true` the model trigger button carries a palette-coloured ring (the ring colour is the current interpolated palette colour, or the theme representative colour when no custom hex is set) and `data-model-ring="on"`; `false` leaves the button untouched.
- **Particle shape** (`sliderParticleShape`): `circle` (default), `diamond`, `star4`, or `custom` which draws the first glyph of `sliderParticleSymbol` (default `✦`). The shape applies to both the effect layers (stardust/nova/aurora) and theme particles (mosaic lit cells, neon star layer (bubbles and flowing white dots stay circular), radiation and harness sparks).
- **Palette reset**: *Reset palette to defaults* writes only the seven palette-facet fields back to their defaults (empty colours, `lit`, `false`, `circle`, `'✦'`); *Reset to defaults* writes the whole eleven-field appearance (including `sliderNeonContent: 'bubbles'`) back to defaults without touching the per-model overrides. Both resets are serialized across the settings scope so no field is dropped.
- **Preview stage**: the group's live stage uses fixed sample stops `Off / Low / High / Max` (initial `High`); dragging only moves the local preview value and **never** writes host config; *Replay* remounts the slider to replay entrance effects; *Reset to defaults* writes the eleven appearance fields back to their defaults.
- **Settings card**: four theme cards, four effect chips (None / Stardust / Nova burst / Aurora), four neon-only content radios (Bubbles / Stars / Flowing dots / None) and the default-thumb group (titled 「默认滑块」 with a hint that per-model picks live in the model panel's effort editor; twelve options: Auto match / Block / ten explicit runners), followed by the *Colour & ticks* group: three colour rows with a picker, a `#rrggbb` text box and *Follow theme* clear button each, a three-state tick selector, the model-ring switch, four particle-shape options plus a single-glyph input, and the palette reset; everything is disabled under a read-only scope. `src/client/appearance-card.tsx` writes through `writeTl` / serialized `writeTlMany` (optimistic overlay + host persistence), and the slider and preview reflect the updated snapshot immediately. New locale keys ship in all ten languages.
- **Development assets**: `python tools/effort-runners.py` regenerates `src/client/effort-slider/runners/*.ts` (PNG frames → inlined data URLs).

![Slider appearance settings card: live preview stage with theme, effect and thumb pickers](assets/slider-appearance.png)

![Default slider appearance](assets/slider-appearance-default.png)

![Palette and ticks group: custom three-stop colours recolour the live preview](assets/slider-appearance-palette.png)

![Palette reset restores the seven colour, tick, ring and particle fields to their defaults](assets/slider-appearance-palette-reset.png)

The runner artwork is community fan art sourced from [HanaAyane/dsh-reasoning-effort](https://github.com/HanaAyane/dsh-reasoning-effort) (MIT). `tools/effort-runners.py` repalettes the nine family strips into inline 16-frame PNG modules (each ≤ 45 KB); the DeepSeek strip reuses the 8-frame whale-girl asset.

The three-stop palette, the Off-label host colour rule, the three tick states, the model-button colour ring and the particle-shape/symbol options follow the feature ideas of [Microqian2th/dsh-codex-effort-slider](https://github.com/Microqian2th/dsh-codex-effort-slider) (MIT); the implementation here is independent and only touches this plugin's own render layer.

## Model UI takeover (since 4.4.0)

New setting `takeoverUi` (default **off**): the plugin no longer replaces the composer's model popup — search, grouping and loading stay with the shipped selector, and the `auto` mask still arrives through the server-side advertisement; official-model context editing lives on the settings card. Turning it on restores the ModelPanel takeover (per-line editors + popup search). Changes apply immediately — no reload needed.

`contextRing` (default **on**) controls the plugin's own context-capacity ring beside the model trigger. Turning it off stops rendering that ring and leaves the host's built-in context indicator as the only readout; it only applies while `takeoverUi` seats the plugin's ModelPanel. Narrow composers now wrap the row and let the trigger shrink, so the ring no longer covers the Send button (issue #16).

With the takeover on, an **agent-team collaboration switch** sits in a fixed footer row at the bottom of the model popup (outside the scrolling model list). It is the same control the official `agent-team` row offers: the state comes from the session's `agentTeam` projection, switching calls the host's `agentTeams.setEnabled`, turning it off asks for confirmation once a model has actually been used by the team, and a failed call shows the host's message inline instead of flipping the switch. Only root sessions get the row — an addressed sub-session renders nothing — and on hosts without the `agent-team` row (no `agentTeam` projection) the row stays hidden, so the popup is unchanged.

Below the agent-team row, the same fixed footer carries the **subagent limits row**: two equal cells, left **Maximum recursion depth** and right **Subagent parallelism limit**, each showing the effective value. Clicking a cell expands a slider underneath it (only one cell is open at a time; clicking it again collapses it): depth 0–5 and parallelism 1–16, while the settings page still accepts larger values. Dragging only moves a local draft; pointer release (or releasing a range key) commits one write through the host's revision-fenced `ConfigForm.set`, failures surface through a panel toast and the display returns to the authoritative snapshot, and a stored value outside the slider band displays as-is and is never clamped on open. The row hides entirely when the host serves no `subagent` settings namespace.

The strip is community whale-girl artwork sourced from [HanaAyane/dsh-reasoning-effort](https://github.com/HanaAyane/dsh-reasoning-effort) (`assets/chibi-runner-strip.png`); regenerate the inlined asset with `python tools/whale-mascot.py`.

## Context-window presets

The composer tool-row quick control (next to the model/effort select) edits a **context window limit**: preset stops `64K / 128K / 256K / 400K / 512K / 1M`, a custom integer input, and a clear button. The value is written to the `llm-pi-ai` model entry `contextWindow` (integer `2000`–`1000000`) — or to the `llm-deepseek` entry for official DeepSeek models.

Upstream, the harness consumes it through `resolveModelInfo(...).context.contextWindow` for compaction thresholds, context-overflow detection and context-pressure projections. Because `llm-pi-ai` re-reads the live config on every resolve and the compat sync does not block model discovery, a settings edit takes effect on the next request without a restart.

The plugin config also accepts `models['provider/model'].contextWindow` as a validated (integer `2000`–`1000000`) declaration at the composition/config surface.

## Model-aware guard (v0.5.0)

The plugin never sends a `reasoning_effort` to a model that does not advertise one. Custom
openai-completions routes (e.g. a local Qwen3.6 without `reasoningEfforts`) are classified
non-reasoning via `ctx.llm.resolveModelInfo`, and any effort — inherited or scheduled — is
**stripped** instead of sent, so dsh's per-request `UNSUPPORTED_REASONING_EFFORT` rejection
cannot fire. Unsupported fields are never passed to an API that cannot take them.

Version behavior:

| dsh version | `low` handling |
|---|---|
| rc.6 (old) | not native: the selector only shows it when a configurer-confirmed `models` override names it; the level is then advertised (selector + request validation) and passed through verbatim |
| rc.7+ (new) | native: the plugin neither rewrites nor re-injects it; a manual `low` pick passes through unchanged |

The auto scheduler may still pick `low` for supporting models — the capability guard above is
what keeps it away from models that cannot take it.

## Model-selector Auto

The session model selector (next to the model) now offers **Auto** after the wire levels (injected into the model-directory metadata by the plugin):

| Model-selector pick | Behavior |
|---|---|
| **Auto** | plugin schedules via tool history + the upgrade/downgrade toggles, resolves to `low` / `high` / `max` before submission |
| `off` / `on` / `minimal` / `low` / `medium` / `high` / `xhigh` / `max` | **manual choice wins** — plugin does not intervene (`on` stays `on` on toggle-only models, never lifted to an effort; effort-capable models strip it) |
| unset | the plugin's default level applies (below) |

## Auto scheduler

The hub is `high` (the official default). `auto` schedules between `low` / `high` / `max`; it never picks `off`.

| Recent tool calls | Level |
|---|---|
| none (fresh prompt — the first step decides the plan, no downgrade without evidence) | `high` |
| ≥75% simple tools, small args, downgrades allowed | `low` |
| mixed / heavy tools | `high` |
| very heavy payloads, upgrades allowed | `max` |

The scheduling policy is the same source as [dsh-tool-turbo](https://github.com/drscrewdriver/dsh-tool-turbo) (same simple-tool whitelist / payload thresholds / 75% ratio rule).

**Whitelisting third-party tool families (4.6.0).** `Config.simpleTools` (literal names) and `Config.simpleToolsRegex` (one JavaScript regex per entry, case-insensitive, no auto-anchoring — write your own `^`) both feed the same simple-ratio. The extra lists match BOTH the full tool name and the namespace-stripped bare name, so one pattern covers a whole family: `^ops_.*` whitelists every `ops_` tool at once, while `grep` keeps matching through the strip. Invalid patterns are skipped with a one-time warning; the built-in table and both scheduler gates (args threshold, args-driven upgrade) are untouched — a family whitelist only biases the downgrade ratio, never lifts a heavy call to `low` or a light session to `max`.

**Where the samples come from (4.4.7+).** The scheduler folds `tool/call` events into a Session projection (`tlAutoSchedule`), so it sees real tool history on every host from 0.1.2-rc.1 on; the pre-4.4.7 `session.events` read only ever produced samples on 0.1.0-rc.8. The session's explicit pick is folded from `model/selection` events, so a level the host echoes back can never be mistaken for a manual choice. Known limitation: host `0.1.0-rc.8` exposes no `stateOf` on its projection registry (legacy plane contract), so that one line keeps the old array read — scheduling works there, the echo correction does not.

## Effort trace tab

The conversation view gains an **Effort 轨迹 / Effort trace** tab (next to the timeline): a run-length timeline of the levels this session's requests actually went out with —

```
↑ auto max    ×1
= auto high   ×12
↓ auto low    ×3
```

`↑` / `↓` / `=` is the transition against the previous (older) run by escalation rank; the tag shows the intent (`auto` — the scheduler resolved it, `manual` — an explicit pick, neutral — the configured default) and how many consecutive requests the run covers. Newest first.

Data comes from the plugin's `tlAutoSchedule` session projection (stateVersion 3), folded from the same committed `request/header` events the selector chip's `Auto → level` hint reads — no HTTP feed, and a cold read rebuilds the trace of resumed/historical sessions from the log. The tab degrades silently on hosts without the conversation-view slot or the projection face (empty state, never an error).

## Third-party adapter compatibility (contract for connect-plugin authors)

TL reads the `llm.adapters` registry to advertise `auto` in the model directory, and makes three promises to every plugin that registers adapters there (providers-hub, the connect-* family, our-free-model, vision-router, …):

1. **TL never writes to your adapter object.** Since 4.4.18 the advertisement replaces the *registry entry* with a plain-object forwarding facade instead of assigning `adapter.resolveModel` (the old in-place write recursed against providers-hub's write-through Proxy — issue #10 — and threw against vision-router's read-only Proxy — issue #9).
2. **TL only swaps the registry entry.** The host re-reads `adapters.get(provider)` on every call, so the swap is transparent to you; your adapter stays byte-for-byte untouched, frozen and getter-only shapes included.
3. **One facade per inner adapter, idempotent.** Re-runs (every `llm/adapters-updated`) never stack a second layer, and one adapter serving several provider routes keeps a single facade identity (the host compares adapter identity to preserve replay state).

What you may rely on: your own `resolveModel` post-processing (default efforts, badges) runs first; TL appends `auto` (and gated `low`) *after* it. Calls made internally on `this` (e.g. `prepareCall` → `this.resolveModel`) bypass the facade by design — only directory/selector flows through the registry. The full shape × behaviour matrix lives in `tests/adapter-matrix.spec.ts`.

## Install

```bash
# 1. install the plugin into a profile from npm (web shown; any profile works)
#    (the web profile is a pnpm workspace root, so -w is required)
dsh plugin --profile web add dsh-thinking-levels -w
#    GitHub alternative:
#    dsh plugin --profile web add https://github.com/drscrewdriver/dsh-thinking-levels.git -w
#    local-path alternative (no network needed):
#    dsh plugin --profile web add /absolute/path/to/dsh-thinking-levels

# 2. restart dsh web (a running instance does not hot-load new bundle layers)
dsh web
```

> Note: the dsh runtime uses pnpm 11, whose `minimumReleaseAge` supply-chain policy may block a
> freshly published version with `ERR_PNPM_MINIMUM_RELEASE_AGE_VIOLATION` — add the version to
> `minimumReleaseAgeExclude` in `~/.dsh/profiles/web/pnpm-workspace.yaml` to lift the cooling period.

Manual `link:` registration (alternative to `dsh plugin add`):

```bash
#    ~/.dsh/profiles/web/package.json dependencies:
#      "dsh-thinking-levels": "link:<absolute path to dsh-thinking-levels>"
#    ~/.dsh/profiles/web/cordis.patch.yml:
#      - insert:
#          - id: thinking-levels
#            name: dsh-thinking-levels
cd ~/.dsh/profiles/web && pnpm install && dsh web
```

## Configuration

Two surfaces share one schema:

- **Assembly** — the plugin row's `config:` in the profile composition (e.g. `cordis.yml`):
  ```yaml
  config:
    level: auto            # off | on | minimal | low | medium | high | xhigh | max | auto — the default level when the session picks nothing
    allowDowngrade: true   # let the scheduler drop below `high`
    allowUpgrade: false    # forbid the scheduler lifting to `max`
  ```
- **Runtime** — the plugin's `.volatile()` config fields (`enabled`, `level`, `allowDowngrade`, `allowUpgrade`): DSH 0.1.7 renders the Plugins settings form from the declared schema, and committed changes reach the plugin as live config references (`loader/volatile-update`) — they apply to the next model request, no restart needed. (`models` stays a configurer-level field: edit it in the profile composition.)

Per-model capability overrides (`models`, keyed `provider/model`) confirm what auto-detection
finds; the configurer has the final word:

```yaml
config:
  level: auto
  models:
    llm-pi-ai/Qwen3.6-35B-A3B:   # non-reasoning thinking model (thinking toggle + budget)
      vision: false
      thinking: true
      efforts: false             # never send reasoning_effort (stripped at request time)
    llm-pi-ai/Qwen3.8-27B:       # effort-capable model (rc.6-era adapter without low)
      efforts: [low, high]       # confirm low → advertised in the selector + passed through
```

> For Qwen thinking on/off + budget, configure the **llm-pi-ai** route instead:
> `compat.thinkingFormat: qwen` (→ wire `enable_thinking` + `thinking_budget` via
> `thinkingBudgets`), or `qwen-chat-template` (→ `chat_template_kwargs.enable_thinking`) for
> effort models like Qwen3.8-27B.

Defaults: `{ enabled: true, level: 'auto', allowDowngrade: true, allowUpgrade: false, models: {} }`.

> Semantics: the model-selector pick outranks the plugin's default level. Pick `auto` (mask) → plugin schedules; pick a wire level → applied directly; pick nothing → the plugin's `level` default is used. `allowDowngrade` / `allowUpgrade` constrain `auto` scheduling only.

## Third-party transport takeover (three protocols)

The settings card's **Third-party takeover** switch (「第三方接管」) adds a route to the
`dsh-llm-openai-completions` transport's `providers` list. **The transport's name is
legacy** — since the 4.4.x line it fronts three wire protocols, not just
`openai-completions`: `openai-completions`, `openai-responses` and `anthropic`. When a
route is taken over, its model requests are short-circuited through that transport
(multimodal true-send, modality gate, prompt injection) and `llm-pi-ai` steps out.

The per-level wire editor (`reasoningEfforts`) is **protocol-neutral** since 4.4.4: the
host turns the table into pi-ai's `thinkingLevelMap`, which every protocol reads
(Anthropic thinking budget, Responses reasoning effort, completions `reasoning_effort`
string). The two completions-only compat switches (`支持 think effort` / `思考格式`)
render *only* on `openai-completions` routes — elsewhere the host rejects them at write
time, so they are absent from the DOM.

> **Toggle-folding caveat (fixed in 4.4.5).** The Off/On collapse of a thinking model's selector is an
> `openai-completions`-only behavior: it fires when a route is taken over **and** the
> model carries a `reasoningEfforts` table **without** `compat.supportsReasoningEffort: true`.
> That fold exists because pi-ai rejects a `reasoning_effort` string outside its fixed seven
> levels — a completions-wire concern. On a Responses/Anthropic route the levels map natively
> (thinking budget / reasoning-effort enum) and `supportsReasoningEffort` cannot be written at
> all, so through 4.4.4 taking such a route over wrongly folded a multi-level table to Off/On.
> Since 4.4.5 the fold additionally requires the route's `api` to be `openai-completions` (or
> absent), so a taken-over Responses/Anthropic route keeps its full level set end to end.

## Sampling overrides (since 4.14.0)

Expanding a model line now shows a "Sampling overrides" block beside the level and
context-window editors: six boxes — `temperature` / `top_p` / `top_k` / `min_p` /
`repetition_penalty` / `presence_penalty`. It writes the whole row to the
`dsh-llm-openai-completions` `sampling` table (keyed `provider/model`) and therefore
**only affects taken-over routes** — sampling is injected inside the transport's own
dispatch.

Why it exists: the harness's main chat loop **never sends** a `temperature`, so a custom
gateway falls back to its own default (vLLM uses 1.0). Some quantized endpoints (NVFP4 +
speculative decoding) collapse to a few characters whenever `temperature > 0`, and there
was previously no place in the UI to change it.

Three rules:

- **`0` is a real value.** An empty box means "do not send"; a literal `0` means greedy
  decoding. They are different.
- **Clearing the last box deletes the model's entry**, so the line falls back to the
  provider-wide value (shown in the placeholder).
- The block is disabled, with the reason spelled out, while the route is not under
  third-party takeover.

Repeat penalties (`repetition_penalty` 1–2, `presence_penalty` 0–2) are the
**baseline / floor** for the transport's degeneration guard: `1.0` / `0.0` = off, the
configured value is sent on every request, the guard only raises it above that baseline
(never lowers it), and both are sent only on the `openai-completions` face. Clearing one
box removes just that key; clearing the last key removes the row. Editing another
sampling knob keeps both penalty keys, and the presets below replace only
`temperature` / `minP` — they never wipe a configured repeat-penalty floor.

Two presets, both measured (see the transport README's `sampling` section):

| Preset | Values | Use |
|---|---|---|
| Greedy | `temperature: 0` | the only setting repeatedly verified stable; loses randomness |
| Keep sampling | `temperature: 0.7` + `minP: 0.05` | escapes the broken sampling path while keeping randomness |

**Counter-example**: `top_p` (even 0.01) and `top_k: 20` do **not** rescue the collapse on
that endpoint — piling on constraints does not help. `topK` is silently dropped on the
`openai-responses` protocol, `minP` on `openai-responses` / `anthropic-messages`, and
`repetition_penalty` / `presence_penalty` on both non-completions faces; that is a
capability gap, not a failed write.

## Official compat surface: the short-circuit tool is retired (0.7.0-beta.1)

Once custom gateways (vLLM / LM Studio / self-hosted OpenAI-compatible proxies) declare
thinking, this plugin writes the fixes into the **official `llm-pi-ai` compat surface**
(introduced in dsh ≥ **v0.1.0-rc.8**, commit `884f7b9c41`) —
[dsh-llm-openai-completions](https://github.com/drscrewdriver/dsh-llm-openai-completions)
is no longer needed for the developer-role fix and should stay uninstalled unless you
explicitly want its three-protocol takeover (see above):

- Scans `llm-pi-ai.providers` for routes that are custom gateways **and** declare a
  `reasoningEfforts` table on any model (including `modelOverrides`), then writes:
  - route-level `compat.supportsDeveloperRole: false` — the system prompt goes out as
    `system`, fixing the vLLM / SGLang `Unexpected message role` 400;
  - model-level `compat.thinkingFormat: 'qwen-chat-template'` on toggle-style thinking rows
    (thinking table without row-level `supportsReasoningEffort`) — pi-ai then sends
    `chat_template_kwargs.enable_thinking` (bare vLLM servers ignore the top-level
    `enable_thinking` of the plain `qwen` format);
- Writes go through the official settings channel (read → pure transform → whole-section
  `settings.update('llm-pi-ai', …)`), so dsh's schema validates the write **where it is
  written**: a dsh older than rc.8 rejects the fields with a log warning — no silent
  misconfiguration; explicit values on any layer are never clobbered;
- Triggers on plugin start, `llm/adapters-updated`, and `llm-pi-ai` config changes — no
  manual config editing;
- Response-side inline `<think>` splitting remains a **gateway concern**: bare vLLM needs
  `--reasoning-parser qwen3` (pi-ai parses only `reasoning_content` / `reasoning` /
  `reasoning_text`).

# Dependency note

The host half does **not** value-depend on `@deepseek-ai/dsh-settings` — since the DSH 0.1.7 line there is no settings registration at all: the settings form is generated by the host from the plugin's declared schemastery schema (`.volatile()` fields), and the client half talks to the `configForms` service provided by the dsh runtime. No need to install official packages into the profile manually. `dependencies` is just `@deepseek-ai/schemastery` (installed automatically with the package).

## Development

```bash
npm run lint        # eslint (typescript-eslint flat config)
npm run typecheck   # tsc --noEmit
npm test            # vitest — 46 tests
```

Test coverage: level policy (manual pass-through incl. the extended levels, `on` clamping, auto scheduler, validation, simple-tool boundary), the model-capability guard (`reasoningEffortSupported`, `resolveEffortInjection` stripping/passthrough), session-event parsing (guards, window cap, malformed records), the config schema (defaults lockstep, out-of-band rejection, `models` overrides), and the official-compat sync (identification, explicit-value respect, identity idempotence, write-time schema gating).


## Pricing catalog (4.3.0+)

Billing samples are priced at fold time from a builtin catalog (src/price-catalog.ts): 29 model entries x region. DeepSeek V4.1-Flash / V4-Flash / V4-Pro carry the official peak/off-peak pairs (Beijing 09:00-12:00 and 14:00-18:00 on workdays are peak; the 2026 State Council holiday/make-up table is applied, with make-up-workday weekends counted as workdays); GLM / Kimi / Qwen / Doubao / MiniMax / Ernie carry flat CN rates. Each entry prices three slots per million tokens — non-cached input, cache-hit input and output — with asOf + source annotations; currency follows the entry (¥ CNY, $ USD, no FX conversion). Overseas (USD) catalog slots are intentionally empty until official pages can be re-verified.

Models outside the catalog fall to the defaultPricing setting (cn / global / custom / off, default off): "off" renders the billing popover as unpriced while token counters keep working — nothing is silently estimated any more.

Semantics note: a pricing or policy change only affects samples booked after the change; the first time you open an old session right after upgrading, its cumulative ledger is refolded once against the current catalog.

## License

MIT

## TUI 终端面（dsh-tui）

dsh-tui 不加载插件的 client 半边（面板/卡片/设置页），也调不到插件自有 RPC；工具调用只显示一行摘要。人可读、人可操作的面只剩宿主斜杠命令。输出约定：单行 ≤100 字符、总行 ≤40、无 ANSI、两空格对齐；写操作默认 dry、加 `--yes` 才执行；`--json` 输出单行 JSON。

| 命令 | 作用 |
|---|---|
| `/think` | 当前档位、source、auto/降升开关、takeover |
| `/think <level>` | 切换档位（默认 dry，`--yes` 落盘） |
| `/think auto` | 每步自动调度 |

命令由插件自己在宿主侧注册（`ctx.inject(['commands'], …)`）：命令服务缺席的老宿主线上不激活、不报错。

## Effort-tier catalog, one-click sync, per-model compaction (4.8.0–4.13.0)

- **Selectable languages (4.8.0):** eight more UI languages become selectable via `LocaleRuntime.addLanguage`, capability-probed with a per-entry fallback.
- **Mainstream-model tier catalog (4.9.0):** a built-in 9-family catalog (OpenAI / Claude / Gemini 4 / Gemini 3 / DeepSeek / Grok / Qwen / GLM-Kimi-MiniMax) records each family's supported levels, wire spellings, vendor default and whether thinking can be disabled; each model line shows a read-only family badge. Every entry carries a source URL + retrieval date; unverified families show the name but no suggested ladder.
- **One-click sync (4.10.0):** the settings card's "Model tier" section previews every model (family / current / to-write / skip reason), then writes `reasoningEfforts` through the existing `llm-pi-ai` scope. By default it only fills undeclared models; overwriting an existing declaration needs the explicit checkbox, and the official `llm-deepseek` route is never written.
- **Auto failure signal + downward clamp (4.11.0):** repeated same-argument tool failures or an errored turn hold the auto tier at `high` (or lift to `max`); an unsupported scheduled level now clamps DOWN to the highest supported level ≤ the target.
- **Subagent tier (4.12.0):** delegated subagents can carry their own level, detected capability-style from `agent.options.subagentDepth`; `inherit` (default) keeps pre-4.12 behavior on hosts without the field.
- **Per-model compaction threshold (4.13.0):** when the host's `dsh-compaction-basic` config exposes `modelPolicies`, the settings card offers per-model trigger/retain ratios. It only writes edited models, never touches the `auto` switch or global ratios, and never calls the private `compactRegion()`.
