# 知鹿 Zideer 官方网站

面向 6–12 岁孩子、家长和小学老师的双语儿童科普与故事网站。品牌主张：**让好奇心带路，让知识伴成长 / Let Curiosity Lead, Let Knowledge Grow.**

网站包含首页、科普探索、知鹿故事、关于知鹿、隐私说明和 404 页面；中文位于根路径，英文位于 `/en/`。所有文章、故事和“今日好奇”问题均提供中英文版本，并包含来源说明。站点默认不收集儿童个人信息，不要求提交姓名、学校、电话、住址或位置。

## 真实运行截图

以下截图均由本地运行中的网站实际截取（非设计效果图）。

| 首页（桌面） | 首页（手机） |
| --- | --- |
| ![首页桌面截图](docs/screenshots/home-desktop.png) | ![首页手机截图](docs/screenshots/home-mobile.png) |

| 英文首页 | 科普文章 |
| --- | --- |
| ![英文首页截图](docs/screenshots/home-en-desktop.png) | ![科普文章截图](docs/screenshots/science-article.png) |

| 理解小测 | 故事页（手机） | 404 页面 |
| --- | --- | --- |
| ![理解小测截图](docs/screenshots/science-quiz.png) | ![故事手机截图](docs/screenshots/story-mobile.png) | ![404 页面截图](docs/screenshots/404-desktop.png) |

更多截图（响应式断点、移动菜单、隐私页等）位于 [`docs/screenshots/`](docs/screenshots/)。

## 1. 项目简介

知鹿是一个轻量、可长期扩展的静态网站：

- **双语**：中文在 `/`，英文在 `/en/`；导航栏可手动切换，并记住上次选择。
- **内容**：7 个主题入口（5 个已上线、2 个标注“即将探索”）、5 篇完整科普文章、5 个原创故事、6 个“今日好奇”问题。
- **交互**：每日好奇轮换、带解析的理解小测、阅读进度、移动端菜单、原生 `<details>` 折叠内容；滚动显现与视差、鼠标点击粒子，精细指针设备上使用魔法棒光标（均遵循 `prefers-reduced-motion`）。
- **可访问性**：键盘操作、清晰焦点、`prefers-reduced-motion`、移动端正文不小于 16px、触控目标不小于 44×44px。
- **部署**：零运行时依赖，构建结果直接由 GitHub Pages 托管；目标自定义域名为 `www.zideer.net`（DNS 与 HTTPS 需按第 7–9 节手动配置）。

## 2. 技术栈

- **Node.js 18+**（仅用于构建和本地预览）
- 原生 **ES Modules**：数据文件 + 模板函数生成 HTML
- 原生 **HTML / CSS / JavaScript**，无前端框架、无打包器、无第三方运行时依赖
- 构建脚本：[`build.mjs`](build.mjs)
- 本地静态服务器：[`serve.mjs`](serve.mjs)
- 样式：[`assets/css/site.css`](assets/css/site.css)
- 浏览器交互：[`assets/js/site.js`](assets/js/site.js)

> 页面是构建时生成的静态 HTML，已提交到仓库根目录。不要直接手改生成的 `index.html`、`en/`、`science/` 等文件；请修改 `src/` 后重新构建。

## 3. 目录结构

```text
.
├─ build.mjs                 # 构建入口：生成全部 HTML、sitemap、robots、CNAME
├─ serve.mjs                 # 本地预览服务器（含 404 回退）
├─ package.json              # 仅含 build / serve 脚本
├─ src/
│  ├─ data/
│  │  ├─ site.js             # 品牌信息、界面文案、页脚文案
│  │  ├─ themes.js           # 7 个主题及上线状态
│  │  ├─ science.js          # 科普文章（中英双语 + 小测 + 来源）
│  │  ├─ stories.js          # 原创故事（中英双语 + 知识说明 + 思考题）
│  │  └─ curiosity.js        # “今日好奇”问题（中英双语）
│  └─ render/
│     ├─ layout.js           # 页面骨架、导航、页脚、SEO、语言切换
│     ├─ components.js       # 卡片、文章、故事等组件
│     ├─ art.js              # 内联界面图标与插画图片引用
│     ├─ helpers.js          # 路径、转义、语言链接
│     └─ pages/              # 各页面模板
├─ assets/
│  ├─ css/site.css
│  ├─ js/site.js
│  ├─ brand/                 # 关于页完整品牌标志
│  └─ img/                   # 吉祥物、favicon、OG 图与 AI 卡通插画（illustrations/）
├─ docs/screenshots/         # 真实运行截图
├─ scripts/qa-visual.mjs     # 真实浏览器 QA 脚本（可选，需本地 Chrome 调试端口）
├─ index.html                # 以下均为构建产物
├─ explore.html
├─ stories.html
├─ about.html
├─ privacy.html
├─ 404.html
├─ en/
├─ science/  stories/  curiosity/
├─ sitemap.xml
├─ robots.txt
├─ CNAME
└─ .nojekyll
```

