# Vellum

<p align="center">
  <a href="README.md">简体中文</a> · <a href="README.en.md">English</a>
</p>

Vellum is a bilingual [Hugo](https://gohugo.io/) starter for personal sites, blogs and academic profiles. It includes a complete site with full-text search, light and dark themes, and Chinese and English editions.

Try full-text search in the [live demo](https://hannkev.github.io/vellum-theme/en/) or compare the rendered examples with their Markdown source.

![Vellum desktop home page with a sailboat on a coastal bay](docs/images/home-en.png)

| Full-text search | Charts and tables | Academic profile |
| :---: | :---: | :---: |
| ![Full-text search on mobile](docs/images/search-en.png) | ![Charts and tables on mobile](docs/images/figures-en.png) | ![Academic profile on mobile](docs/images/academic-en.png) |

## Quick start

[Install Hugo Extended](https://gohugo.io/installation/) (tested with 0.163.3), download or clone this repository and run the following command from its root. No separate Hugo project or frontend dependencies are required.

~~~sh
hugo server --bind 127.0.0.1 --disableFastRender
~~~

Open the URL printed by Hugo. Search and category filters fetch data over HTTP, so use the server to preview the site.

## Customization

- **Site identity.** Set `baseURL` in [hugo.toml](hugo.toml) and edit the brand, names and contact details under `[params]`. Set the home page titles in [English](content/en/_index.md) and [Chinese](content/zh/_index.md).
- **Profile.** Edit `tagline`, `about` and `projects` in the [English](data/profile/en.json) and [Chinese](data/profile/zh.json) profiles. Project links accept paths relative to the language home page or full HTTPS URLs.
- **Academic profile.** Edit `education`, `interests` and `projects` in [English](content/en/academic.md) and [Chinese](content/zh/academic.md). Omit `teaching` to hide that section.
- **Images and CV.** Place images in [static/images/](static/images). Set `wallpaper` and `photo` to paths starting with `images/`. The portrait falls back to `initials`. Add `static/files/cv.pdf` to enable the CV download.

Replace the sample content and any links to it before publishing. Everything under `static/` is public.

## Writing

Give each post its own directory. For example, create `content/en/posts/hello/index.md` with JSON front matter, a blank line and a Markdown body.

~~~markdown
{
  "title": "My first post",
  "date": "2026-03-06T09:30:00+08:00",
  "category": "journal",
  "description": "A short summary for the home page, search and RSS."
}

Start writing here.
~~~

- **Translations.** Place the Chinese edition at `content/zh/posts/hello/index.md`. Matching relative paths pair translations. Posts can also appear in one language only.
- **Categories.** Add the same key to `categories` in the [English](data/profile/en.json) and [Chinese](data/profile/zh.json) profiles, for example `"travel": "Travel"` and `"travel": "旅行"`. Set `"category": "travel"` on the post. The home page, archive and search menu only show categories with posts in the current language.
- **Category order.** Set `categoryOrder` under `[params]` in [hugo.toml](hugo.toml). Unlisted categories follow in alphabetical order by key.
- **Publishing.** Posts appear newest first by `date`. Use `"draft": true` and preview with `hugo server -D`. Set `"sample": true` to publish a sample without including it in RSS.
- **Series.** Create `series/<slug>.md` under the language directory. Set each post’s `collection` to that slug and number the posts with `part`, starting at 1.
- **Formatting.** Place images beside `index.md` and reference them by filename. Set `"numberEquations": true` to number display equations.

## Architecture

Hugo builds static HTML from Markdown, profile data and Go templates. It highlights code and typesets equations at build time, retaining MathML for assistive technology. Only articles with math load the local KaTeX styles and fonts. Each language has a [search index](layouts/home.json) and an [RSS feed](layouts/home.rss.xml). [Vanilla JavaScript](assets/js/site.js) handles search, filtering and reading position in the browser.

~~~text
vellum-theme/
├── .github/workflows/   # Pages deployment for the demo
├── hugo.toml            # Site settings and language definitions
├── content/
│   ├── zh/              # Chinese pages, posts and series
│   └── en/              # English pages, posts and series
├── data/profile/        # Localized bios, affiliations, projects and category labels
├── layouts/             # Page templates, feeds and search indexes
│   ├── _markup/         # Image, table and math render hooks
│   └── _partials/       # Shared components
├── assets/              # Styles, scripts and KaTeX math fonts
├── static/              # Public images and attachments
├── docs/images/         # README screenshots only
├── tools/sync.mjs       # Optional theme sync utility
└── LICENSE              # MIT license
~~~

## Publishing

**GitHub Pages.** Select **GitHub Actions** under **Settings → Pages → Source**. The [workflow](.github/workflows/pages.yml) runs on pushes to `main` or manually from Actions. It reads the Pages URL, including the project path.

**Other static hosts.** Set `baseURL` to the full HTTPS URL with a trailing slash. Build into an empty output directory and publish the contents of `public/`.

~~~sh
hugo --environment production --panicOnWarning --minify
~~~

### Optional settings

- **Comments.** Enable Discussions on a public repository and install [giscus](https://giscus.app/). Copy `repo`, `repoID`, `category` and `categoryID` into `[params.giscus]` and set `enabled = true`. Comments appear only in production builds. Matching post directory names share a discussion. Set `discussionKey` to choose a thread or `"comments": false` to disable comments for a post.
- **Author and source links.** Under `[params]`, set `authorHome` to show the author’s site in the top right of the header and `sourceRepo` to show the source repository on the home page cover. Both links also appear in the footer. The English edition appends `/en/` to the author’s URL. Both settings default to empty. Only the official demo fills them in automatically at build time.
- **Theme sync.** From the template root, run `node tools/sync.mjs ../my-site` with the destination site’s path. Review the differences, then add `--apply` to copy new or changed files from the template’s `assets/` and `layouts/`. Matching files are overwritten. Destination-only files, configuration and content are preserved.

## License

Vellum uses the [MIT License](LICENSE). Retain the copyright and license notices when redistributing the template or a substantial part of it. The bundled [KaTeX stylesheet and fonts](assets/katex/LICENSE.txt) use the MIT License and SIL OFL 1.1, respectively.

Created by [Du Han](https://hannkev.github.io/en/)
