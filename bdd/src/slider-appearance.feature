# @bdd-source: src/slider-appearance.ts
# @bdd-anchor: SLIDER_THEMES
# @bdd-anchor: SLIDER_EFFECTS
# @bdd-anchor: RUNNER_IDS
# @bdd-anchor: SLIDER_THUMBS
# @bdd-anchor: SLIDER_TICKS
# @bdd-anchor: SLIDER_PARTICLE_SHAPES
# @bdd-hash: 7206f06db6e5

Feature: slider-appearance
  作为本仓维护者
  我需要 src/slider-appearance.ts 的对外行为被规格化描述
  以便该文件的公开契约被改动时能先被门禁拦下

  Scenario: 【现状】slider-appearance 的导出面与锚点一致
    Given 源码文件 "src/slider-appearance.ts" 存在于当前工作树
    And 其导出面包含 `SLIDER_THEMES`、`SLIDER_EFFECTS`、`RUNNER_IDS`、`SLIDER_THUMBS`、`SLIDER_TICKS`、`SLIDER_PARTICLE_SHAPES`
    When 运行本仓门禁测试（含 bdd-anchors 核对）
    Then 镜像 bdd/src/slider-appearance.feature 的锚点与源码导出一一对应

  Scenario: 【现状】slider-appearance 的镜像与源码同 commit 维护
    Given 源码文件 "src/slider-appearance.ts" 的内容指纹记录在镜像头部
    When 源码被修改而镜像未随之重生成
    Then `npm run bdd:check` 列出该镜像漂移并退码 1
