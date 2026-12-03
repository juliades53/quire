# Quire

Turn a raw idea into a designed ebook with AI. A desktop web prototype for the Contrast UX Product Design Builder test task.

- **Live prototype:** https://quire-seven-mu.vercel.app
- **Research and product structure:** [docs/research.md](docs/research.md)
- **Design system:** https://quire-seven-mu.vercel.app/#/design-system

Best path for a first look: on the start screen pick **Morning routine for parents**. That sample book is written in full.

## The flow

Three phases in the header: Plan, Write, Share.

1. **Start**: one line about the book. A one-word or unclear idea gets a friendly hint, not an error.
2. **Brief**: who it is for, the goal (grow my list, sell it, just for me), voice, and an optional story only you know. On the right, "Your book so far" shows the cover and your answers.
3. **Title and cover**: title ideas, author name, three cover directions drawn live from the topic, or your own cover image.
4. **Outline**: rename, reorder, add or remove chapters before anything is written.
5. **Write**: the book is built in front of you. The cover prints first, then chapters are written onto a real page, with named stages, a counter and time left. Finished chapters can be read while the rest is written. Chapter 4 fails once per session to show how errors recover.
6. **Review**: pick a section and edit the text yourself, or let AI rewrite it (shorter, simpler, add an example, more like me, or your own words). Show before, undo. On the last page, write the closing note: what readers should do next.
7. **Share**: one main action that depends on the goal (publish a link, download EPUB or PDF), an email gate for lead magnets, and a store kit for books that will be sold.
8. **Reader page**: what someone sees when they open the link.

AI output is simulated with three prepared books, written in full. Your idea is matched to the closest one by keywords; if it doesn't match any of them, Quire says so and lets you pick a sample instead of quietly showing the wrong book. The "Prototype" badge in the header lists everything that is simulated. PDF, EPUB and the cover image are real files.

## Key decisions

- **A finished book before any editing.** Designrr users left before they finished their first project (Contrast's own case study). So the brief is short, the defaults are smart, and the whole book is on screen in about a minute.
- **Two places to steer.** The outline before writing (cheap to change) and the review after (small, safe edits). No full editor: reviews of other tools say it gets in beginners' way.
- **No sign-up wall.** Everything works without an account. Sign-in comes only at download or publish, when the book is already yours. The book is saved in the browser, so nothing is lost.
- **The ending depends on the goal.** A lead magnet gets a reading link with an email gate. A book to sell gets EPUB, a store kit and a note on Amazon's AI disclosure rules. A personal book gets a PDF to print.
- **Your own cover is welcome too.** Some authors already paid a designer, and businesses have a brand. They can upload an image; it is cropped to 2:3 and used everywhere, including PDF and EPUB. Our designed covers stay the default.
- **Covers are designed, not pasted.** Every cover is drawn in code (SVG): the topic sets the palette and the drawing, the direction sets the composition. No AI images, because generated art dropped into a layout is what makes AI books look cheap.
- **Paper, not screen.** Warm paper, warm ink and one blue-ink accent, like an editor's pen, only for the main action, progress and the current step. Schibsted Grotesk runs the interface; Newsreader sets the book, the covers, page titles and the wordmark.
- **What I cut:** import from blogs or PDFs, a full editor, images inside chapters, DOCX, flipbooks, analytics, other languages, pricing. Details in [docs/research.md](docs/research.md).

## How I worked with AI

I worked with Claude through the whole task: research, product decisions, design system, code, testing and review. I had about three days. My role was product designer and art director: I set the direction, made the decisions and reviewed every screen in the browser. Claude did the searching, drafting and coding.

**1. Research (day 1).** I read the brief and asked Oran four questions first. Then I did the desk research with Claude in Russian, my first language, because I think faster in it, and translated it at the end. Claude found and summarised sources: Designrr's help centre and reviews, 8 competitors, Amazon KDP rules, and research on waiting in AI products. I opened each source myself before using a claim.

**2. Product structure.** Claude proposed the flow and the options. I made the calls: the name (Quire, from Quire, Bindery and Folio), freemium with a free first book, sign-in at download and not before the start, short books, an ending that depends on the goal, and three demo books instead of a fake "AI" that writes anything badly.

**3. Design system.** Claude made several visual directions. I chose the "publishing house" one and rejected decorative and too fancy serif fonts. The tokens, components and the cover system were built in code from day one, so every screen uses the same parts.

**4. Building.** Claude Code wrote the React app and pushed it to GitHub; Vercel deploys every commit. Claude also ran the whole flow in a headless browser after each change and sent me screenshots, so broken states were caught before I saw them.

**5. Review rounds and a quick test.** This is where most of the design happened. I showed the prototype to three people and went through it many times myself, then gave Claude feedback in rounds. Four changes came straight from the testers' questions:

- "What if I already have a cover?" → you can now upload your own cover.
- Six numbered steps felt like a lot → the header shows three phases: Plan, Write, Share.
- "What does this dot mean?" next to a chapter → a pencil icon with a tooltip for chapters you changed.
- "Why can I only read the first chapter?" after the book was written → the preview now scrolls through the whole book, and the chapter list jumps to each chapter.

Then I asked Claude to review the whole product as a senior designer from a studio, and we fixed what came out of that too.

### Where AI sped things up

- Research: finding, reading and comparing sources in hours instead of days.
- Going from a decision to a working screen in minutes. A real EPUB export, a print-ready PDF layout and covers drawn in code would have taken me much longer alone.
- Testing: the full flow checked in a browser after every change.
- Options: when I wasn't sure (for example how to mark an edited chapter), Claude drew four variants side by side and I picked one.

### Where AI was not enough

- **Taste.** The first versions worked but looked generic: too much text on the first screen, six numbered steps that felt long, icons that added nothing, cards for everything. I had to point at each of these.
- **Details it did not see.** Inner spacing bigger than outer spacing, chips jumping when selected, a page that scrolled with nothing below, short words left hanging at line ends, cover titles touching the edge after a font change, a dot with no meaning in the contents. AI fixed each one fast once I named it, but did not notice them on its own.
- **Its own blind spots.** The first palette (cream and terracotta) was very close to Claude's own brand. I only changed it after asking for a critical review.
- **Honesty of numbers.** The first page estimate said 31 pages for a book with much less text. We changed it to an honest calculation.
- **Sources.** One competitor article said Designrr has no AI writing. Designrr's own help centre shows it does. Checking sources stayed my job.

### What I decided myself

The product goal and metrics, what to cut, the sign-in moment, the name, the visual direction and fonts, the default cover style, the change of accent colour, adding direct text editing next to AI rewrites (it felt wrong that you could only ask AI to change your own book), and one main action on the last screen.

### What I would do next

- A proper usability test with 5 people from each target group (my quick test was with three people).
- Connect real generation behind the same screens, and measure activation (share of people who reach a finished book) and time to the first book.
- On the outline: "suggest another chapter" and "rewrite this summary" with AI.
- Let people drag to reposition an uploaded cover that isn't 2:3.

## Run locally

```bash
npm install
npm run dev
```

Built with React, TypeScript and Vite.
