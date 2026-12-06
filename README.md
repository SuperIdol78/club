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

The join form is a demo. To collect real sign-ups, connect it to one of:

- A form service (Formspree, Netlify Forms, Google Forms)
- Your own backend endpoint via `fetch()` inside `bindJoinForm()` in `script.js`

Then deploy the folder to GitHub Pages, Netlify, or Vercel (drag-and-drop works for all three).
