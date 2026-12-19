# @bdd-source: src/client/card.tsx
# @bdd-anchor: ThinkingLevelsCardInjected
# @bdd-anchor: ThinkingLevelsCardProps
# @bdd-anchor: completionsCompatConfigurable
# @bdd-anchor: effortCompatConfigurable
# @bdd-anchor: writeThinkingRow
# @bdd-anchor: THINKING_COMPAT_FIELDS
# @bdd-hash: 8603fbb059a4

Feature: client/card
  作为本仓维护者
  我需要 src/client/card.tsx 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】client/card 的导出面与锚点一致
    Given 源码文件 "src/client/card.tsx" 存在于当前工作树
    And 其导出面包含 `ThinkingLevelsCardInjected`、`ThinkingLevelsCardProps`、`completionsCompatConfigurable`、`effortCompatConfigurable`、`writeThinkingRow`、`THINKING_COMPAT_FIELDS`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/client/card.feature 的锚点与源码导出一一对应

  Scenario: 【现状】client/card 的镜像与源码同 commit 维护
    Given 源码文件 "src/client/card.tsx" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