## 4. 本地运行方法

需要 Node.js 18 或更高版本，无需 `npm install`（项目没有第三方依赖）。

```bash
# 生成全部静态页面
npm run build

# 启动本地预览（默认 http://127.0.0.1:4173）
npm run serve
```

也可以直接运行：

```bash
node build.mjs
node serve.mjs
```

修改 `src/` 或 `assets/` 后，重新执行 `npm run build`，再刷新浏览器。`serve.mjs` 设置了 `Cache-Control: no-store`，便于本地调试。它只用于本地预览，GitHub Pages 不需要它。

构建成功后会输出：

```text
Built 43 HTML pages
Sitemap URLs: 42
CNAME: www.zideer.net
```

## 5. GitHub 仓库配置

1. 在 GitHub 创建仓库，仓库名必须是 **`zideer.github.io`**（GitHub 用户站点的固定命名）。
2. 将本项目推送到默认分支 **`main`**：

   ```bash
   git remote add origin https://github.com/zideer/zideer.github.io.git
   git add .
   git commit -m "Build Zideer website"
   git push -u origin main
   ```

3. 确认仓库根目录包含 `index.html`、`CNAME`、`.nojekyll`。这些文件由 `npm run build` 生成。
4. GitHub Pages 对公开仓库免费；如果仓库是私有的，需要符合 GitHub 当前套餐的 Pages 权限。

## 6. GitHub Pages 开启方法

在 GitHub 仓库页面操作：

1. 打开 **Settings → Pages**。
2. 在 **Build and deployment** 中选择 **Deploy from a branch**。
3. Branch 选择 **`main`**，目录选择 **`/ (root)`**，保存。
4. 等待 Actions/Pages 完成部署，先访问 `https://zideer.github.io/` 检查站点。
5. 本项目使用绝对根路径（`/assets/...`），并带有根目录 `404.html`，因此 GitHub Pages 的 404 回退和深层链接可以直接工作。

如果使用自定义域名，请继续阅读第 7、8 节。

## 7. 自定义域名配置

在 DNS 生效前，不要声称自定义域名已经可用。

1. 先完成第 8 节的 DNS 配置。
2. 在 GitHub **Settings → Pages → Custom domain** 中填写 **`www.zideer.net`**，保存。
3. 仓库根目录的 `CNAME` 文件内容必须严格为：

   ```text
   www.zideer.net
   ```

   不要添加协议头、注释、空行或其他文字。`build.mjs` 会自动写入该文件；手工修改后再次构建会被覆盖，因此请改构建脚本而不是只改生成文件。
4. 等待 GitHub 的 DNS 检查通过。DNS 检查可能需要几分钟到数小时。
5. 用以下命令确认解析指向 GitHub Pages：

   ```bash
   nslookup www.zideer.net
   curl -I http://www.zideer.net/
   ```

> `www.zideer.net` 是本站配置的主域名。`zideer.net`（不带 www）不会自动生效；如需支持，请按第 8 节单独配置根域名解析或跳转。

## 8. DNS CNAME 配置

DNS 记录需要在**域名服务商**（例如阿里云、腾讯云、Cloudflare、GoDaddy 等）的控制台手动添加。AI 无法代替你修改 DNS，也无法在未生效时确认成功。

### 8.1 推荐：配置 www 的 CNAME

在 `zideer.net` 的 DNS 设置中添加：

| 类型 | 主机记录 | 记录值 | TTL |
| --- | --- | --- | --- |
| CNAME | `www` | `zideer.github.io` | 默认（或 600） |

- 主机记录只填 `www`，不要填完整域名。
- 记录值只填 `zideer.github.io`，不要加 `https://` 或路径。
- 如果服务商要求 CNAME 目标以点结尾，可填写 `zideer.github.io.`。
- 不要在同一主机记录上同时保留旧的 A 记录或冲突的 CNAME。

