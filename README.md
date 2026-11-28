# FACE&BODY 2026

Source of https://facebody.com.ua/, imported from the active Hostinger deployment on 2026-10-30.

## Local development

Requires Node.js 22.

```sh
npm ci
npm run dev
```

Checks: `npm run lint`, `npm run build`. Production uses Next.js standalone output with image optimization disabled for the hosting resource limits. Logos are converted before deployment.

## Partners

`app/components/Partners/data.ts` contains the six ordered categories and all 48 partners from the spreadsheet (Генеральні, Ексклюзивні, Платинум, Голд, Експо, Спеціальні партнери), in spreadsheet order. Empty categories are hidden. Publication status is no longer filtered.

Source: [FB партнери 2026 Влада](https://docs.google.com/spreadsheets/d/1yZj4IpjaZPof9zqJwQi7MTsOZTqAAlshVHWpCU27sfU/edit), `Аркуш1`, checked 2026-11-05. This is a reviewed snapshot, not an automatic Sheets integration.

Logos were taken from the partners' Google Drive materials (column H / special-partner links), cropped to content, proportionally resized to at most 640 × 440 px, and saved as lossless WebP with transparency. White-background sources were made transparent; white-only logos (Lascos, Kochut, BTL) were recolored to black. Wonder and UP Cosmetology are displayed black via a CSS filter. Lascos uses the logo from the Feijia folder. Original source assets are excluded from Git.

Known caveats: IDS Lasers and Skinari come from EPS files (Drive thumbnail / embedded preview, so slightly lower resolution). NYA (logo supplied as SVG) and UBC (white background removed) were added on 2026-11-09. Beauty Science and Avepharm (Cetaphil logo) are used as supplied.

## Hosting and access

Credentials are stored outside this repository at `~/.config/facebody/access.json`, with owner-only file permissions. Never commit credentials, environment files, or hosting configuration containing secrets.

Hostinger serves `domains/facebody.com.ua/hbuilds/current/nodejs` through Passenger. Preserve the Linux runtime dependencies when deploying a locally built artifact. Stage each deployment in a new `hbuilds/versions/` directory, verify it, then switch the `current` symlink atomically and touch `nodejs/tmp/restart.txt`. Keep the previous release for rollback. The `last-source` directory must match the deployed source.
