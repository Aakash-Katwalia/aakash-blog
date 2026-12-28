# What's Done

A personal blog has been built and deployed, free to host, with multiple ways to publish new content.

## Live site
- **Current URL:** https://aakash-katwalia.github.io/aakash-blog/
- **Future URL (once domain is bought + DNS set up):** https://aakashbhardwaj.com
- **GitHub repo:** https://github.com/Aakash-Katwalia/aakash-blog
- **Local project folder:** `C:\Users\aak\AI Learning\my website`

## Stack
- **Site generator:** [Astro](https://astro.build) (blog template), builds fast static HTML.
- **Hosting:** GitHub Pages — 100% free forever, no server to maintain.
- **Deployment:** GitHub Actions workflow (`.github/workflows/deploy.yml`) — every push to `main` automatically builds the site and publishes it. No manual deploy step.
- **Content format:** Markdown files with frontmatter, in `src/content/blog/`.

## What was set up
1. Installed GitHub CLI (`gh`) and authenticated your GitHub account (`Aakash-Katwalia`), including the `workflow` permission scope needed to push CI/CD workflow files.
2. Scaffolded an Astro blog project and personalized it:
   - Site title/description set to Aakash Bhardwaj's blog.
   - Removed the default Lorem-Ipsum placeholder posts.
   - Added a real first post (`hello-world.md`).
   - Rewrote the homepage and about page to remove template boilerplate.
3. Created a GitHub repo (`Aakash-Katwalia/aakash-blog`) and pushed the project.
4. Enabled GitHub Pages on the repo, configured to build via GitHub Actions.
5. Fixed a Node.js version mismatch in the deploy workflow (Astro requires Node 22+, GitHub's default runner action uses Node 20) so the build pipeline is green.
6. Added a `public/CNAME` file pre-configured for `aakashbhardwaj.com`, so the custom domain will work as soon as it's purchased and DNS is pointed at GitHub Pages.
7. Added a `scripts/new-post.mjs` helper so new posts can be created (and optionally published) with a single command — see `HOW_TO_PUSH_CONTENT.md`.
8. Pre-created a Claude Desktop config (`%APPDATA%\Claude\claude_desktop_config.json`) pointing at GitHub's official remote MCP server, so once Claude Desktop is installed it can connect to this repo directly.
9. Moved the whole project from `C:\Users\aak\projects\aakash-blog` into `C:\Users\aak\AI Learning\my website` (this folder) — git and all tooling still work fine from here.

## Verified working
- `npm run build` succeeds locally.
- GitHub Actions deploy workflow runs green end-to-end (build + deploy to Pages).
- Live site confirmed reachable and serving the personalized content.
