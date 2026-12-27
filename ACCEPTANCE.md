# 验收矩阵与复核方法

原文在 [brief/ORIGINAL.md](brief/ORIGINAL.md)，下表 R1–R8 对应 [题面](brief/README.md)。工程、实驾、规则、授权各自需要通过。自动用例必须全部通过，不能用操作分抵消逻辑错误。

## 整题检查

|原文序号|前置、操作和阈值|现有结果|
|---|---|---|
|1 完整性|保留 brief 和 starter 可单独发题。两工程各 `npm ci`、`npm run build`、`npm run dev`。在 solution 运行 `npx playwright install chromium`。根目录 `node tests/dev.mjs` 及 `node tests/starter.mjs`。要求两个 HTTP 200、WebGL2、Enter 有效、试车台 D 和 A 变道、R 归位。|[启动](evidence/dev.json) 与 [输入](evidence/starter/summary.json) 均通过。[试车台截图](evidence/starter/starter.png) 可见车辆、两道及起点门。|
|2 运行及可玩性|参考成品发车、停、走、暂停、恢复、维修、冲线、漏门、爆胎、超时及每种状态下重开。实驾命令为 solution 内 `npm run live`。|[正常时钟记录](evidence/live/live.jsonl) 两趟均到达预期结局。T1–T16 核对帧级边界。|
|3 两种材料|在 solution 执行 `npm test`、`npm run mutation`。正确版进程退出 0，故障版子进程退出 1 且命中指定差异。再按 [手册](AGENT.md) 观察四项。|[受控验收](evidence/controlled/summary.json) 16/16。[注错](evidence/mutation/proof.json) 符合。自动驾驶四项 4/4，折算 100/100。|
|4 有明确阈值|下表预设各步都需与独立期望完全相等。根目录 `node tests/verify.mjs` 离线重算，完整复跑后可加参数 `reports`。|[对照日志](evidence/controlled/frames.jsonl) 15,373 行，含比赛帧 15,282 行。无容差。|
|5 来源与许可|[逐文件清单](SOURCES.md) 覆盖源码、构建、文档、图形、短音效、截图和日志。两侧安装构建后执行 `node tests/licenses.mjs`，许可证与安装文件须逐字节相同。|[锁文件核验](evidence/licenses.json) 10 条，去重 6 包，19 份原文。两侧引擎文件也与 npm 原件一致。|

## 逐步核对

**公共前置**　以种子 15604 绘制固定赛道，按 R 得初态，再按 Enter。随后第一个驾驶步为比赛第 1 帧。除指定制动外全程自动前进。每例末尾实际按 R，核对 0 帧、0 米、左道、100 耐久、2 币、0 门、未修、ready。已结束的比赛还先尝试 D 和空格，终局不得变化。截断用例只核对指定前缀。

**基线 T1**　在第 160、760、1360 帧按 D，第 480、1080、1680 帧按 A，第 240、840 帧点空格。T2 至 T7 仅改所列操作，提前终局不再发送剩余驾驶输入。T8 单独发车。证据列中图片均在 `evidence/controlled/`，未附图的帧按 `id` 和 `actual.state.frame` 查同目录 `frames.jsonl`。在 solution 可用 `CASE=T6 npm test` 等单跑。

