# Web 编程课程实验

本仓库保存 Todo 课程实验。最新的第13周 V4.0 RC 在第12周 React + TypeScript Todo 基础上接入 React Router，保留原有业务组件、主题 Context 和 localStorage 持久化。

## 第13周材料

- [项目源码和运行说明](第13周实验报告/todo-v4-rc/使用说明.md)
- [AI 协作日志](第13周实验报告/%5B徐楠%5D%5B2024150218%5DAI协作日志W13.docx)
- [完整提交包](第13周实验报告/第13周实验提交包.zip)
- [实际运行截图](第13周实验报告/截图/)
- [测试、构建和浏览器验证记录](第13周实验报告/验证记录/)

## 运行项目

```sh
git clone https://github.com/XuNan-qing/web-week7-todo.git
cd web-week7-todo
cd "第13周实验报告/todo-v4-rc"
npm ci
npm run dev
```

打开终端显示的地址。`/` 为首页，`/todos` 为待办页，其余路径显示404页面。站内导航使用 Link / NavLink，当前页面有导航状态提示。

## 检查和生产预览

```sh
npm run check
npm run preview
```

`check` 依次执行 ESLint、Prettier、61项测试和生产构建；预览读取 `dist`。也可以单独执行 `npx tsc --noEmit` 和 `npm run build`。修改代码后应重新构建，再刷新生产预览。

本次生产预览验证覆盖了三个路由、Link 切页、任务持久化、跨页主题、刷新深层路径、浏览器前进后退和窄屏显示，共10项检查通过。原始日志保留两条 React Router 依赖中的 `use client` 指令提示，构建退出码为0。

任务离开页面后通过 localStorage 恢复，主题依靠路由外层的 Provider 跨页保持；未提交输入和筛选状态不持久化，整页刷新后主题恢复亮色。静态托管时需要为 `/todos` 等路径配置到 `index.html` 的回退。

较早周次的文件继续保留在仓库中。第13周完整项目位于上面的独立目录。
