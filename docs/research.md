# Quire: research and product structure

Julia Kryshyna · December 2026

## Brief and constraints

The task: a desktop web tool that takes a person with no writing or design skills from a rough idea to an ebook they are not ashamed to share. A working prototype on Vercel and a public repo, due Friday, 4 December 2026. AI content can be simulated.

Oran Ziv (VP Design) answered my questions on 1 December:

- **Audience:** all of them: content creators, coaches, businesses with lead magnets, and people who write for themselves.
- **Product:** a standalone product, not part of an existing brand.
- **Book length and images:** my call.
- **Repo:** a public GitHub repo is fine, plus a live Vercel link.
- **Download and sharing:** decide based on research and market standards.

## Research methods

Four kinds of desk research in one day. AI helped me find and summarise sources; I checked every claim against the original page.

1. **Designrr teardown.** Designrr is a Contrast client. Its help centre articles on the WordGenie flow, its homepage and Contrast's own case study.
2. **Review analysis.** G2, Capterra, Trustpilot and independent reviews of Designrr and other AI book generators. I looked for pains that repeat.
3. **Competitor scan.** 8 tools in three groups: AI book generators, design tools with ebook templates, and lead magnet builders.
4. **Standards and UX research.** Amazon KDP formats, how lead magnets are shared, research on waiting and progress in AI products.

Later, during the build, I showed the prototype to three people and changed the product based on their questions (see the last section). Not done yet: interviews and a proper usability test with people from each target group.

## Designrr teardown

Designrr proves the content flow works (idea, audience, title, outline, text), but design comes late and the first result comes too slowly.

