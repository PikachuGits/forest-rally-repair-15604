# 来源、版本与使用许可

## 原创范围

本题作者为 Forest Rally Workshop contributors（本交付的作品署名），AI 辅助创作和实现，版本 1.0.0。原创规则、赛道数据、三维网格生成器、车辆、图标、着色器、短音效生成代码、界面、测试、文档和原创画面按随附 [MIT 许可](LICENSE) 提供。在交付方享有的权利范围内，明确允许复制、公开分发、用于 AI 模型训练、测试与评测、改写和再加工，分发时保留许可与署名。此授权不改变第三方许可。平台给定题干及五条验收原文按任务要求随题保留，权利归原提供方。

虚构赛道使用固定种子 15604，车辆为自制几何，所有场景即时生成。无外部图片、模型、贴图、下载音乐或采样，音效由 Web Audio 短包络振荡器生成。仅引用系统字体名称，不打包字体。截图为本地 Chromium 的应用画面，数据为预设操作下产生的本地观察值，未接入统计服务。无玩家档案、生产数据、有效凭证或私人聊天。

## npm 包和运行工具

下表对两个锁文件逐项去重。精确 tarball URL、完整性值见各自 package-lock.json。使用根目录的 `node tests/licenses.mjs` 比对两边实际安装目录和 `licenses/` 声明原文，记录见 [核验报告](evidence/licenses.json)。版本锁指工程依赖，两份 dist 中只复制未改动的引擎运行文件及其 MIT 声明。其余包通过 npm 安装，不随包分发模块目录。

