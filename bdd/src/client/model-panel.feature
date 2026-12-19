# @bdd-source: src/client/model-panel.tsx
# @bdd-anchor: DEEPSEEK_DEFAULT_WINDOW
# @bdd-anchor: ModelPanelInjected
# @bdd-anchor: ModelPanelProps
# @bdd-anchor: deepseekSectionOf
# @bdd-anchor: contextWindowOf
# @bdd-anchor: ModelPanel
# @bdd-hash: e0cd58cf45d7

Feature: client/model-panel
  作为本仓维护者
  我需要 src/client/model-panel.tsx 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】client/model-panel 的导出面与锚点一致
    Given 源码文件 "src/client/model-panel.tsx" 存在于当前工作树
    And 其导出面包含 `DEEPSEEK_DEFAULT_WINDOW`、`ModelPanelInjected`、`ModelPanelProps`、`deepseekSectionOf`、`contextWindowOf`、`ModelPanel`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/client/model-panel.feature 的锚点与源码导出一一对应

  Scenario: 【现状】client/model-panel 的镜像与源码同 commit 维护
    Given 源码文件 "src/client/model-panel.tsx" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
