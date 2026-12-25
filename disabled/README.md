# Temporarily disabled: Projects and Blog

Nothing in this folder is published. The templates are still in `layouts/`. To bring a section back:

1. Move its folder from `disabled/content/` to `content/` (for projects also move `categories` and `technologies`).
2. Add its menu entry in `hugo.toml` (`pageRef = "/projects"` or `"/insights"`, with the matching `identifier`).
3. For projects, remove `disableKinds` from `hugo.toml`. The homepage section reappears on its own.
