# Taizhou Dacheng LinkedIn staging (temporary)

Public staging pages for all FS-20261202-002 pieces 02–20 (19 pieces).

Source: Feishu attempt-05 document revision 73 (last edited 2026-12-07 15:29 Asia/Shanghai, UTC+8; re-checked 2026-12-08 09:45 Asia/Shanghai, still revision 73). On 2026-12-08 ops released every piece 02–20, including the previously paused 03, 04, 06, 07, 08, 11, 12, 15 and 16. Each piece page has copy boxes for the title, share text, SEO title/description (articles) and image captions, plus the body and image downloads.

Open these on the office PC, copy the text, and download the images. This is not a published LinkedIn post.

No credentials are stored in this repository.

## Live URLs

- Index (Vercel, preferred): https://dacheng-phi.vercel.app/dacheng/
- Same production alias: https://dacheng-zbot-geo.vercel.app/dacheng/
- Pieces: https://dacheng-phi.vercel.app/dacheng/02 through /20
- Backup on GitHub Pages: https://yslin1126.github.io/dacheng-staging/dacheng/

Vercel project: `dacheng` on team `zbot-geo`. Git repo: this repository, production branch `main`.

## Take this down later

1. Delete the Vercel project `dacheng` on the `zbot-geo` team (https://vercel.com/zbot-geo/dacheng — Project Settings → General → Delete Project, or `vercel project rm dacheng --scope zbot-geo`).
2. Delete this GitHub repository, or just disable GitHub Pages: `gh repo delete yslin1126/dacheng-staging --yes`.

## Copy full body (articles)

Each article page (02, 04, 05, 06, 07, 09, 11, 12, 13, 14, 16, 18, 19) has a big **Copy full body (rich text)** button at the top. It copies the body from `body.html` (italic byline through the end, including the Taizhou Dacheng link, without the body image) as both text/html and text/plain.

Each of those articles also has a body-only page, e.g. https://dacheng-phi.vercel.app/dacheng/02/body/ . It holds only the body, so Ctrl+A then Ctrl+C copies just the body.

Posts (03, 08, 10, 15, 17, 20) are unchanged.
