# @bdd-source: src/model-effort-catalog.ts
# @bdd-anchor: WireLevel
# @bdd-anchor: WIRE_LEVELS
# @bdd-anchor: EffortTierVariant
# @bdd-anchor: EffortTierFamily
# @bdd-anchor: ResolvedTier
# @bdd-anchor: CATALOG_RETRIEVED
# @bdd-hash: 33ef1121b8a4

Feature: model-effort-catalog
  作为本仓维护者
  我需要 src/model-effort-catalog.ts 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】model-effort-catalog 的导出面与锚点一致
    Given 源码文件 "src/model-effort-catalog.ts" 存在于当前工作树
    And 其导出面包含 `WireLevel`、`WIRE_LEVELS`、`EffortTierVariant`、`EffortTierFamily`、`ResolvedTier`、`CATALOG_RETRIEVED`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/model-effort-catalog.feature 的锚点与源码导出一一对应

  Scenario: 【现状】model-effort-catalog 的镜像与源码同 commit 维护
    Given 源码文件 "src/model-effort-catalog.ts" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
