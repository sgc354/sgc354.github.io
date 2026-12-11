# Sydney Cheng’s portfolio

## Workflow

- Work on a feature branch. The current redesign lives on `redesign/sunday-edition`.
- For visual changes, provide desktop and mobile screenshots for review before merging. Wait for Sydney’s approval before merging or publishing.
- Preserve GitHub Pages compatibility and the custom domain in `CNAME` (`www.sydneycheng.co`). Use relative links and match filename capitalization exactly.
- Keep the site lightweight with static HTML, CSS, and vanilla JavaScript. No build step is required.

## Site structure

- `index.html` is On the Clock. It features expandable work summaries.
- `aboutme.html` is Off the Clock. It features galleries in this order — Travel, Baking, Music.
- The two pages share the same name, bio, and New York, NY location. Keep both introductions centered and portrait-free. Use the bundled Fraunces fonts with “Hi, I’m” upright and “Sydney Cheng” italic. Keep the SGC home link on all four pages. Update both copies together. Keep the clock switch below the location and in the same position across views. Use real links and mark the active page with `aria-current="page"`.
- `cookie-crumbs.html` collects bookmarks. `resume.html` is the printable résumé. Check both when changing shared styles.
- Edit `Resources/CSS/index.css` for styling and `Resources/js/edition.js` for gallery and print behavior. Legacy Bootstrap files are unused.

## Voice and design

Write in Sydney’s first-person voice. Keep it warm, approachable, and quietly ambitious. The shared opening line is “I like making things work better for people.” Ground professional claims in Sydney’s résumé and personal details in what she has shared.

Preserve the Sunday Edition look with oversized editorial serif headings, restrained italic highlights, fine rules, and generous whitespace. Use the existing CSS variables.

| Role | Hex | Source |
| --- | --- | --- |
| Warm ivory background | `#FAF8F0` | `--paper` and HTML theme color |
| Navy text and controls | `#122444` | `--ink` |
| Sage highlights | `#C4E49F` | `--sage` |
| Gray-green dividers | `#B9BDB4` | `--line` |

Use optimized WebP copies in `Resources/photos/`. Preserve originals, strip private metadata from web copies, and write descriptive alt text. Check thumbnail crops and full-size gallery views.

## Local review

From the repository root, run `python3 -m http.server 8000 --bind 127.0.0.1` and open `http://127.0.0.1:8000/`. There is no project test runner.

- Check affected pages on desktop and mobile, including narrow screens. Look for overflow, clipped text, and missing images.
- Test switching both ways, browser history, keyboard focus, and reduced motion. Keep the main navigation usable without JavaScript.
- For gallery changes, test the section links, previous and next controls, arrow keys, Escape, and focus returning to the opening photo.
- For résumé or shared print style changes, check print preview on US Letter.
- Run `git diff --check` and review `git status --short` before committing. Keep screenshots and scratch files outside the site.
