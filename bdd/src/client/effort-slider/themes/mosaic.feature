# @bdd-source: src/client/effort-slider/themes/mosaic.tsx
# @bdd-anchor: MOSAIC_THEME_ID
# @bdd-anchor: MOSAIC_CSS
# @bdd-anchor: drawMosaic
# @bdd-anchor: MosaicTrack
# @bdd-anchor: MOSAIC_THEME
# @bdd-hash: 5a32fb011804

Feature: client/effort-slider/themes/mosaic
  作为本仓维护者
  我需要 src/client/effort-slider/themes/mosaic.tsx 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】client/effort-slider/themes/mosaic 的导出面与锚点一致
    Given 源码文件 "src/client/effort-slider/themes/mosaic.tsx" 存在于当前工作树
    And 其导出面包含 `MOSAIC_THEME_ID`、`MOSAIC_CSS`、`drawMosaic`、`MosaicTrack`、`MOSAIC_THEME`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/client/effort-slider/themes/mosaic.feature 的锚点与源码导出一一对应

  Scenario: 【现状】client/effort-slider/themes/mosaic 的镜像与源码同 commit 维护
    Given 源码文件 "src/client/effort-slider/themes/mosaic.tsx" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
