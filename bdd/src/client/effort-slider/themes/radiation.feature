# @bdd-source: src/client/effort-slider/themes/radiation.tsx
# @bdd-anchor: RADIATION_THEME_ID
# @bdd-anchor: RADIATION_CSS
# @bdd-anchor: drawRadiation
# @bdd-anchor: RadiationTrack
# @bdd-anchor: RADIATION_THEME
# @bdd-hash: d1a8c277aa43

Feature: client/effort-slider/themes/radiation
  作为本仓维护者
  我需要 src/client/effort-slider/themes/radiation.tsx 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】client/effort-slider/themes/radiation 的导出面与锚点一致
    Given 源码文件 "src/client/effort-slider/themes/radiation.tsx" 存在于当前工作树
    And 其导出面包含 `RADIATION_THEME_ID`、`RADIATION_CSS`、`drawRadiation`、`RadiationTrack`、`RADIATION_THEME`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/client/effort-slider/themes/radiation.feature 的锚点与源码导出一一对应

  Scenario: 【现状】client/effort-slider/themes/radiation 的镜像与源码同 commit 维护
    Given 源码文件 "src/client/effort-slider/themes/radiation.tsx" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
