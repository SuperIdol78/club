# AI & Innovation Club — Website

A dependency-free static website for a student AI & innovation club.

## Preview

Open `index.html` in any browser. No build step or server is required.

```bash
open index.html        # macOS
```

## Customize

| What | Where |
| --- | --- |
| Club name, hero text, stats | `index.html` |
| Events, projects, team members | `script.js` (`EVENTS`, `PROJECTS`, `TEAM` arrays) |
| Project showcase page | `projects.html` (cards come from `PROJECTS`; add optional `stack` and `links` to show tech and code/demo buttons) |
| Colors, fonts, spacing | `styles.css` (`:root` variables) |
| Social links & contact email | `index.html` (footer) |

## Features

- Responsive layout (mobile nav included)
- Light/dark mode via `prefers-color-scheme`
- Event list with category filters, auto-hides past events
- Member project showcase and team grid
- FAQ accordion
- Join form with client-side validation
- Accessible: skip link, ARIA labels, keyboard focus styles, reduced-motion support

## Going live

The join form sends sign-ups to a Google Form. Set the form's `formResponse` URL and its `entry.…` field names in `GOOGLE_FORM` at the top of the join-form section in `script.js`. Until then, the form tells visitors online sign-up isn't open yet.

Then deploy the folder to GitHub Pages, Netlify, or Vercel (drag-and-drop works for all three).
