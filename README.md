# Cinema Academy｜世界电影史

面向零基础学习者的世界电影史与电影艺术自学 PWA 平台。将**历史维度（什么时候）**、**地域维度（在哪里）**与**艺术维度（如何表达）**融合为一体，纯前端静态架构、离线可用、数据全存本机 IndexedDB。

---

## 一、核心内容与资料完整度

| 模块 | 收录规模 | 说明 |
| --- | --- | --- |
| 世界电影史课程 | **20 章** | 从史前光学到电影艺术未来，含交互时间轴与年代筛选 |
| 电影类型百科 | **29 类** | 明确区分传统叙事类型、美学范畴、产业形态与媒介形式 |
| 电影运动与流派 | **18 流派** | 配可交互 SVG 流派影响关系图谱 |
| 世界电影国别史 | **17 国/地区** | 配可交互 SVG 世界电影坐标地图 |
| 韩国电影与韩剧专题 | **独立大型专题** | 电影史、韩剧史、13 组核心影人、16 部经典深度剖析（默认折叠剧透） |
| 世界导演档案馆 | **133 位导演** | 支持国家、年代、风格、收藏多维筛选 |
| 经典影视数据库 | **312 部作品** | 电影（294）与剧集（18）分馆管理，海报墙/编年列表切换，默认防剧透 |
| 电影艺术语言课 | **34 讲** | 摄影、剪辑、视觉、声音、叙事五大类，配原创 SVG 原理图 |
| 当代影视工业课 | **18 讲** | 标明资料整理日期（`2026-12`），不伪装实时资讯 |
| 四阶系统课程 | **24 节** | 零基础入门 / 初级 / 中级 / 进阶，每节均含 8 项完整结构 |
| 三维知识地图 | **时间 × 地域 × 艺术** | 实时点亮个人已看作品与流派学习进度 |

---

## 二、Windows 本地开发运行说明

前置环境：Node.js 20+（推荐 22 LTS）与 npm。

```powershell
# 1. 进入项目目录
cd C:\Users\1\.gemini\antigravity\scratch\cinema-academy

# 2. 安装依赖
npm install

# 3. 启动本地开发服务器（热更新）
npm run dev

# 4. 本地生产构建与预览（体验完整 PWA 离线缓存）
npm run build
npm run preview
```

运行全套自动质检（类型检查 + 完整性测试 + 生产构建 + 验收烟雾测试）：

```bash
bash scripts/check.sh
```

> Windows 下请使用 Git Bash（如 `"C:\Program Files\Git\bin\bash.exe" scripts/check.sh`）执行。

---

## 三、GitHub Pages 部署说明

本项目默认使用 `HashRouter` 与相对基础路径 `VITE_BASE_PATH="./"`，确保部署在 `https://<username>.github.io/<repo-name>/` 子目录时所有路由刷新、静态资源、图标与 Service Worker 均不会 404。

1. 在 GitHub 新建仓库并推送源码至 `main` 分支：
   ```bash
   git init -b main
   git add .
   git commit -m "feat: initial Cinema Academy PWA"
   git remote add origin https://github.com/<你的用户名>/<仓库名>.git
   git push -u origin main
   ```
2. 进入仓库 **Settings → Pages → Build and deployment → Source**，选择 **GitHub Actions**。
3. 仓库已内置 [.github/workflows/deploy-pages.yml](.github/workflows/deploy-pages.yml)，每次推送到 `main` 分支或手动触发 `workflow_dispatch` 将自动构建并发布到 GitHub Pages。

---

## 四、PWA 安装与离线使用说明

- **iPhone / iPad（Safari）**：打开部署后的页面 → 点击底部「分享」按钮 → 选择「添加到主屏幕」→ 自动适配刘海屏与 Dynamic Island 安全区域，离线可随时阅读全部课程。
- **Android（Chrome / Edge）**：打开页面后点击顶部「安装应用」按钮或浏览器菜单「安装应用 / 添加到主屏幕」。
- **Windows / macOS（Chrome / Edge）**：点击地址栏右侧「安装」图标即可作为独立桌面应用运行。

---

## 五、内容扩充与维护说明

所有内容均以强类型 TypeScript 结构化存放在 `src/data/`，并通过 `tests/data/integrity.test.ts` 自动检查全局 ID 唯一性与跨模块关联有效性：

- **新增电影或剧集**：在 `src/data/worksExtra.ts`（或按年代对应的 `works*.ts`）中使用 `F(...)`（电影）或 `T(...)`（电视剧）添加条目，遵循唯一 ID（`work-...`）即可自动纳入片库、海报墙、全站搜索与三维知识地图。
- **新增导演档案**：在 `src/data/directors*.ts` 中使用 `D(...)` 添加（ID 前缀 `dir-...`）。
- **更新当代影视工业资料**：编辑 `src/data/industryLessons.ts` 并同步更新顶部的 `INDUSTRY_COMPILED_DATE`。
- 每次扩充内容后运行 `bash scripts/check.sh`，若存在拼错的关联 ID 测试会立即定位报错。

---

## 六、数据备份与恢复说明

本平台无需注册登录，所有观影状态、评分、观影日期、个人影评、收藏、课程完成记录与学习笔记均保存在浏览器本地 `IndexedDB`（库名 `cinema-academy-db`）。

1. **导出备份**：进入「个人观影与学习中心 → 数据导出与导入」，点击「导出完整 JSON 备份」，下载 `cinema-academy-backup-YYYY-MM-DD.json`。
2. **导入恢复**：在新设备或重装浏览器后，选择导出的 JSON 文件：
   - **合并模式（推荐）**：保留当前设备已有记录并合并导入数据。
   - **覆盖模式**：将当前设备完整还原为备份快照状态。

---

## 七、版权与资料伦理声明

- 所有课程讲解、历史综述与作品分析均为原创中文教学内容，附权威电影史著作、电影资料馆及影展官方参考来源。
- 不提供任何盗版播放或下载链接，不编造票房、评分与未证实语录。
- 所有海报与原理图均为本项目原创生成的 SVG 档案排版封面与教学示意图，零外部失效图床依赖。
