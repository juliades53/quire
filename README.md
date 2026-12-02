# Quire

Turn a raw idea into a designed ebook with AI. A desktop web prototype for the Contrast UX Product Design Builder test task.

**Live prototype:** https://quire-seven-mu.vercel.app

> Work in progress: process notes and research summary are coming.

## The flow

1. **Start**: one line about the book. Unclear input gets a friendly hint, not an error.
2. **Brief**: who it is for, what it is for (grow a list, sell it, just for me), tone, and an optional personal angle.
3. **Title and look**: title ideas, author name, three cover styles drawn live from the topic.
4. **Outline**: rename, reorder, add or remove chapters before anything is written.
5. **Write**: the book is built in front of you: cover first, then chapters streaming into a real page, with a progress rail, time left and a simulated failure that recovers on its own.
6. **Review**: click any section to rewrite it (shorter, simpler, add an example, more like me, or your own words), compare with before, undo.
7. **Share**: PDF (print dialog, A5 layout) and a real EPUB file, a reading link with an optional email gate, and a store kit for books that will be sold.
8. **Reader page**: what someone sees when they open the link.

AI output is simulated with three prepared sample books. Your topic is matched to the closest one by keywords.

## What is here

- **Design system** (`/#/design-system`): colour, type, spacing, components and the cover system.
- **Cover system**: every cover is drawn in code (SVG). The book's theme sets the palette and a motif from the topic; the direction sets the composition. Three directions × three themes = nine distinct covers.

## Design decisions

- **Paper, not screen.** Warm paper and warm ink, one blue-ink accent (like an editor's pen) for the next step and progress. Covers bring their own colour.
- **The tool is sans, the book is serif.** Schibsted Grotesk runs the interface; Newsreader sets the book, the covers, the page titles and the wordmark, so the product feels like a publisher, not a dashboard.
- **Covers are designed, not pasted.** No stock or AI images on covers: research showed generated art dropped into a layout is what makes AI books look cheap.

## Run locally

```bash
npm install
npm run dev
```

Built with React, TypeScript and Vite.
