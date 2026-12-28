# Next Steps

## 1. Buy the custom domain (requires your payment info — I can't do this step)
`aakashbhardwaj.com` appeared available when checked. Recommended cheap, reputable registrars (sell near cost, no upsell spam):
- [Cloudflare Registrar](https://www.cloudflare.com/products/registrar/) (~$9-10/yr, but requires an existing domain to transfer in for some TLDs — check `.com` support at signup)
- [Porkbun](https://porkbun.com) (~$9-13/yr, easiest for a first-time `.com` purchase)
- [Namecheap](https://www.namecheap.com) (~$10-15/yr, very popular, good UI)

If `aakashbhardwaj.com` turns out to be taken by the time you check, `.dev` and `.me` also looked available and are good alternatives.

## 2. Point DNS at GitHub Pages
Once you own the domain, add these records in your registrar's DNS settings:

| Type | Name | Value |
|------|------|-------|
| A | `@` | `185.199.108.153` |
| A | `@` | `185.199.109.153` |
| A | `@` | `185.199.110.153` |
| A | `@` | `185.199.111.153` |
| CNAME | `www` | `aakash-katwalia.github.io` |

DNS propagation can take anywhere from a few minutes to 24 hours.

## 3. Finish custom domain setup on GitHub
- Go to **Settings → Pages** on the repo: https://github.com/Aakash-Katwalia/aakash-blog/settings/pages
- Confirm the custom domain field shows `aakashbhardwaj.com` (it should, from the `CNAME` file already in the repo).
- Once DNS has propagated, tick **"Enforce HTTPS"** so the site is served securely.

## 4. Personalize the content further
- Write a real bio in `src/pages/about.astro` (currently a placeholder).
- Add a profile photo / favicon if desired (replace `public/favicon.svg` and `public/favicon.ico`).
- Consider adding more posts — see `HOW_TO_PUSH_CONTENT.md`.

## 5. Optional: install Claude Desktop for chat-based publishing
- Download: https://claude.ai/download
- A config file is already waiting at `%APPDATA%\Claude\claude_desktop_config.json`, pointing Claude at GitHub's official remote MCP server.
- On first use, Claude Desktop will prompt you to authorize GitHub access (an OAuth popup, similar to the `gh auth login` step done during setup).
- After authorizing, you can ask Claude directly in chat to create/edit blog posts in the `Aakash-Katwalia/aakash-blog` repo and commit them — no terminal needed.

## 6. Optional nice-to-haves (not required, mention if you want any built)
- Add a newsletter signup (e.g. Buttondown free tier) linked from the blog.
- Add view-count/analytics via a free privacy-friendly option (e.g. Plausible self-host, or GoatCounter free tier).
- Add a custom theme/visual redesign beyond the default Astro blog starter look.
- Add tags/categories to posts for organization once there are more than a handful.