### 8.2 可选：支持根域名 `zideer.net`

如果希望不带 www 也能访问，有两种常见方案，任选其一：

1. **域名服务商 URL 转发**：把 `zideer.net` 转发到 `https://www.zideer.net`（推荐，避免维护多条 A 记录）。
2. **GitHub Pages A 记录**：为 `@` 添加以下四条记录（GitHub 官方地址）：

   ```text
   185.199.108.153
   185.199.109.153
   185.199.110.153
   185.199.111.153
   ```

   同时在 Pages 设置中把自定义域名保持为 `www.zideer.net`，并通过服务商转发或额外配置把根域名引到 www，避免两个地址产生重复内容。

DNS 修改后，等待 TTL 过期，再检查：

```bash
nslookup www.zideer.net
nslookup zideer.net
```

在 DNS 尚未生效时，GitHub Pages 的 Custom domain 可能显示 “DNS check unsuccessful”，这是正常现象，不要反复删除重加记录。

## 9. HTTPS 启用方法

HTTPS 必须在 DNS 生效且 GitHub Pages 识别自定义域名之后启用：

1. 确认 `https://zideer.github.io/` 可访问，且第 8 节的 CNAME 已生效。
2. 在 **Settings → Pages** 中确认 Custom domain 为 `www.zideer.net`，DNS 检查通过。
3. 等待 GitHub 为 `www.zideer.net` 签发证书（可能需要几分钟到 24 小时）。
4. 证书可用后，勾选 **Enforce HTTPS**。
5. 用浏览器访问 `https://www.zideer.net/`，确认地址栏为安全连接，并检查文章页、`/en/` 和 404 页面。

> 当前仓库只包含站点代码、`CNAME` 和部署配置；DNS 与 HTTPS 需要在域名服务商和 GitHub 中完成。本文档不表示这些操作已经由代码自动完成。

## 10. 如何替换 Logo 和吉祥物

原始品牌图保留在仓库根目录：[`zideer-logo.png`](zideer-logo.png)。网站使用由它裁切/压缩得到的以下文件：

| 用途 | 文件 |
| --- | --- |
| 关于页品牌标志（完整字标） | `assets/brand/zideer-logo.png` |
| 页头小徽标（PNG / WebP） | `assets/img/mascot-badge.png`、`assets/img/mascot-badge-200.webp` |
| 首页与关于页大图（PNG / WebP） | `assets/img/mascot-hero.png`、`assets/img/mascot-hero.webp` |
| 浏览器图标 | `assets/img/favicon.ico`、`favicon-16.png`、`favicon-32.png`、`favicon-180.png`、`favicon-512.png` |
| 社交分享图 | `assets/img/og-cover.jpg`（另保留 `og-cover.png` 源文件） |

替换步骤：

1. 用新的品牌图替换根目录 `zideer-logo.png`，并复制一份到 `assets/brand/zideer-logo.png`（关于页使用这一份）。
2. 按上表替换对应尺寸的派生文件。建议：
   - 页头徽标：正方形，至少 200×200，背景透明或与页头一致；
   - 首页大图：正方形，建议 900×900 或更大；
   - favicon：16、32、180、512 像素；
   - OG 图：1200×630。
3. 同时提供 PNG 和 WebP 时，保持文件名不变；模板会优先加载 WebP。
4. 如果新图的构图或留白不同，检查首页 `.hero-mascot`、关于页 `.mascot-frame` 的裁切效果，必要时在 `assets/css/site.css` 中调整 `object-fit` / `object-position`。
5. 重新运行 `npm run build`，清理浏览器缓存后检查页头、首页、关于页、favicon 和分享预览。

> 请不要直接拉伸或重绘小鹿形象；保持原始比例和品牌识别度。

## 11. 如何增加中英文科普文章和故事

所有内容都在 `src/data/` 中维护，构建时会自动生成页面和 sitemap，不需要手动新建 HTML 或路由。

### 11.1 新增科普文章

编辑 [`src/data/science.js`](src/data/science.js)，向 `scienceArticles` 数组添加一个对象。每篇文章需要：

