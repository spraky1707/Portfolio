# G. Prawin Krishnan — Interactive Resume Portfolio

Interactive portfolio built from the resume of **G. Prawin Krishnan** (B.E. CSE, Sona College of Technology, Salem).

## Files

- `index.html` — Page layout, sections, modals, and command palette
- `styles.css` — Dark/light themes, responsive grid, and print-ready `@media print` resume stylesheet
- `data.js` — Structured resume data (projects, skills, Kappan AI architecture, certifications, achievements)
- `app.js` — Interactive filtering, Kappan AI 5-layer & 5-language simulator, skill cross-filtering, command palette (`Ctrl+K`)

## Quick Start

Open `index.html` directly in any browser, or run a local static server from this folder:

```powershell
python -m http.server 8080
```

## Adding LinkedIn & GitHub URLs

The resume PDF displayed `LinkedIn` and `GitHub` labels without visible URLs. You can add your exact URLs in `data.js`:

```js
links: {
  linkedin: "https://www.linkedin.com/in/your-handle",
  github: "https://github.com/your-handle"
}
```