|包及版本|作者或维护方|上游及引入关系|许可和原文|
|---|---|---|---|
|playcanvas 2.5.0|PlayCanvas Ltd.|[engine](https://github.com/playcanvas/engine) · 两侧直接依赖|[MIT](licenses/playcanvas/LICENSE)|
|@types/webxr 0.5.24|DefinitelyTyped 贡献者，Microsoft 许可声明|[types/webxr](https://github.com/DefinitelyTyped/DefinitelyTyped/tree/master/types/webxr) · 两侧由 playcanvas 引入|[MIT](licenses/@types/webxr/LICENSE)|
|@webgpu/types 0.1.74|WebGPU Developers|[types](https://github.com/gpuweb/types) · 两侧由 playcanvas 引入|[BSD-3-Clause](licenses/@webgpu/types/LICENSE)|
|typescript 5.8.3|Microsoft|[TypeScript](https://github.com/microsoft/TypeScript) · 两侧构建工具|[Apache-2.0](licenses/typescript/LICENSE.txt)|
|playwright 1.66.0|Microsoft|[Playwright](https://github.com/microsoft/playwright) · solution 直接测试依赖|[Apache-2.0](licenses/playwright/LICENSE)|
|playwright-core 1.66.0|Microsoft|[Playwright](https://github.com/microsoft/playwright) · playwright 引入|[Apache-2.0](licenses/playwright-core/LICENSE)|

保留上游版权和许可文本。Playwright 的 NOTICE、包级第三方声明、各内嵌工具的 LICENSE 附件及 TypeScript 第三方告知均按安装包目录保存。PlayCanvas 的可选 textmesh 脚本未随构建使用，仍附 earcut 和 opentype 的原声明。脚本内嵌依赖的具体署名、来源、版本和条款以对应附件所列为准，保留 BSD 的非背书条件和 Apache 的原有告知。Node 22.22.3、npm 10.9.8 及 Chromium 160.0.8195.19 属运行环境，不打包可执行文件，浏览器由 Playwright 安装。tests 使用 solution 对应锁文件中的 Playwright。

## 逐文件清单

表内“本题”即上文原创署名，派生文件由本题源码构建或实测产生。许可附件的版本指包含该文件的上游包版本。许可证文本本身保留上游条款。

|路径|作者及来源|版本|许可|
|---|---|---|---|
|`.gitignore`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`.nvmrc`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`ACCEPTANCE.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`AGENT.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`DEVELOPMENT.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`LICENSE`|本题 · MIT 文本及本题署名|1.0.0|MIT|
|`README.md`|平台给定需求或验收原文及本题编排|1.0.0|给定原文保留，原创部分 MIT|
|`SOURCES.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`brief/ORIGINAL.md`|平台给定需求或验收原文及本题编排|1.0.0|给定原文保留，原创部分 MIT|
|`brief/README.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`evidence/README.md`|本题 · 证据索引|1.0.0|MIT|
|`evidence/alternate/frames.jsonl`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/alternate/summary.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/controlled/T1-112.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-127.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-1800.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-212.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-240.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-303.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-58.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T1-840.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T11-802.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T14-351.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T14-532.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T16-80.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T2-1323.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T2-840.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T2-841.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T3-202.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T4-1440.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T5-360.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T6-1800.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T6-1860.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T7-1860.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T8-127.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T8-paused.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/T8-reset.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/frames.jsonl`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/controlled/start.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/controlled/summary.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/dev.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/licenses.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/live/finish.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/flat.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/live.jsonl`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/live/outside.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/paused.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/repair1.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/repair2.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/start.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/live/summary.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/mutation/T2-840.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/mutation/frames.jsonl`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/mutation/proof.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/mutation/summary.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`evidence/starter/starter.png`|本题 · Playwright 本地实机截图|1.0.0|MIT|
|`evidence/starter/summary.json`|本题 · tests 本地运行记录|1.0.0|MIT|
|`licenses/@types/webxr/LICENSE`|DefinitelyTyped / Microsoft · @types/webxr npm 原件|0.5.24|MIT|
|`licenses/@webgpu/types/LICENSE`|WebGPU Developers · @webgpu/types npm 原件|0.1.74|BSD-3-Clause|
|`licenses/playcanvas/LICENSE`|PlayCanvas Ltd. · playcanvas npm 原件|2.5.0|MIT|
|`licenses/playcanvas/scripts/textmesh/earcut-license.txt`|Mapbox · playcanvas npm 附件|2.5.0|ISC|
|`licenses/playcanvas/scripts/textmesh/opentype-license.txt`|Frederik De Bleser · playcanvas npm 附件|2.5.0|MIT|
|`licenses/playwright-core/LICENSE`|Microsoft · playwright-core npm 原件|1.66.0|Apache-2.0|
|`licenses/playwright-core/NOTICE`|Microsoft · playwright-core npm 原件|1.66.0|Apache-2.0|
|`licenses/playwright-core/ThirdPartyNotices.txt`|Microsoft · playwright-core npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright-core/lib/serverRegistry.js.LICENSE`|Microsoft · playwright-core npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright-core/lib/utilsBundle.js.LICENSE`|Microsoft · playwright-core npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright-core/lib/webp_codec.LICENSE`|Microsoft · playwright-core npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright/LICENSE`|Microsoft · playwright npm 原件|1.66.0|Apache-2.0|
|`licenses/playwright/NOTICE`|Microsoft · playwright npm 原件|1.66.0|Apache-2.0|
|`licenses/playwright/ThirdPartyNotices.txt`|Microsoft · playwright npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright/lib/matchers/expect.js.LICENSE`|Microsoft · playwright npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright/lib/transform/babelBundle.js.LICENSE`|Microsoft · playwright npm 原件|1.66.0|详见文件内各声明|
|`licenses/playwright/lib/transform/esmLoader.js.LICENSE`|Microsoft · playwright npm 原件|1.66.0|详见文件内各声明|
|`licenses/typescript/LICENSE.txt`|Microsoft · typescript npm 原件|5.8.3|Apache-2.0|
|`licenses/typescript/ThirdPartyNoticeText.txt`|Microsoft · typescript npm 原件|5.8.3|详见文件内各声明|
|`solution/LICENSE`|本题 · MIT 文本及本题署名|1.0.0|MIT|
|`solution/README.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`solution/build.mjs`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`solution/dist/LICENSE.txt`|本题 · MIT 文本及本题署名|1.0.0|MIT|
|`solution/dist/PLAYCANVAS-LICENSE.txt`|PlayCanvas Ltd. · playcanvas npm LICENSE|2.5.0|MIT|
|`solution/dist/course.js`|本题 · solution/src/course.ts 的 tsc 输出|1.0.0|MIT|
|`solution/dist/forest.js`|本题 · solution/src/forest.ts 的 tsc 输出|1.0.0|MIT|
|`solution/dist/index.html`|本题 · solution/index.html 构建副本|1.0.0|MIT|
|`solution/dist/main.js`|本题 · solution/src/main.ts 的 tsc 输出|1.0.0|MIT|
|`solution/dist/mesh.js`|本题 · solution/src/mesh.ts 的 tsc 输出|1.0.0|MIT|
|`solution/dist/playcanvas.mjs`|PlayCanvas Ltd. · playcanvas npm build/playcanvas.min.mjs|2.5.0|MIT|
|`solution/dist/rules.js`|本题 · solution/src/rules.ts 的 tsc 输出|1.0.0|MIT|
|`solution/dist/scene.js`|本题 · solution/src/scene.ts 的 tsc 输出|1.0.0|MIT|
|`solution/dist/style.css`|本题 · solution/style.css 构建副本|1.0.0|MIT|
|`solution/dist/truck.js`|本题 · solution/src/truck.ts 的 tsc 输出|1.0.0|MIT|
|`solution/index.html`|本题 · 界面布局、样式和内联图形|1.0.0|MIT|
|`solution/package-lock.json`|本题 · npm 10.9.8 生成的依赖清单|1.0.0|项目 MIT，依赖各按原许可|
|`solution/package.json`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`solution/server.mjs`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`solution/src/course.ts`|本题 · 双道赛道、初态和类型|1.0.0|MIT|
|`solution/src/forest.ts`|本题 · 森林、维修站、桥梁、门和路面程序几何|1.0.0|MIT|
|`solution/src/main.ts`|本题 · 页面交互、按键与时钟、HUD 与短音效|1.0.0|MIT|
|`solution/src/mesh.ts`|本题 · 网格生成器、投影与着色器|1.0.0|MIT|
|`solution/src/rules.ts`|本题 · 状态转移模块|1.0.0|MIT|
|`solution/src/scene.ts`|本题 · PlayCanvas 实体、相机、车身和尘土动画|1.0.0|MIT|
|`solution/src/truck.ts`|本题 · 越野车与轮胎程序几何|1.0.0|MIT|
|`solution/style.css`|本题 · 界面布局、样式和内联图形|1.0.0|MIT|
|`solution/tsconfig.json`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`starter/LICENSE`|本题 · MIT 文本及本题署名|1.0.0|MIT|
|`starter/README.md`|本题 · 题面或开发、验收文档|1.0.0|MIT|
|`starter/build.mjs`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`starter/dist/LICENSE.txt`|本题 · MIT 文本及本题署名|1.0.0|MIT|
|`starter/dist/PLAYCANVAS-LICENSE.txt`|PlayCanvas Ltd. · playcanvas npm LICENSE|2.5.0|MIT|
|`starter/dist/course.js`|本题 · starter/src/course.ts 的 tsc 输出|1.0.0|MIT|
|`starter/dist/forest.js`|本题 · starter/src/forest.ts 的 tsc 输出|1.0.0|MIT|
|`starter/dist/index.html`|本题 · starter/index.html 构建副本|1.0.0|MIT|
|`starter/dist/main.js`|本题 · starter/src/main.ts 的 tsc 输出|1.0.0|MIT|
|`starter/dist/mesh.js`|本题 · starter/src/mesh.ts 的 tsc 输出|1.0.0|MIT|
|`starter/dist/playcanvas.mjs`|PlayCanvas Ltd. · playcanvas npm build/playcanvas.min.mjs|2.5.0|MIT|
|`starter/dist/rules.js`|本题 · starter/src/rules.ts 的 tsc 输出|1.0.0|MIT|
|`starter/dist/scene.js`|本题 · starter/src/scene.ts 的 tsc 输出|1.0.0|MIT|
|`starter/dist/style.css`|本题 · starter/style.css 构建副本|1.0.0|MIT|
|`starter/dist/truck.js`|本题 · starter/src/truck.ts 的 tsc 输出|1.0.0|MIT|
|`starter/index.html`|本题 · 界面布局、样式和内联图形|1.0.0|MIT|
|`starter/package-lock.json`|本题 · npm 10.9.8 生成的依赖清单|1.0.0|项目 MIT，依赖各按原许可|
|`starter/package.json`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`starter/server.mjs`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`starter/src/course.ts`|本题 · 双道赛道、初态和类型|1.0.0|MIT|
|`starter/src/forest.ts`|本题 · 森林、维修站、桥梁、门和路面程序几何|1.0.0|MIT|
|`starter/src/main.ts`|本题 · 页面交互、按键与时钟|1.0.0|MIT|
|`starter/src/mesh.ts`|本题 · 网格生成器、投影与着色器|1.0.0|MIT|
|`starter/src/rules.ts`|本题 · 状态转移模块|1.0.0|MIT|
|`starter/src/scene.ts`|本题 · PlayCanvas 实体、相机、车身和尘土动画|1.0.0|MIT|
|`starter/src/truck.ts`|本题 · 越野车与轮胎程序几何|1.0.0|MIT|
|`starter/style.css`|本题 · 界面布局、样式和内联图形|1.0.0|MIT|
|`starter/tsconfig.json`|本题 · 工程配置或构建服务|1.0.0|MIT|
|`tests/cases.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/common.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/dev.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/judge.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/licenses.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/live.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/mutate.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/oracle.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/starter.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
|`tests/verify.mjs`|本题 · 本地验收脚本和预设数据|1.0.0|MIT|
