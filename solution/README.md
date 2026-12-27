# 松针号 · 参考实现

已提供 dist。执行 `node server.mjs` 即可试玩，打开打印的本地地址。重建使用 Node 22.22.3，依次执行 `npm ci`、`npm run build`、`npm run dev`。服务仅监听 127.0.0.1，默认动态端口。此命令启动前编译一次，修改后重启。

Enter 发车，每圈第 80 米过左门，按 D 换右道，前两圈在绿区点一次空格。第 360 米过右门后按 A，左道通过第 540 米并进入下一圈。按住 S 停车仍计时，Esc 暂停或恢复，R 返回发车前。右上角可关短音效。

评测需保留同级 tests 目录。在此目录执行 `npx playwright install chromium`、`npm test`、`npm run mutation`、`npm run live`。复跑输出在同级 reports 下，随包证据保留在 evidence 下。见根 README 和 ACCEPTANCE。
