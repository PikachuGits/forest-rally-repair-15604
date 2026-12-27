# 证据索引

此目录保存一次成功复验的原始输出及两项有意失败的对照。正常复跑写到仓库根的 reports，避免覆盖本目录。

|位置|数据如何产生|阅读方法|
|---|---|---|
|[dev.json](dev.json)、[starter](starter/summary.json)|两侧各自启动开发命令，独立试车台接收键盘|看 HTTP 状态、WebGL2、四键、零米数和错误列表。|
|[controlled](controlled/summary.json)|`npm test` 在实际浏览器页面驱动键盘，虚拟单调时钟|[frames.jsonl](controlled/frames.jsonl) 每行一个时钟步。图片名为测试号和帧号，另有暂停、复位和发车图。|
|[live](live/summary.json)|`npm run live` 不替换时钟，从 HUD 读距离后发键盘或鼠标事件|[live.jsonl](live/live.jsonl) 共 131 行，含有操作、门数或状态改变及整秒抽样。wallMs 是本次页面启动后的单调毫秒值。截图在操作之后拍摄。|
|[mutation](mutation/proof.json)|`npm run mutation` 对临时错误副本执行 T2|[首差](mutation/summary.json) 应为比赛帧 841，子判分器失败才说明检测有效。|
|[alternate](alternate/summary.json)|将静态 starter 的 rules.js 送到同一套 T1|比赛帧 1 即被识别为未实现，故意保留失败输出。|
|[licenses.json](licenses.json)|`node tests/licenses.mjs`|安装版本、依赖层级、源地址、声明文件摘要。|

## 逐帧字段

`id` 为测试号，`tick` 从当前用例的重置步 1 开始，`stage` 区分重开、发车、比赛、暂停、恢复、终局冻结等。`press` 是本步点按的键，`heldS` 是制动是否按住。`expected` 与 `actual` 分别是独立期望和实际观测。各自的 keys 是游戏收到的有效按键，state 是该步后的读数。frame 是比赛帧，distance 是总米数，lane 是车道，hp 是耐久，coins 是代币，gates 是已过门数，mode 是状态，repairedLap 是最近维修圈号。首两个控制步都对应比赛帧 0。

## 直接提取 T2 首个站外输入

在仓库根运行下面的命令。把 controlled 改成 mutation 即可对照错误版。指定 stage 可排除暂停中或冻结后同一比赛帧的重复观测。

```sh
node -e "for (const line of require('node:fs').readFileSync('evidence/controlled/frames.jsonl','utf8').trim().split('\n')) { const r=JSON.parse(line); if (r.id==='T2' && r.stage==='race' && r.actual.state.frame===841) console.log(r) }"
```

示例中正确版为右道 841 米、第 4 门已过、耐久 48、代币 1、最近维修为第 1 圈。故障版在相同位置错误恢复到 83，代币降至 0。
