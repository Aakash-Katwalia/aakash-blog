# aakashbhardwaj.com

Personal blog built with [Astro](https://astro.build), hosted free on GitHub Pages, deployed automatically on every push to `main`.

## Writing a new post (CLI — sling / Claude Code / any terminal agent)

```bash
npm run new-post -- "My Post Title"          # creates src/content/blog/my-post-title.md
# edit the file, then:
git add -A && git commit -m "post: My Post Title" && git push

# or do it in one step:
npm run new-post -- "My Post Title" --publish
```

Pushing to `main` triggers `.github/workflows/deploy.yml`, which builds the site and deploys it to GitHub Pages. No manual deploy step needed.

## Writing a new post (Claude app / MCP)

Connect the GitHub MCP server in Claude Desktop and point it at this repo. Ask Claude to create a file under `src/content/blog/<slug>.md` with frontmatter:

```md
---
title: 'Post Title'
description: 'One-line summary'
pubDate: 'Mon DD YYYY'
---

Post content in Markdown.
```

and commit it to `main`. The deploy workflow handles the rest.

## Local development

```bash
npm install
npm run dev       # http://localhost:4321
npm run build     # production build to ./dist
npm run preview   # preview the production build
```

## Custom domain

The `public/CNAME` file points this site at `aakashbhardwaj.com`. After buying the domain, add these DNS records at your registrar:

- `A` records for the apex domain pointing to GitHub Pages IPs:
  185.199.108.153, 185.199.109.153, 185.199.110.153, 185.199.111.153
- `CNAME` record for `www` pointing to `<github-username>.github.io`

Then enable "Enforce HTTPS" under the repo's Settings → Pages once DNS propagates.
