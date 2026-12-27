# 森林越野修复站　｜　PlayCanvas 中等赛车开发题

|五项原始验收条款|交付位置与复验命令|输入、达标阈值及边界|本包实测与证据|
|---|---|---|---|
|1. 一道完整的「赛车竞速·PlayCanvas」题：原始需求、起始工程/素材、运行环境、参考成品齐全。|[原始需求](brief/ORIGINAL.md)、[题面](brief/README.md)、`starter/src/`、`solution/src/`、两侧 `package-lock.json` 与 `dist/`。两目录各跑 `npm ci`、`npm run build`、`npm run dev`。安装浏览器后在根跑 `node tests/starter.mjs`。|两侧都可独立启动，均看到 3D 车辆、双道与门。starter 按 Enter、D、A、R 反馈右道、左道、复位，里程应停在 0。|两侧构建成功，两个开发服务均 HTTP 200，WebGL2 为真，试车台收到四键且为 0 米。[服务](evidence/dev.json) · [试车台](evidence/starter/summary.json)|
|2. 参考工程能在所述环境运行，游戏可玩、任务可验收。|[成品](solution/README.md)、`solution/src/rules.ts`。在 solution 执行 `npm run live` 及 `npm test`。|Enter 发车，每圈按左、右、左过门，前两圈各在右道 201–240 米按空格。目标 3 圈、9 门、耐久大于 0、至多 1860 帧。漏门、爆胎、超时均须失败，暂停冻结、R 清零。|实驾第 1800 帧 9 门完赛，剩耐久 6、代币 0。另一次第 1323 帧爆胎。T5 漏门，T6 压线成功，T7 差 1 米超时，T8 暂停重开。[实驾](evidence/live/summary.json)|
|3. 至少一种验收材料（可执行测试或 Agent 试玩含 rubric），两种更佳。|[判分器](tests/judge.mjs)、[Agent 手册](AGENT.md)。在 solution 执行 `npm test`、`npm run mutation`、`npm run live`。|用同组按键逐帧核对，正确版差异为 0，延长站区的错误版必须非零退出。Agent 两趟实驾四项各 1 分，必须 4/4。|16 个用例全部通过，15,282 个比赛帧、15,373 个时钟步，自动实驾 4/4。注错后判分器退出 1。[汇总](evidence/controlled/summary.json) · [反例](evidence/mutation/proof.json)|
|4. 每项验收对应原始需求，有明确达标条件。|[逐项映射](ACCEPTANCE.md)、[独立期望](tests/oracle.mjs)、[预设输入](tests/cases.mjs)。在 solution 执行 `CASE=T2 npm test`，根目录执行 `node tests/verify.mjs`。|T1 第二次维修在第 840 帧，48 升至 83。T2 仅晚 1 帧，耐久仍 48、代币仍 1。错误站区的首差须为 T2 第 841 帧。|两路正确版均符合，错误版该帧实得 83，期望 48。[逐步对照](evidence/controlled/frames.jsonl) · [现场](evidence/controlled/T2-841.png)|
|5. 附工程与素材来源及授权说明。|[逐文件来源](SOURCES.md)、[原创授权](LICENSE)、`licenses/`。两侧安装构建后根目录跑 `node tests/licenses.mjs`。|两份锁的直接、间接依赖与各自安装版本、许可证均一致，随包原文与安装副本字节相同。原创内容准许训练、评测和改写，第三方按原许可。|核对 10 条安装记录、6 个不同包、19 份许可或声明，差异 0。引擎构建与包内原件一致。[许可核验](evidence/licenses.json)|

![松针号与林海环线](evidence/controlled/start.png)

## 先玩一局

使用支持 WebGL2 的桌面 Chromium 和键盘，建议 1280 × 720 或更大。已附可玩构建。仓库根目录运行 `node solution/server.mjs`，打开输出的本机地址，不要双击 HTML。服务仅绑定本机，默认自动选端口，Ctrl+C 关闭。

Enter 或点发车。起步留在左道，过每圈第一门后按 D，前两圈在右道绿区点一次空格。通过右门后按 A，守住左道过第三门。按住 S 停车仍计时，全程只有 2 秒停车余量。Esc 暂停或继续，R 返回起点。底栏也可用鼠标操作。右上可关闭短音效。

## 复现环境与完整命令

实测 macOS arm64，Node.js 22.22.3，npm 10.9.8，TypeScript 5.8.3，PlayCanvas 2.5.0，Playwright 1.66.0，Chromium 160.0.8195.19（修订 1259）。需可写目录、本机回环端口和 WebGL2。安装阶段需要 npm 与 Playwright 下载源或相应缓存。运行无需账号、云编辑器、素材 CDN 或后端。以下示例使用 POSIX 终端，从仓库根开始。

```sh
(cd starter && npm ci && npm run build)
(cd solution && npm ci && npm run build && npx playwright install chromium)
node tests/dev.mjs
node tests/starter.mjs
(cd solution && npm test && npm run mutation && npm run live)
node tests/licenses.mjs
node tests/verify.mjs
node tests/verify.mjs reports
```

交互开发时在 starter、solution 目录分别执行 `npm run dev`，按打印地址访问。此命令先构建再启动，修改后重启。上方 dev.mjs 会依次实际运行两次开发命令、访问页面、按 Enter，并关闭其自身创建的服务。Windows 可分别进入目录执行对应命令。Linux 若缺 Chromium 的系统库，按本机环境补齐。

## 发题、换卷与证据

- **给答题者**只复制 brief 和 starter，保留目录层级。后者有独立素材、类型和静态试车台。评测方保留其余目录。
- **评规则**先审阅并构建可信答卷。保持 `step(state,keys)` 合同，在 solution 运行 `TARGET=../answer/dist/rules.js npm test`，其中 answer 是与 solution 同级的答卷目录。相同页面只替换 rules.js，引用的 course.js 保持不变。答卷自带的 UI 另按手册实驾。未完成的起始模块用 `TARGET=../starter/dist/rules.js CASE=T1 node ../tests/judge.mjs` 验证，预期退出 1，比赛帧 1 应前进而实得 0。
- **看证据**随包原始记录在 evidence。复跑写到 reports，完整受控回放在 controlled，单例在 single，换卷在 alternate，注错在 mutation，实驾在 live。正常用例失败返回非零。注错命令仅在子判分器恰好识别指定首差并返回 1 时成功。实驾约需两分钟，请保留浏览器执行资源。
- **复核过程**见 [设计改版与 AI 开发记录](DEVELOPMENT.md) 和 [证据索引](evidence/README.md)。数据来自预设输入，未采集玩家信息。