- **Positioning.** Built to repurpose existing content: blogs, PDFs, podcasts and videos become books, lead magnets and flipbooks. AI writing (WordGenie) is the second path. Export to PDF, Kindle, EPUB, HTML and flipbook. [Designrr](https://designrr.io/)
- **Standard WordGenie flow:** language → niche → audience → pick a suggested title → tone → generated outline. [Help article](https://learn.designrr.io/en/articles/9310084-how-to-create-an-e-book-with-wordgenie-ai-video)
- **WordGenie v4:** one open question, guiding questions about audience, goal and style, a choice of "book directions", an outline you edit like a document, then the manuscript. The help centre doesn't say what the user sees while it generates. [Help article](https://learn.designrr.io/en/articles/15612240-how-to-create-an-ebook-using-wordgenie-ai-v4)
- **After the text:** template, cover, fonts and call to action, then polish and publish. Design is a separate step after content.

Pains from reviews:

- The editor is harder than Word, spacing is hard to fix, pages freeze, unsaved work gets lost. [Deckary review](https://deckary.com/blog/designrr-review)
- AI credits run out on lower plans; some users feel tricked by upsells. [G2](https://www.g2.com/products/Designrr/reviews)
- What people like: a whole book from one simple idea, an easy start. [G2](https://www.g2.com/products/Designrr/reviews)

**Contrast's own case (2023):** users took too long to reach their first success and many left before finishing the first project. After the onboarding and editor redesign, engagement grew by 97%. [Case study](https://contrastux.com/work/designrr)

**What this means:** the main metric is time to the first finished book. People should see their book, with its cover, before we ask them to edit anything.

## Competitors

The best tools let you fix the outline before writing, pick a style before generation, and share a live link, not only a file. Only FlipHTML5 tries to make the wait itself useful.

| Tool | Type | How it works | What we take | What we avoid |
| --- | --- | --- | --- | --- |
| [Designrr](https://designrr.io/) | Ebook creation, mostly from existing content | Questions → titles → editable outline → text → template | Guiding questions, title options, editable outline | Design as a late step; a heavy editor |
| [Visme](https://www.visme.co/ai-ebook-generator/) | Design tool with an AI ebook generator | Prompt → AI suggests visual styles → designed draft; PDF or live link with view analytics | Picking a style inside the AI flow | A general editor beginners must learn |
| [FlipHTML5 AI](https://fliphtml5.com/ai/ai-ebook-generator) | Flipbook platform with AI | Prompt or file → outline → you see each page being designed; link, QR, embed, PDF | The book takes shape in front of you | Page-flip effect as the main value |
| [Beacon](https://beacon.by/features) | Lead magnet builder | Templates; a link that asks for an email before reading | Email gate on the link | Not made for longer books |
| [Gamma](https://gamma.app/explore/content/guides/how-to-get-the-most-out-of-gammas-ai-workflow) | AI slides and docs | Outline first, style before generation, small AI edits after | Outline as the main control point | — |
| [Inkfluence AI](https://www.inkfluenceai.com/blog/best-ai-ebook-generators-2026) | AI ebook generator | Outline → chapters → cover in three styles; EPUB and DOCX paid | Several cover directions | Paywalling standard formats |
| ChatGPT | General assistant | Text in a chat, no layout or cover | — | All design is on the user |

Note: the Inkfluence comparison is written by a competitor and says Designrr has no AI writing; Designrr's own help centre shows it does.

## Export and sharing

Decision: **PDF** and **EPUB** downloads, plus a **link to a reading page** with an optional email gate.

| Format or channel | Who needs it | Why | In the prototype |
| --- | --- | --- | --- |
| PDF | Everyone: lead magnets, attachments, print | The baseline every tool has | Yes |
| EPUB | People selling on Kindle or Apple Books | KDP takes EPUB, DOCX or KPF; MOBI is no longer accepted ([KDP](https://kdp.amazon.com/help/topic/GULSQMHU5MNH4EZM)) | Yes, a real file |
| Reading link | Creators and coaches who post or send in DMs | Visme and FlipHTML5 publish live links ([Visme](https://visme.co/ebook-creator)) | Yes |
| Email gate | Businesses growing a list | Beacon's main feature ([Beacon](https://beacon.by/features)) | Yes, a toggle |
| DOCX | People who keep editing elsewhere | Inkfluence has it, KDP accepts it | Cut |
| Flipbook, embed, QR | Catalogues and magazines | FlipHTML5, Visme, Designrr | Cut |

No MOBI: Amazon dropped it for regular books in 2021 and for fixed-layout books in March 2025 ([KDP](https://kdp.amazon.com/help/topic/G200634390)).

## Waiting during generation

A book takes longer than a chat answer, so the wait needs real progress and something worth watching.

- After about 10 seconds attention drifts; people need steady feedback such as percent done ([Jakob Nielsen](https://www.uxtigers.com/post/ai-response-time)).
- Most AI products show the same pulsing dots and no detail ([UX Collective](https://uxdesign.cc/the-waiting-problem-in-ai-products-e7c11fd5a825)).
- Waits of different length are fine; an unexplained wait feels broken ([UX Collective](https://uxdesign.cc/the-variance-problem-in-ai-products-62a58272564c)).
- Interactive waiting screens feel shorter than passive animation ([arXiv 2507.22352](https://arxiv.org/pdf/2507.22352)).
- FlipHTML5 shows each page being designed instead of a black box ([FlipHTML5](https://fliphtml5.com/ai/ai-lookbook-creator)).

**For us:** named stages with a counter, the cover first, text written right on the page, finished chapters readable while the rest is written.

## Insights and principles

| Insight | Source | Principle |
| --- | --- | --- |
| Designrr users left before finishing their first project | [Contrast](https://contrastux.com/work/designrr) | **A finished book, fast.** Few questions, smart defaults, a whole book in about a minute |
| Fixing the outline is cheaper than rewriting chapters | Gamma, Designrr v4 | **Control before generation.** The outline is where the user steers |
| Template AI lead magnets convert badly | [eesel, quoting r/microsaas](https://www.eesel.ai/blog/ai-ebook-writer) | **It should feel like yours.** Ask for the author's own story and weave it into chapter 1 |
| AI covers look cheap when an image is dropped into a layout | [KDP Builder](https://kdpbuilder.com/blog/why-ai-book-covers-look-bad-and-how-to-fix-them) | **Covers are designed, not pasted.** Type-led layouts art-directed by the topic |
| Beginners struggle in full editors, work gets lost | [Deckary](https://deckary.com/blog/designrr-review) | **Small edits, not an editor.** Edit or rewrite a section, compare, undo; saving always visible |
| Credits and upsells feel like a trap | [G2](https://www.g2.com/products/Designrr/reviews) | **No surprises.** Free, sign-in only to keep the book, said up front |

## Goal and metrics

Freemium: the first book is free; people pay for more books and business features. The first session should get a person to a finished book and ask for an account when the book is already theirs.

| Metric | What it shows | How the product works on it |
| --- | --- | --- |
| Activation: share of starters who reach a finished book | Did we solve the Designrr problem | No sign-up, short brief, live build |
| Account conversion at download and publish | How valuable the result is | One-click sign-in at the moment of highest motivation |
| Published books | The book is good enough to share | Reading link, email gate, social card |
| Second book and paid plan | Retention and revenue | Account keeps the books; paid: more books, email capture, analytics, branding |

Growth loop: "Made with Quire" on the last page and the reader page.

## Product structure

```mermaid
flowchart LR
  S[Start] --> B
  subgraph Plan
    B[Brief] --> T[Title and cover] --> O[[Outline]]
  end
  subgraph Write
    L[Live build] --> R[[Review and edit]]
  end
  subgraph Share
    F[Finish and share] --> P[Reader page]
  end
  O --> L
  R --> F
```

Double boxes mark the two places where the user steers the book. Everything before "Finish and share" works without an account.

| Goal | Default length | Main action on the last screen |
| --- | --- | --- |
| Grow my list | 6 chapters | Publish a reading link with an email gate; PDF |
| Sell it | 8 chapters | Download EPUB; PDF; store kit; note on Amazon's AI rules ([KDP](https://kdp.amazon.com/help/topic/G200672410)) |
| Just for me | 6 chapters | Download PDF to print; private link |

## What I cut

| What | Why | Later? |
| --- | --- | --- |
| Sign-up before starting | A wall before the first result | Sign-in at download and publish |
| Import from blog, PDF, video | The task starts from a raw idea | v2 |
| Full editor | Gets in beginners' way | No |
| AI images in chapters | Biggest risk of looking cheap | Maybe |
| DOCX, flipbook, embed, QR, audiobook | Not needed by most of the four audiences | v2 |
| Reading analytics | No real data in a prototype | v2 |
| Other languages, pricing | Outside the task | v2 |

## What changed while building

- **Honest length.** The plan said 20 to 35 pages. The simulated chapters are short, so the page count is calculated honestly: about 1.5 A5 pages per chapter plus 3.
- **Edit it yourself.** It felt wrong that you could only ask AI to change your own book, so direct text editing sits next to the AI options.
- **One main action on the last screen,** chosen by the goal from the brief.
- **Quick test with three people.** Their questions led to four changes: uploading your own cover ("what if I already have one?"), three phases instead of six numbered steps, a pencil icon instead of an unexplained dot for changed chapters, and a preview that scrolls through the whole book instead of only chapter 1.
- **Three phases instead of six steps** in the header.
- **Your own cover.** Authors who sell often have a cover from a designer, and businesses have a brand, so an uploaded image can replace the designed cover.
- **Honest about simulation.** When an idea doesn't match any sample book, Quire says so and offers the samples, instead of quietly showing a book about something else.
