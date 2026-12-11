# GH / Markdown Profile

A single-page personal introduction built from nothing but your public GitHub profile and a few Markdown files.
Drag the avatar to switch between the **Profile card** and the **About card** with a rotate-and-scale animation.

## Features

- **GitHub integration** — Loads your name, avatar, company, and repositories from the public API. Shows your most-starred repositories, excluding forks.
- **Offline fallback** — If the API call fails, the page shows the defaults from `profile.md` and `fallbackProjects`, along with a "Retry GitHub sync" button.
- **Markdown content** — All copy is managed through the frontmatter and body of `src/content/*.md` (GFM supported).
- **Drag interaction** — Drag the avatar to the right to open About, or to the left to return to the Profile. Clicking it opens your GitHub profile in a new tab.
- **Keyboard accessibility** — Focus the avatar and press `Space` or `←` / `→` to switch views.

## Quick Start

```bash
npm install
npm run dev      # http://localhost:3000
```

| Command | Description |
| --- | --- |
| `npm run dev` | Start the dev server (port 3000) |
| `npm run build` | Type-check and build to `dist/` |
| `npm run preview` | Preview the production build |
| `npm run lint` | Run ESLint |

## Make It Your Own

You only need to edit the Markdown files under `src/content/`.

| File | Contents |
| --- | --- |
| `profile.md` | `github` username, name, role, location, company, email, skills, and `fallbackProjects` shown when the API fails |
| `about.md` | About card title (`title`), footer note (`aside`), and body |
| `interests.md` | List of interests (`items`) |
| `contact.md` | Contact section title, button text (`label`), and body |

Start by changing the `github:` value in `profile.md` to your own username. Once the sync succeeds, your name, photo, company, and repositories are updated automatically from GitHub.

```yaml
---
github: your-username
name: Your Name
role: Maintainer of small, useful things.
location: South Korea / Seoul
company: "@companyname"
email: you@example.com
skills:
  - TypeScript
  - Go
---
```

## Deployment (GitHub Pages)

`.github/workflows/deploy.yml` builds and deploys to GitHub Pages on every push to the `main` branch.

1. In your repository, set **Settings → Pages → Source** to **GitHub Actions**.
2. Push to `main` and the site deploys automatically. (You can also trigger it manually from the Actions tab.)

Vite's `base` is set to `./`, so the site works at both `username.github.io` and `username.github.io/repo`.

## Structure

```
src/
├── App.tsx               Drag state management and view transitions
├── components/
│   ├── ProfileCard.tsx   Profile / About card rendering
│   ├── ProfileImage.tsx  Avatar (shows initials while loading or on failure)
│   └── ui/               shadcn/ui components
├── content/              Page copy (Markdown)
├── hooks/useGithub.ts    GitHub API calls and fallback handling
├── lib/content.ts        Markdown frontmatter parsing
└── types/content.ts      Content type definitions
```

## Tech Stack

React 19 · TypeScript · Vite 7 · Tailwind CSS 3 · shadcn/ui · react-markdown + remark-gfm · front-matter · lucide-react
