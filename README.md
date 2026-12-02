# Quire

Turn a raw idea into a designed ebook with AI. A desktop web prototype for the Contrast UX Product Design Builder test task.

> Work in progress. The full flow, live link and process notes are coming.

## What is here so far

- **Design system** (`/#/design-system`): colour, type, spacing, components and the cover system.
- **Cover system**: every cover is drawn in code (SVG). The book's theme sets the palette and a motif from the topic; the direction sets the composition. Three directions × three themes = nine distinct covers.

## Design decisions

- **Paper, not screen.** Warm paper and warm ink, one oxblood accent for the next step and progress.
- **The tool is sans, the book is serif.** Instrument Sans runs the interface; Source Serif 4 appears only inside the book and on covers, so it is always clear what is the tool and what is the result.
- **Covers are designed, not pasted.** No stock or AI images on covers: research showed generated art dropped into a layout is what makes AI books look cheap.

## Run locally

```bash
npm install
npm run dev
```

Built with React, TypeScript and Vite.
