# 松针号试车台

配合相邻 brief 下的 README 发题。Node 22.22.3、npm 10.9.8、Chromium WebGL2。运行 `npm ci`、`npm run build` 和 `npm run dev`。打开终端地址。若已有构建，可直接运行 `node server.mjs`。Ctrl+C 关闭。

Enter 进入静态试车，A、D 预览车道，R 恢复。底栏和键盘可查看输入。0 米是预期的开发起点。请补齐 src/rules.ts 的 step 与 src/main.ts 的比赛交互。src/course.ts 提供接口和数据，mesh.ts、forest.ts、truck.ts、scene.ts 提供原创几何与渲染。build 复制本地引擎和许可证到 dist，修改代码后重新构建。

原创部分按随附 MIT 许可开放，允许训练、评测和改写。依赖按本工程锁文件安装，PlayCanvas 2.5.0 采用 MIT，@types/webxr 0.5.24 采用 MIT，@webgpu/types 0.1.74 采用 BSD-3-Clause，TypeScript 5.8.3 采用 Apache-2.0。安装后各 npm 包根目录附原许可，分发时保留适用声明。