|用例及需求|输入|必须满足的值，本包逐项符合|证据|
|---|---|---|---|
|T1　R1–R6、R8|基线|100 帧耐久 100，101 帧 99，127、128 帧 73，240 帧修至 100，401 帧 99，425 帧 75，839 帧 48，840 帧 83。第 1800 帧 9 门、6 耐久、0 币、finish。|[首修](evidence/controlled/T1-240.png)、[次修](evidence/controlled/T1-840.png)、[完赛](evidence/controlled/T1-1800.png)|
|T2　R4、R5|第二次空格从 840 推后到 841|841 帧在第二圈 241 米，仍 48 耐久、1 币。1322 帧剩 1，1323 帧 0、flat，已过 7 门。|[站外](evidence/controlled/T2-841.png)、[爆胎](evidence/controlled/T2-1323.png)|
|T3　R5|首次空格换为 201 和 202 各一次|第 202 帧仍 100 点、1 币，维修圈号 1。|[重复](evidence/controlled/T3-202.png)|
|T4　R5|再在 1440 按空格|位于第三圈右道 240 米。仍 31 点、0 币。|[无币](evidence/controlled/T4-1440.png)|
|T5　R2、R3|第 359 帧提前按 A|359 帧未失败，到 360 帧漏右门，miss，只有 1 门。|[漏门](evidence/controlled/T5-360.png)|
|T6　R2、R6|第 1741 至 1800 帧按住 S，60 帧|1800 帧里程 1740 米。1860 帧行至 1800 米，先判 finish，9 门。|[制动](evidence/controlled/T6-1800.png)、[压线](evidence/controlled/T6-1860.png)|
|T7　R2、R6|制动至 1801，共 61 帧|1860 帧 1799 米，已过 9 门仍为 timeout。|[超时](evidence/controlled/T7-1860.png)|
|T8　R1、R7|第 127 帧后 Esc，保持 30 个时钟步，再 R|暂停期间帧和米数均为 127、耐久 73，复位全部字段恢复。|[暂停](evidence/controlled/T8-paused.png)、[复位](evidence/controlled/T8-reset.png)|
|T9　R2、R4|105 按 Z，106 同按 A 和 D，107–114 保持 S|保持左道。114 帧仍 106 米、94 点。135 帧到 127 米、73 点。|T9，106、114、135 帧|
|T10　R2、R5|199 D，200 空格，201 A 与空格，202 D 与空格，203–204 S，203 再按空格|第 200、201 帧均 73 点 2 币。202 帧到右道才修至 100 点 1 币，204 帧仍在 202 米。|T10，200–204 帧|
|T11　R5|按基线选道，放弃首圈维修，仅 801、802 各按一次空格|800 帧 21 点，801 和 802 均 56 点、1 币。耐久未满且有币，隔离检查同圈禁修。|[未满重复](evidence/controlled/T11-802.png)|
|T12　R2、R3、R5、R7|201 同按 D 和空格，300 后暂停，暂停中按 A 与空格，再 Esc 恢复。360 D，361 S，541 A|201 帧成功首修。暂停不换道、不再扣币。361 帧仍 360 米、2 门。541 帧左道刚过第三门。|T12，含 pause、paused、resume|
|T13　R8|重复 T1|完整时钟步与独立期望一致，终局与 T1 全字段相等。|summary.json 内 T1、T13 的 lastRace|
|T14　R2、R3|仅在 360 按 D，540 按 A|两次在门线当帧选道成功，540 帧共 3 门。|[换道前](evidence/controlled/T14-532.png) 与第 540 帧日志|
|T15　R2、R5|160 D，241–242 按住 S 且各点一次空格|停车保持 240 米，241 帧可修，242 帧仍 100 点、1 币。|T15，240–242 帧|
|T16　R2、R3|80 按 D|第 80 帧首门当帧换错，miss、0 门。|[首门](evidence/controlled/T16-80.png)|

每圈损耗为 127−101+1 加 425−401+1，共 52 点。首修只实际补 27，次修补 35，所以 100−3×52+27+35 = 6。T2 在次圈末只剩 23 点，第三圈第 101 至 123 米正好耗尽。时限 1860−1800 = 60 帧，因此多停一帧足以改变结局。

## 独立性和故障定位

- [调度表](tests/cases.mjs) 只给输入和关键值。[期望账本](tests/oracle.mjs) 用总里程与六个绝对泥地区间的交集计算总消耗，累计实际补量。九个门和三段维修区单独列出。没有导入游戏常量、初态或维修代码。
- [浏览器驱动](tests/common.mjs) 在页面加载前提供单调虚拟时钟。每步推进 1/30 秒并调用实际游戏定时器，按键由 Playwright 键盘事件送达。绘制与逻辑分开，在输入、关键帧和至多每 30 步时绘制。页面 `?trace` 仅广播输入与状态的副本。判分器检查每一步及截图帧的 HUD。实驾走原生时钟和真实绘制，不安装虚拟时钟。
- [注错器](tests/mutate.mjs) 仅在临时副本将右端点 240 改为 241。仍运行相同 T2，首个差异是时钟步 843（含复位、发车），比赛帧 841，字段 hp，期望 48、实得 83，币期望 1、实得 0。[实际失败日志](evidence/mutation/frames.jsonl) 与 [子进程首差](evidence/mutation/summary.json) 保留。子进程必须退出 1，外层检查命中才退出 0。另附 [空白答卷反例](evidence/alternate/summary.json)。
- 两种验收的分工与百分制见 [Agent 操作评分表](AGENT.md)。精确时机只用受控回放判分，正常实驾按实际落键时的里程判分。
