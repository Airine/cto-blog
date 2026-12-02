# 一口闰心的 CTO 博客

React + Vite + Tailwind CSS + shadcn/ui + HashRouter

## 在线地址

[cto.singularity-x.ai](https://cto.singularity-x.ai)

## 功能特性

- 13 篇博客文章（技术/创业/媒体分类）
- 划线评论（本地存储）
- Giscus 评论系统（GitHub Discussions）
- 分享/复制链接
- 搜索 + 分类筛选
- 代码语法高亮
- 响应式设计

## 快速开始

开发和 CI 均使用 Node.js 24。克隆仓库后，按锁文件安装依赖并启动开发服务器。

```bash
git clone https://github.com/Airine/cto-blog.git
cd cto-blog
npm ci
npm run dev
```

头像和文章配图随仓库提交，Vite 构建时会把 `public/` 下的文件复制到 `dist/`。

## 项目结构

```
src/
  components/     # UI 组件 + 业务组件
    ui/           # shadcn/ui 组件
    Navbar.tsx    # 导航栏
    Footer.tsx    # 页脚
    ShareBar.tsx  # 分享按钮
    TextSelectionToolbar.tsx  # 选中文本工具栏
    HighlightLayer.tsx        # 划线高亮层
    HighlightComments.tsx     # 划线评论弹窗
    GiscusComments.tsx        # Giscus 评论
    CodeBlock.tsx             # 代码语法高亮
  pages/          # 页面
    Home.tsx
    BlogList.tsx
    BlogPost.tsx
    About.tsx
    Products.tsx
    ProductDetail.tsx
  content/        # 博客文章内容
    posts/        # 13 篇文章
    products/     # 4 个产品描述
  lib/            # 工具函数
    content.ts    # 文章元数据
    products.ts   # 产品元数据
    utils.ts      # 通用工具
public/
  avatar.jpg      # 头像
  images/posts/   # 文章配图
```

## 添加新文章

1. 在 `src/content/posts/` 创建新的 `.tsx` 文件
2. 在 `src/content/index.ts` 导入并注册
3. 在 `src/lib/content.ts` 添加文章元数据

## 部署

博客通过 Cloudflare Workers 托管静态文件。提交面向 `main` 的拉取请求时，GitHub Actions 会安装依赖并构建。合并到 `main` 后，工作流会从合并后的版本重新构建，用 Wrangler 发布 `dist/`，再检查线上首页是否与本次构建一致。直接推送到 `main` 也会触发发布。[查看发布记录](https://github.com/Airine/cto-blog/actions/workflows/deploy.yml)

仓库管理员可在 GitHub 的 **Settings → Secrets and variables → Actions** 中维护部署配置。

- 在 **Variables** 中设置 `CLOUDFLARE_ACCOUNT_ID`，填写托管站点的 Cloudflare 账号 ID。
- 在 **Secrets** 中设置 `CLOUDFLARE_API_TOKEN`，使用有权向该账号发布 Worker、管理站点自定义域名的 API 令牌。

需要从本地发布时，在仓库目录运行以下命令。Wrangler 登录时请选择托管 `singularity-x.ai` 的 Cloudflare 账号。

```bash
npm ci
npx wrangler login
npm run build
npm run deploy
```

## 技术栈

- React 19 + TypeScript
- Vite
- Tailwind CSS + shadcn/ui
- react-router (HashRouter)
- react-syntax-highlighter (代码高亮)
- Giscus (评论系统)