- `slug`：URL 片段，使用小写英文和连字符，例如 `why-rain-smells-good`；
- `theme`：对应 `src/data/themes.js` 中的主题 `id`；
- `diagramKey`：示意图类型（复用 `src/render/art.js` 中已有的 key，或新增绘图函数）；
- `readMin`：`{ zh, en }` 阅读时长；
- `quiz`：`{ zh: { title, questions }, en: { title, questions } }`，每题包含 `q`、`options`、`answer`（从 0 开始的正确选项下标）、`explain`；
- `zh` 和 `en`：各包含 `title`、`dek`、`lead`、`goals`、`body`、`myths`、`diagram`、`activity`、`takeaways`、`extend`、`sources`。

内容要求：

- 用孩子能理解的语言解释机制，给出生活例子；
- 区分事实、类比和简化模型，说明类比的局限；
- 不编造统计数据、专家观点或实验结果；
- 来源优先使用教材、大学、研究机构、博物馆、政府机构，并在 `sources` 中写明名称和链接；
- 涉及危险实验时改为安全模拟，或明确要求成人陪同。

新增后运行 `npm run build`，会自动生成：

```text
/science/<slug>.html
/en/science/<slug>.html
```

并把它们加入 `sitemap.xml`。

### 11.2 新增故事

编辑 [`src/data/stories.js`](src/data/stories.js)，向 `stories` 数组添加对象：

- `slug`、`cover`（插图 key）、`theme`、`readMin`；
- `zh` / `en`：`title`、`dek`、`body`（字符串数组，每个元素是一个自然段）、`knowledge`（`{ title, text }` 知识说明）、`think`（思考题字符串数组）。

故事需要有完整叙事、儿童能共鸣的角色和情境，并在 `knowledge` 中说明故事背后的知识或成长主题，同时注明必要的简化。

新增后运行 `npm run build`，会自动生成：

```text
/stories/<slug>.html
/en/stories/<slug>.html
```

### 11.3 新增“今日好奇”问题

编辑 [`src/data/curiosity.js`](src/data/curiosity.js)，向 `curiosityQuestions` 数组添加对象。除 `slug`、`diagramKey`、`theme`、`readMin`、`related` 外，`zh` / `en` 各包含：

- `title`、`dek`、`lead`；
- `guess`：`{ prompt, reveal }`；
- `sections`：`[{ h, blocks: [{ p }] }]`；
- `diagramCaption`、`funFact`；
- `activity`：`{ title, text, safety }`；
- `summary`、`sources`。

首页“今日好奇”按本地日期轮换；所有问题都会服务端渲染，JavaScript 只负责显示当天的一条。新增问题后重新构建即可，首页和 `/curiosity/<slug>.html` 会自动更新。

### 11.4 上线前的检查清单

- [ ] `npm run build` 无报错，页面数量符合预期；
- [ ] 中文和英文内容都完整，专有名词大小写一致；
- [ ] 所有外部来源链接可打开，且确实支持文中表述；
- [ ] 没有编造事实、数据、专家引语或实验结果；
- [ ] 涉及实验的内容有安全提示或成人陪同说明；
- [ ] 手机宽度 390px、320px 下无横向滚动，正文不小于 16px；
- [ ] 键盘可以完成导航、语言切换、小测和折叠内容操作；
- [ ] `CNAME` 内容仍为 `www.zideer.net`；
- [ ] 部署后检查 `/`、`/en/`、任一文章页和 404 页面。

## 常见问题

**构建后页面数量不对？**
检查 `src/data/` 中数组是否有语法错误，或是否重复使用了相同的 `slug`。`build.mjs` 会为每个语言、每篇文章/故事/问题各生成一个页面。

**修改了 HTML 但刷新没变化？**
生成的 HTML 是构建产物。请修改 `src/` 或 `assets/` 后重新执行 `npm run build`。

**自定义域名显示 404？**
先确认 `CNAME` 文件只有 `www.zideer.net`，再检查 DNS 的 `www` CNAME 是否指向 `zideer.github.io`，以及 Pages 的 Custom domain 是否已保存。DNS 未生效时不要删除重加记录。

**HTTPS 选项是灰色的？**
证书尚未签发或 DNS 尚未通过检查。等待 GitHub 完成证书签发后再勾选 Enforce HTTPS。

**如何反馈内容问题？**
页脚和关于页提供 GitHub Issues 入口：`https://github.com/zideer/zideer.github.io/issues`。如果实际仓库地址不同，请先修改 `src/data/site.js` 中的 `repoIssues`。
