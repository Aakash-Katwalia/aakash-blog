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

## 5. Connect the Claude app for chat-based publishing (you already have it installed)
Your installed Claude app uses an in-app **Connectors / Extensions** system rather than a manually-edited config file. To connect it to GitHub:
1. Open **Settings → Connectors** (or **Extensions**) in the Claude app.
2. Click **Add custom connector** (or **Add MCP server**).
3. Enter:
   - Name: `GitHub`
   - URL: `https://api.githubcopilot.com/mcp/`
4. Save — Claude will open a GitHub OAuth popup. Sign in with the `Aakash-Katwalia` account to authorize.
5. Once connected, ask Claude directly in chat to create/edit files in the `Aakash-Katwalia/aakash-blog` repo and commit to `main` — no terminal needed.

## 6. Optional nice-to-haves (not required, mention if you want any built)
- Add a newsletter signup (e.g. Buttondown free tier) linked from the blog.
- Add view-count/analytics via a free privacy-friendly option (e.g. Plausible self-host, or GoatCounter free tier).
- Add a custom theme/visual redesign beyond the default Astro blog starter look.
- Add tags/categories to posts for organization once there are more than a handful.
