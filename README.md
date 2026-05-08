# DeepSeek-TUI + OpenClaw Tutorial

### Static multi-page tutorial site: install **DeepSeek-TUI**, connect **OpenClaw** (with CCswitch / DeepSeek models), and deploy this project on **Render** as a static site. 
### We have deployed our static web App on render.com: [DeepSeek-TUI OpenClaw Tutorial](https://deepseek-tui-openclaw-tutorial.onrender.com)
---

## Directory layout

```
deepseek-tui-openclaw-tutorial/
├── index.html              # Home: overview, cards, links to all sections
├── 404.html                # Simple not-found page (link back to home)
├── render.yaml             # Render Blueprint: static site, publish root `.`
├── README.md               # This file — repository and directory guide
├── pages/                  # Tutorial chapters (HTML)
│   ├── deepseek-tui.html   # Part 1: prerequisites, npm install, run TUI, API key
│   ├── openclaw-connect.html
│   │                       # Part 2: OpenClaw, CCswitch, DeepSeek provider, gateway/dashboard
│   ├── render-deploy.html  # Part 3: Render dashboard vs render.yaml, post-deploy checks
│   └── troubleshooting.html
│                           # Part 4: TUI start, OpenClaw timeout, Render 404 on refresh
├── styles/
│   └── main.css            # Global theme (dark layout, typography, cards, nav, buttons)
└── scripts/
    └── main.js             # Highlights active nav item from current URL path
```

---

## What each part does

| Path                | Role                                                         |
| ------------------- | ------------------------------------------------------------ |
| **index.html**      | Entry point: `<title>`, meta description, site header/nav, hero, four topic cards, footer. Loads `styles/main.css` and `scripts/main.js`. |
| **pages/*.html**    | Same chrome (header/footer/nav) as home; `../styles/main.css` and `../scripts/main.js`. Each page is one tutorial chapter with `<main class="container doc">` content. |
| **styles/main.css** | CSS variables (`--bg`, `--accent`, etc.), layout (`.container`, `.site-header`), components (`.card`, `.btn`, `.doc` for prose/code blocks). |
| **scripts/main.js** | IIFE: normalizes `window.location.pathname`, matches `.main-nav a[href]`, adds `.active` to current page link. |
| **404.html**        | Minimal standalone page for missing URLs; uses root-relative `styles/main.css`. |
| **render.yaml**     | Declares one **static** web service named `deepseek-tui-openclaw-tutorial`, trivial `buildCommand`, `staticPublishPath: .` so `index.html` at repo root is the site root. |

---

## Content flow (tutorial order)

1. **deepseek-tui.html** — Git, Node 24+, UTF-8 terminal; `npm install -g deepseek-tui`, `deepseek`, paste API key in model list.
2. **openclaw-connect.html** — CCswitch (e.g. from GitHub), `npm install -g openclaw@latest`, configure DeepSeek in CCswitch (`deepseek-v4-pro` / `deepseek-v4-flash`), `openclaw gateway run`, `openclaw dashboard`.
3. **render-deploy.html** — Push repo → Render **Static Site**, publish dir `.`, optional empty/trivial build; or rely on included `render.yaml`.
4. **troubleshooting.html** — Runtime/version, OpenClaw URL/key/curl checks, file-based links and `staticPublishPath` for Render 404 issues.

---

## Local preview

No build step. From the repository root:

- Open `index.html` in a browser, or  
- Serve the folder with any static server, for example:

```bash
npx --yes serve .
```

Then open the URL shown in the terminal (often `http://localhost:3000`).

---

## Deploy on Render

- Connect the Git repository to Render.
- Either create a **Static Site** manually (publish directory `.`) or use the included **Blueprint** via `render.yaml`.
- After deploy, verify: home loads, `pages/*.html` links work, `styles/` and `scripts/` assets load (see **render-deploy.html** checklist).


- Build Command:       leave empty
- Publish Directory:  .
- Root Directory:     leave empty

---

## Conventions

- **Language:** Page copy and UI strings are **English** (`lang="en"` on HTML).
- **Links:** Intentionally **file-based** (`pages/foo.html`) so static hosting and deep links behave predictably on Render.
- **Assets:** Root pages use `styles/…` and `scripts/…`; under `pages/` use `../styles/…` and `../scripts/…`.

---

## License / ownership

Add a `LICENSE` file here if you want to publish the repo publicly; none is included in the default layout above.
