# How to Push Content to the Blog

Project folder: `C:\Users\aak\AI Learning\my website`
Repo: https://github.com/Aakash-Katwalia/aakash-blog

Any push to the `main` branch automatically triggers a GitHub Actions build and deploy — there is no separate "publish" button or server to manage.

## Option A — sling / Claude Code CLI (fastest)

From the project folder:

```bash
cd "C:\Users\aak\AI Learning\my website"

# Create a new post and publish it in one step:
npm run new-post -- "My Post Title" --publish
```

This creates `src/content/blog/my-post-title.md` with frontmatter already filled in, commits it, and pushes to `main`. The live site updates within ~20-30 seconds.

If you'd rather write the post before publishing:

```bash
npm run new-post -- "My Post Title"     # creates the file only
# ... edit src/content/blog/my-post-title.md in your editor ...
git add -A
git commit -m "post: My Post Title"
git push
```

### Manual post format (if not using the helper script)
Create a `.md` file in `src/content/blog/` with this frontmatter:

```md
---
title: 'Post Title'
description: 'One-line summary for previews/SEO'
pubDate: 'Dec 28 2025'
---

Write your post content here in Markdown.
```

## Option B — Claude app (chat-based, no terminal)

1. Make sure the Claude app's GitHub connector is set up (Settings → Connectors → add `https://api.githubcopilot.com/mcp/` and authorize — see `NEXT_STEPS.md` step 5).
2. In a chat with Claude, ask something like:
   > "In the Aakash-Katwalia/aakash-blog repo, create a new blog post at src/content/blog/<slug>.md with this frontmatter: title, description, pubDate, and this content: ... Then commit it to main."
3. Claude will create the file and commit directly via GitHub's API — the Actions workflow picks it up automatically.

## Option C — GitHub web UI (no tools needed at all)

1. Go to https://github.com/Aakash-Katwalia/aakash-blog/new/main?filename=src/content/blog/my-post.md
2. Paste frontmatter + content (same format as above).
3. Scroll down, click **"Commit changes"** directly to `main`.
4. Site rebuilds automatically.

## Checking deploy status

- Actions tab: https://github.com/Aakash-Katwalia/aakash-blog/actions
- Or from the CLI: `gh run list` / `gh run watch` (inside the project folder)

## Local preview before publishing (optional)

```bash
cd "C:\Users\aak\AI Learning\my website"
npm install     # first time only
npm run dev     # opens a local preview at http://localhost:4321
```
