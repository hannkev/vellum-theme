# Vellum

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.en.md">English</a>
</p>

Vellum 是一套用于个人网站、博客和学术主页的双语 [Hugo](https://gohugo.io/) 模板。仓库包含可独立运行的完整站点，支持全文搜索、明暗模式和中英文切换。

打开[在线演示](https://hannkev.github.io/vellum-theme/)，试用全文搜索，或对照排版效果查看 Markdown 写法。

![Vellum 桌面首页，海湾帆船封面与双语导航](docs/images/home-zh.png)

| 全文搜索 | 图表排版 | 学术主页 |
| :---: | :---: | :---: |
| ![全文搜索手机版](docs/images/search-zh.png) | ![图表排版手机版](docs/images/figures-zh.png) | ![学术主页手机版](docs/images/academic-zh.png) |

## 快速开始

[安装 Hugo Extended](https://gohugo.io/installation/)（已验证 0.163.3），下载或克隆本仓库，在根目录运行以下命令。无需另建 Hugo 站点或安装前端依赖。

~~~sh
hugo server --bind 127.0.0.1 --disableFastRender
~~~

打开终端显示的地址。搜索和分类筛选通过 HTTP 加载数据，直接打开 HTML 文件会影响这些功能。

## 站点定制

- **站点信息**　在 [hugo.toml](hugo.toml) 中设置 `baseURL`，并在 `[params]` 下修改品牌、姓名和联系方式。首页标题分别在[中文版](content/zh/_index.md)和[英文版](content/en/_index.md)中设置。
- **个人资料**　在[中文资料](data/profile/zh.json)和[英文资料](data/profile/en.json)中编辑封面短句 `tagline`、个人简介 `about` 和项目列表 `projects`。项目链接可使用相对当前语言首页的路径或完整的 HTTPS 地址。
- **学术主页**　在[中文版](content/zh/academic.md)和[英文版](content/en/academic.md)中填写 `education`、`interests` 和 `projects`。省略 `teaching` 即可隐藏教学栏目。
- **图片与简历**　将图片放在 [static/images/](static/images)，`wallpaper` 和 `photo` 的路径从 `images/` 开始。未设置头像时显示 `initials`。添加 `static/files/cv.pdf` 后即可下载简历。

发布前替换示例内容及指向它们的链接。`static/` 下的文件都会公开。

## 写作

每篇文章使用独立目录。以 `content/zh/posts/hello/index.md` 为例，文件开头是 JSON 格式的文章信息，空一行后写 Markdown 正文。

~~~markdown
{
  "title": "第一篇文章",
  "date": "2026-03-06T09:30:00+08:00",
  "category": "journal",
  "description": "用于首页、搜索和 RSS 的简短导语。"
}

从这里开始写正文。
~~~

- **翻译**　英文版放在 `content/en/posts/hello/index.md`。相同的相对路径用于配对译文。单语文章也可独立发布。
- **分类**　在[中文资料](data/profile/zh.json)和[英文资料](data/profile/en.json)的 `categories` 中用相同的键添加名称，例如 `"travel": "旅行"` 和 `"travel": "Travel"`。文章填写 `"category": "travel"`。首页、文章列表和搜索菜单只显示当前语言下有文章的分类。
- **分类顺序**　在 [hugo.toml](hugo.toml) 的 `[params]` 下调整 `categoryOrder`。未列出的分类按键名字母顺序追加到末尾。
- **发布**　文章按 `date` 倒序排列。`"draft": true` 将文章标记为草稿，运行 `hugo server -D` 预览。`"sample": true` 会公开文章并将其排除在 RSS 之外。
- **专题**　在对应语言下创建 `series/<slug>.md`，将文章的 `collection` 设为该 `slug`，用从 1 开始的 `part` 指定阅读顺序。
- **排版**　随文图片与 `index.md` 放在一起，按文件名引用。设置 `"numberEquations": true` 可为独立公式自动编号。

## 实现架构

Hugo 将 Markdown、个人资料和 Go 模板编译为静态 HTML，在构建时完成代码高亮和公式排版。公式保留 MathML 供辅助技术读取，只有含公式的文章才加载本地 KaTeX 样式和字体。每种语言单独生成[搜索索引](layouts/home.json)和 [RSS](layouts/home.rss.xml)。[原生 JavaScript](assets/js/site.js) 在浏览器中完成搜索、筛选和阅读位置恢复。

~~~text
vellum-theme/
├── .github/workflows/   # 演示站 Pages 发布流程
├── hugo.toml            # 站点配置和语言定义
├── content/
│   ├── zh/              # 中文页面、文章和专题
│   └── en/              # 英文页面、文章和专题
├── data/profile/        # 双语简介、学校、项目和分类名称
├── layouts/             # 页面模板、订阅源和搜索索引
│   ├── _markup/         # 图片、表格与公式渲染钩子
│   └── _partials/       # 复用组件
├── assets/              # 样式、脚本和 KaTeX 数学字体
├── static/              # 公开图片和附件
├── docs/images/         # README 预览图
├── tools/sync.mjs       # 可选的主题同步工具
└── LICENSE              # MIT 许可证
~~~

## 构建与发布

**GitHub Pages**　在仓库的 **Settings → Pages → Source** 中选择 **GitHub Actions**。[发布工作流](.github/workflows/pages.yml)在推送至 `main` 时运行，自动读取 Pages 地址及项目子路径。也可以从 Actions 手动触发。

**其他静态托管服务**　将 `baseURL` 设为完整的 HTTPS 地址，保留末尾的斜杠。使用空的输出目录构建，将 `public/` 内的文件发布到托管服务。

~~~sh
hugo --environment production --panicOnWarning --minify
~~~

### 可选配置

- **评论**　在公开仓库启用 Discussions 并安装 [giscus](https://giscus.app/zh-CN)。将生成的 `repo`、`repoID`、`category` 和 `categoryID` 填入 `[params.giscus]`，设置 `enabled = true`。评论仅在生产构建中显示。同名文章目录共用讨论，可用 `discussionKey` 指定讨论，或用 `"comments": false` 关闭单篇评论。
- **主页与源码链接**　在 `[params]` 下设置 `authorHome`，可在顶部导航右侧和页脚显示作者主页。设置 `sourceRepo`，可在首页封面和页脚显示源码仓库链接。英文版会在主页地址后追加 `/en/`。两项默认留空，仅官方演示站在构建时自动填入。
- **主题同步**　在模板根目录运行 `node tools/sync.mjs ../my-site`，将路径换成目标站点目录。核对差异后追加 `--apply`，只从模板复制 `assets/` 和 `layouts/` 中新增或修改的文件。目标同名文件会被覆盖，目标独有文件保留。站点配置和内容分别维护。

## 许可

Vellum 采用 [MIT 许可证](LICENSE)。分发模板或其中的主要部分时，请保留版权声明和许可声明。随附的 [KaTeX 样式和字体](assets/katex/LICENSE.txt)分别采用 MIT 和 SIL OFL 1.1 许可。

作者 · [杜涵](https://hannkev.github.io/)
