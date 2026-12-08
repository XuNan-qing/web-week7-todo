# Web 编程课程实验

最新的第14周 V4.0 在第13周 React Router Todo 项目上抽离 useTodos，新增独立内存演示页，并完成渲染观察与优化。较早周次继续保留。

## 第14周材料

- [项目源码和运行说明](第14周实验报告/todo-v4/使用说明.md)
- [AI协作日志](第14周实验报告/%5B徐楠%5D%5B2024150218%5DAI协作日志W14.docx)
- [完整提交包](第14周实验报告/第14周实验提交包.zip)
- [真实截图](第14周实验报告/截图/)
- [实测记录](第14周实验报告/验证记录/)

```sh
git clone https://github.com/XuNan-qing/web-week7-todo.git
cd web-week7-todo
cd "第14周实验报告/todo-v4"
npm ci
npm run dev
```

`npm run check`执行ESLint、Prettier、64项测试和生产构建；构建后用`npm run preview`预览。生产浏览器11项检查通过。`/`为首页，`/todos`为持久化待办页，`/archive`为纯内存独立状态演示，其余路径404。静态托管需要配置深层路径回退。

两页分别调用Hook不会自动共享状态。TodoPage维持原持久化，ArchivePage离开即重置。本周保留各页独立方案，不增加共享Todo Context。

开发模式3条任务、连续5次按键，关键词输入的TodoItem日志从30条减少到0条；原新建任务框前后均为0。保留StrictMode并排除首次挂载，不把日志数量解释为DOM提交数或速度结果。

锁定的历史依赖在npm ci中报告19项审计告警，详细原始输出见验证记录。报告中提问前的个人判断由技术整理稿给出，需本人核对。

## 第13周及更早材料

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
