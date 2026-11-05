# 第10周工程化改造执行约束

来源：用户在提供第10周报告模板后要求“直接帮我完成”。以下结构化约束由 Codex 根据模板与原有工程整理，并在本次改造中执行，不是用户逐字输入的 Prompt。

## 背景与目标

将第9周 TypeScript Todo 项目整理为 V3.0 的真实 Vite 工程。保留页面外观、业务契约及已有47条单元测试。

## 输入与基线

- 原工程：第9周实验报告/todo-ts。
- 先运行原工程的 npm test，保留真实基线，再检查新工程的 ESLint 诊断。
- 新工程位于第10周实验报告/todo-v3，原工程不改动。

## 必须遵守的约束

1. 不改业务行为。保留文本 trim、1至200个 UTF-16 代码单元校验、合法 ID 校验、重复 ID 过滤、编辑取消、存储异常提示与 textContent 安全渲染。
2. 不使用 eslint-disable、as any、@ts-ignore 或 @ts-nocheck 绕过检查；不调低规则严格程度，不提高 complexity 10 与 max-depth 3 的阈值。
3. 不删校验、不删除或跳过原测试，不把业务代码挪到 src 以外，也不增加忽略业务文件的配置。
4. 保留已完成和未完成之间的双向切换；模板中“已完成不能再次切换”只是示例，不是本项目的业务规则。
5. package.json 固定 build 为 tsc --noEmit && vite build，test 为 vitest run；tsconfig.json 保持 strict: true。
6. 使用 .eslintrc.cjs，配置 complexity: 10、max-depth: 3 和 @typescript-eslint/no-explicit-any: error；最终 0 error、warning 不超过3条。

## 输出与验收

- 拆分过于复杂的列表事件处理，逐项解释保留的判断，保留修改前后的 diff。
- 实际运行 ESLint、Prettier、Vitest、生产构建，以及浏览器中的添加、切换、筛选、编辑、删除、刷新恢复和异常存储验证。
- 报告只使用实际运行结果，清楚区分 AI 执行与本人完成，不虚构个人操作、审核结论或用户逐字 Prompt。
