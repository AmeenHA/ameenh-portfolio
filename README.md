# ameenh.com

Ameen Aamir's portfolio. Vercel publishes the `site/` folder on every push to `main`.

**To change something, edit `src/`, then run `node src/build.mjs` and commit everything.** Never edit `site/*.html` by hand.

| To change | Edit |
|---|---|
| Page titles, Google descriptions, page addresses, section headings, links between pages | `src/seo.mjs` |
| Case study and project copy | `src/content.js` |
| Diagrams and screenshots | `src/viz.js` |
| Footer and bottom menu | `src/shell.html` |
| Styles | `src/site.css` |
| Theme switch, copy-email button | `src/client.js` |

- **New image:** add it to `site/assets/img/` with a descriptive name and list its size in `src/images.json`.
- **Link-preview images:** run `python3 src/make_previews.py` after changing a headline or number.
- **Changed a page's content?** Update its `updated` date in `src/seo.mjs`, so the sitemap stays honest.
- **Changing a page address?** Add the old one to `redirects` (see `OLD_PATHS`) so existing links keep working.
- **Boxes:** text never gets a box. A grey box is only for a chart or gallery, with at most one level of cards inside.
- The build also writes `sitemap.xml`, `robots.txt`, `404.html` and `vercel.json`.
