# Veritas Software — corporate website

Bilingual (Serbian Latin by default, English under `/en/`) static website built with Hugo and deployed on Netlify.
For day-to-day content work see [CONTENT-GUIDE.md](CONTENT-GUIDE.md).

**Projects and Blog are currently turned off**; see [disabled/README.md](disabled/README.md). Sections below and in the
content guide that describe them apply once they are restored.

## Stack and architecture

| Part | Choice |
|---|---|
| Generator | Hugo **0.173.1** (pinned in `netlify.toml`) |
| Templates | Project-level `layouts/`, no third-party theme |
| Styles / scripts | Plain CSS and vanilla JS, bundled, minified and fingerprinted by Hugo Pipes |
| Font | Inter, self-hosted (`static/fonts`, SIL OFL licence) |
| Forms | Netlify Forms |
| Database / backend / npm dependencies | None |

Flow: Markdown → Hugo → static files → Netlify. A push to the production branch deploys.

[hello-friend-ng](https://github.com/rhazdon/hugo-theme-hello-friend-ng/tree/345c1cb020654e7eb0c851bd1400b158ddf81285)
was used as a reference only. At that commit it does not build on Hugo 0.173.1 (`.Site.Author` was removed from Hugo).

## Local development

Install Hugo 0.173.1 (<https://github.com/gohugoio/hugo/releases/tag/v0.173.1>), then:

```sh
hugo server -D                      # preview with drafts, http://localhost:1313
hugo --gc --minify                  # production build into public/
```

The contact form cannot submit locally (Netlify handles it), so a local submit shows the error state.

## Repository structure

```text
hugo.toml            site, language, URL, menu and company settings
netlify.toml         build, Hugo version, security headers, caching, /en/ 404
content/             pages; name.md is Serbian, name.en.md is English
layouts/             templates; _partials/ holds reusable components
i18n/                interface strings (sr.toml, en.toml)
data/                technology lists
assets/css/          tokens.css (design tokens), base.css, components.css
assets/js/           theme.js (before paint), main.js (menu, theme, form)
static/              fonts, favicon, social image
archetypes/          templates for new content
```

## Theme implementation

- **Tokens:** colours, shadows, spacing and radius live in `assets/css/tokens.css`. Light is the default; the
  `[data-theme="dark"]` block applies only when a visitor switches with the header button.
- **Components:** header, footer, breadcrumbs, cards, CTA, contact form and others are in `layouts/_partials/`.
- **Section layouts:** `layouts/<section>/section.html` and `page.html`; `layouts/home.html` is the homepage.
- **CSP:** inline scripts and `style=""` attributes are blocked. Put styles in CSS and scripts in `assets/js`.

## Configuration

`hugo.toml` → `[params.company]` (legal name, address, tax numbers, email, phone, LinkedIn) and `[params.qualification]` (CCNA holder, verification link,
validity). Empty values show a visible placeholder or are hidden.

## Netlify deployment

1. Push the repository to GitHub.
2. Netlify → **Add new site → Import an existing project** → select the repository. Settings come from `netlify.toml`.
3. Form detection is turned on in `netlify.toml` (`ignore_html_forms = false`). Forms are registered at deploy time, so a
   new or changed form only accepts submissions after a deploy.

## Contact form

The markup is in `layouts/_partials/contact-form.html`; the form name is `contact`. Both languages post the same field
names, plus `language`. Spam protection: a honeypot field (`bot-field`) and Netlify's built-in filtering.
If spam still gets through, consider Netlify's reCAPTCHA option (requires extending the CSP).

If you add or rename a field, do it in the partial and add labels to both `i18n` files.

### Email notifications (manual, in the Netlify UI)

**Project configuration → Notifications → Emails and webhooks → Form submission notifications → Add notification →
Email notification**, choose the form `contact` and enter the business address. No credentials are stored in the code.

### Test after the first deploy

1. Submit the form on `/kontakt/` and on `/en/contact/`.
2. Check both appear under **Forms** in Netlify (also check the spam list).
3. Check the notification email arrives and that replying goes to the sender.

## Domain and HTTPS

Netlify → **Domain management** → add the domain and set DNS as instructed. HTTPS is issued automatically; enable
**Force HTTPS**. The build uses Netlify's `$URL`, so canonical links and the sitemap follow the primary domain.
Also set `baseURL` in `hugo.toml` for local builds. HSTS is enabled in `netlify.toml` (with `includeSubDomains`);
remove that part if any subdomain must stay on plain HTTP.

## Analytics

None is installed. If added, choose a cookieless tool, extend `script-src` / `connect-src` in the CSP and update the
privacy policy.

## Before launch

- [ ] Have the privacy policies legally reviewed; confirm the 12-month retention period
- [ ] Optionally add LinkedIn and the CCNA verification link in `hugo.toml`
- [ ] Confirm every service and technology listed is offered
- [ ] Point `www.veritas-software.rs` to Netlify, enable form detection and email notification, test the form
- [ ] Run Lighthouse on the deployed site

## Troubleshooting

| Problem | Check |
|---|---|
| Netlify build fails | `HUGO_VERSION` in `netlify.toml`; run `hugo --gc --minify` locally |
| Form returns 404 or submissions are missing | Form detection enabled, then redeployed |
| A page is missing | `draft: true`, or a date in the future |
| Language switch goes to the homepage | The `.en.md` file is missing or has a different base name |
| Style or script blocked | Browser console; see the CSP note above |
| Old pages in `public/` | Delete `public/` and rebuild |
