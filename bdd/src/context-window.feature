# @bdd-source: src/context-window.ts
# @bdd-anchor: CONTEXT_WINDOW_MIN
# @bdd-anchor: CONTEXT_WINDOW_MAX
# @bdd-anchor: ContextWindowPreset
# @bdd-anchor: CONTEXT_WINDOW_PRESETS
# @bdd-anchor: formatContextWindow
# @bdd-anchor: ContextWindowValidation
# @bdd-hash: 5eba6df083de

Feature: context-window
  作为本仓维护者
  我需要 src/context-window.ts 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】context-window 的导出面与锚点一致
    Given 源码文件 "src/context-window.ts" 存在于当前工作树
    And 其导出面包含 `CONTEXT_WINDOW_MIN`、`CONTEXT_WINDOW_MAX`、`ContextWindowPreset`、`CONTEXT_WINDOW_PRESETS`、`formatContextWindow`、`ContextWindowValidation`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/context-window.feature 的锚点与源码导出一一对应

  Scenario: 【现状】context-window 的镜像与源码同 commit 维护
    Given 源码文件 "src/context-window.ts" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
