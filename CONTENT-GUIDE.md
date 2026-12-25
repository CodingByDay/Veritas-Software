# Content guide

Everything here is done by editing text files. No code changes are needed.

> Projects and Blog are currently turned off. See [disabled/README.md](disabled/README.md) before using those sections.

## Languages

Each page has two files next to each other: `name.md` (Serbian) and `name.en.md` (English). Keep the base name identical,
because that is how the two are linked. The `slug` field sets the address and can differ per language.

## Common tasks

| Task | File |
|---|---|
| Homepage text | `content/_index.md`, `content/_index.en.md` |
| Service text, offerings, process steps | `content/services/*.md` |
| About page and company values | `content/about/_index*.md` |
| Privacy policy | `content/privacy*.md` |
| Technology lists | `data/technologies.yaml` |
| Email, phone, LinkedIn, CCNA details | `hugo.toml` |
| Buttons, labels, form messages | `i18n/sr.toml`, `i18n/en.toml` |

## New service

Copy an existing pair in `content/services/` and change the fields. `weight` sets the order; weights 1 and 2 are shown as
large cards. `icon` is one of `code`, `flow`, `window`, `phone`, `shield`. The footer and overview update automatically.
The homepage shows a fixed set of four areas, and the contact form has a fixed list of options, so ask a developer if a new
service has to appear in either.

## New project or case study

```sh
hugo new content --kind projects projects/my-project/index.md
```

Then copy `index.md` to `index.en.md` and translate it. Put images in the same folder.

- `projectType`: `internal`, `demo` or `client`. Demo projects automatically get a disclaimer.
- `cover`: image file name; `coverAlt`: what the image shows. JPG/PNG files are resized and converted to WebP.
- `context`, `problem`, `solution`: short texts. Architecture, functionality and results go in the body.
- `services`: file names from `content/services/`, e.g. `["custom-software"]`.
- `featured: true` and a low `weight` put it on the homepage (first three).
- `draft: false` publishes it.

Technology names containing `.` or `#` need a safe address. `.NET` is written as `"dotnet"`. For `C#`, use `"csharp"` and add
`content/technologies/csharp/_index.md` and `_index.en.md` with `title: "C#"` and `slug: "csharp"`.

**Honesty rules:** publish client work only with permission, anonymise where needed, and state only verified results.

## New article

```sh
hugo new content insights/my-article.md
```

Write the text, fill in `description`, set `draft: false`, then create `my-article.en.md`. Articles dated in the future are
not published until a build runs after that date.

## Images in text

Put the image in the page's own folder (`my-article/index.md` + `diagram.png`) and write `![What it shows](diagram.png)`.
Always describe the image.

## Publishing

Commit and push to GitHub. Netlify builds and publishes within a few minutes.
