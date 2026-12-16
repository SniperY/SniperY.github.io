# Zhaotong Yang

个人主页，使用 Astro、TypeScript、React 和 Tailwind CSS。山景由构建时生成的 SVG 曲线绘制，无需外部图床。

## 本地开发

使用 Node.js 22.12+ 和 npm，在项目根目录运行 `npm install` 和 `npm run dev`。执行 `npm run build` 后可用 `npm run preview` 检查静态站点。

## 更新主页

- 个人介绍、GitHub 和可选邮箱在 `src/data/profile.ts`，邮箱留空时隐藏。
- 教育及工作记录在 `src/data/experience.ts`，项目卡片在 `src/data/projects.ts`。
- 主题与布局见 `src/styles/main.css`。博客目录预留，尚未生成文章页面。

## 发布

在仓库 Settings → Pages → Build and deployment 中选择 GitHub Actions。推送到 main 或手动运行 Publish homepage 工作流，成功后访问 https://snipery.github.io/ 。如需手动添加工作流，文件路径为 `.github/workflows/deploy.yml`。
