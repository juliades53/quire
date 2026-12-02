import { Fragment, useState, type ReactNode } from 'react'
import { IconArrowRight, IconDownload, IconSparkles, IconMoodSmile, IconSchool, IconConfetti, IconHeart } from '@tabler/icons-react'
import { BookPage, BuildRail, Button, Card, Chip, Dialog, Field, Logo, Message, Stepper, Toggle } from '../components/ui'
import { Cover, coverDirections } from '../components/Cover'
import { sampleBooks } from '../data/themes'
import './design-system.css'

const colorGroups = [
  {
    name: 'Paper',
    note: 'Backgrounds. The interface is a quiet workshop so covers and pages carry the colour.',
    items: [
      { token: '--paper', hex: '#F5F0E6', role: 'App background' },
      { token: '--paper-raised', hex: '#FBF8F2', role: 'Cards, panels' },
      { token: '--paper-sunken', hex: '#ECE5D7', role: 'Wells, hover' },
      { token: '--page', hex: '#FFFDF8', role: 'Book pages, inputs' },
    ],
  },
  {
    name: 'Ink',
    note: 'Text and strong UI. Warm black, never pure #000.',
    items: [
      { token: '--ink', hex: '#1F1B16', role: 'Primary text' },
      { token: '--ink-2', hex: '#5C544A', role: 'Secondary text' },
      { token: '--ink-3', hex: '#6B6156', role: 'Hints, captions' },
      { token: '--rule-strong', hex: '#CFC5B4', role: 'Borders, controls' },
      { token: '--rule', hex: '#E2D9C8', role: 'Hairlines' },
    ],
  },
  {
    name: 'Accent',
    note: "Editor's blue ink. One accent, used only for the main action, progress and the current step. Covers bring their own colour.",
    items: [
      { token: '--accent', hex: '#263F78', role: 'Primary action' },
      { token: '--accent-hover', hex: '#1C3063', role: 'Hover' },
      { token: '--accent-tint', hex: '#E2E7F2', role: 'Focus halo, selection' },
    ],
  },
  {
    name: 'Feedback',
    note: 'Muted, so errors feel calm rather than alarming.',
    items: [
      { token: '--success', hex: '#4F6B4A', role: 'Saved, done' },
      { token: '--warning', hex: '#7E5512', role: 'Check this' },
      { token: '--danger', hex: '#B42318', role: 'Something failed' },
    ],
  },
]

const uiScale = [
  { cls: 't-display', label: 'Display · 44/1.05 · 600', sample: 'Turn an idea into a book' },
  { cls: 't-h1', label: 'H1 · 32/1.1 · 600', sample: 'Who is this book for?' },
  { cls: 't-h2', label: 'H2 · 24/1.1 · 600', sample: 'Pick a cover direction' },
  { cls: 't-h3', label: 'H3 · 20/1.1 · 600', sample: 'Chapter outline' },
  { cls: 't-body', label: 'Body · 16/1.55 · 400', sample: 'We will draft six chapters based on your brief. You can change any of them before we write.' },
  { cls: 't-small', label: 'Small · 14/1.55 · 400', sample: 'About 28 pages · 25 min read' },
  { cls: 't-eyebrow', label: 'Eyebrow · 12 · 600 · caps', sample: 'Step 2 of 6' },
]

const spacing = [4, 8, 12, 16, 24, 32, 48, 64, 96]

const sections = ['Foundations', 'Colour', 'Typography', 'Spacing', 'Components', 'Covers', 'Book page']

function Section({ id, title, intro, children }: { id: string; title: string; intro?: string; children: ReactNode }) {
  return (
    <section id={id} className="ds-section">
      <h2 className="t-h1">{title}</h2>
      {intro && <p className="t-secondary ds-intro">{intro}</p>}
      {children}
    </section>
  )
}

function Specimen({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="ds-specimen">
      <div className="t-caption ds-specimen__label">{label}</div>
      <div className="ds-specimen__body">{children}</div>
    </div>
  )
}

export default function DesignSystem() {
  const [tones, setTones] = useState<string[]>(['Warm'])
  const [title, setTitle] = useState('')
  const [angle, setAngle] = useState('I lost 40 minutes every morning to my phone until I tried this.')
  const [gate, setGate] = useState(true)
  const [dialog, setDialog] = useState(false)
  const [picked, setPicked] = useState(1)
  const toggleTone = (t: string) => setTones((prev) => (prev.includes(t) ? prev.filter((x) => x !== t) : [...prev, t]))

  return (
    <div className="ds">
      <header className="ds-header">
        <Logo />
        <span className="t-small t-muted">Design system · v0.1</span>
      </header>
      <div className="ds-layout">
        <nav className="ds-nav" aria-label="Sections">
          {sections.map((s) => (
            <a key={s} href={`#${s.toLowerCase().replace(' ', '-')}`}>
              {s}
            </a>
          ))}
        </nav>
        <main className="ds-main">
          <Section id="foundations" title="Foundations" intro="Quire is a workshop where a book gets made. The interface stays quiet and sans-serif; serif type appears only inside the book, so it is always clear what is the tool and what is the result.">
            <div className="ds-principles">
              <Card>
                <div className="t-eyebrow">Paper, not screen</div>
                <p className="t-small t-secondary">Warm off-white backgrounds and warm ink instead of pure white and black.</p>
              </Card>
              <Card>
                <div className="t-eyebrow">One accent</div>
                <p className="t-small t-secondary">Oxblood marks the next step and progress. Everything else is ink and paper.</p>
              </Card>
              <Card>
                <div className="t-eyebrow">The book leads</div>
                <p className="t-small t-secondary">Covers and pages carry colour and character; chrome stays out of their way.</p>
              </Card>
            </div>
          </Section>

          <Section id="colour" title="Colour">
            {colorGroups.map((group) => (
              <div key={group.name} className="ds-color-group">
                <div className="ds-color-group__head">
                  <h3 className="t-h3">{group.name}</h3>
                  <p className="t-small t-secondary">{group.note}</p>
                </div>
                <div className="ds-swatches">
                  {group.items.map((c) => (
                    <div key={c.token} className="ds-swatch">
                      <div className="ds-swatch__chip" style={{ background: c.hex }} />
                      <div className="t-small" style={{ fontWeight: 500 }}>{c.role}</div>
                      <div className="t-caption">
                        {c.token} · {c.hex}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </Section>

          <Section id="typography" title="Typography" intro="Two families with clear jobs. Schibsted Grotesk runs the interface. Newsreader sets the book: chapter text, titles inside pages and covers.">
            <div className="ds-families">
              <Card>
                <div className="ds-family__sample">Aa</div>
                <div className="t-h3">Schibsted Grotesk</div>
                <p className="t-small t-secondary">Interface · 400, 500, 600</p>
              </Card>
              <Card>
                <div className="ds-family__sample" style={{ fontFamily: 'var(--font-book)' }}>Aa</div>
                <div className="t-h3" style={{ fontFamily: 'var(--font-book)' }}>Newsreader</div>
                <p className="t-small t-secondary">Book · 400, 600, italic</p>
              </Card>
            </div>
            <div className="ds-scale">
              {uiScale.map((t) => (
                <div key={t.label} className="ds-scale__row">
                  <div className="t-caption ds-scale__label">{t.label}</div>
                  <div className={t.cls}>{t.sample}</div>
                </div>
              ))}
            </div>
          </Section>

          <Section id="spacing" title="Spacing, radius, elevation" intro="A 4px base. Controls use 6px corners, cards 10px. Only books cast a shadow; everything else sits flat on the paper.">
            <div className="ds-spacing">
              {spacing.map((s, i) => (
                <div key={s} className="ds-spacing__row">
                  <span className="t-caption ds-spacing__label">--space-{i + 1}</span>
                  <span className="ds-spacing__bar" style={{ width: s }} />
                  <span className="t-caption">{s}px</span>
                </div>
              ))}
            </div>
            <div className="ds-radius">
              <div className="ds-radius__box" style={{ borderRadius: 'var(--radius-md)' }}>
                <span className="t-caption">Control · 6px</span>
              </div>
              <div className="ds-radius__box" style={{ borderRadius: 'var(--radius-lg)' }}>
                <span className="t-caption">Card · 10px</span>
              </div>
              <div className="ds-radius__box ds-radius__book">
                <span className="t-caption">Book</span>
              </div>
            </div>
          </Section>

          <Section id="components" title="Components">
            <Specimen label="Button · primary, secondary, ghost · sm, md, lg · loading">
              <div className="ds-row">
                <Button variant="primary" size="lg" iconRight={<IconArrowRight size={18} />}>
                  Write my book
                </Button>
                <Button variant="primary">Continue</Button>
                <Button variant="secondary" iconLeft={<IconDownload size={16} />}>
                  Download PDF
                </Button>
                <Button variant="ghost">Back</Button>
                <Button variant="primary" size="sm" loading>
                  Writing
                </Button>
              </div>
            </Specimen>

            <Specimen label="Field · default, with counter, error">
              <div className="ds-grid-2">
                <Field label="Book title" value={title} onChange={setTitle} placeholder="The 10-Minute Morning" maxLength={80} hint="You can change it later." />
                <Field label="Your angle" optional value={angle} onChange={setAngle} multiline hint="A story or tip only you know. We'll weave it in." />
                <Field label="What is your book about?" value="book" onChange={() => {}} error="Tell us a bit more, for example “a calm morning routine for busy parents”." />
              </div>
            </Specimen>

            <Specimen label="Chip · multi-select">
              <div className="ds-row">
                {[
                  ['Warm', <IconHeart size={14} key="h" />],
                  ['Expert', <IconSchool size={14} key="s" />],
                  ['Playful', <IconConfetti size={14} key="c" />],
                  ['Calm', <IconMoodSmile size={14} key="m" />],
                ].map(([label, icon]) => (
                  <Chip key={label as string} icon={icon} selected={tones.includes(label as string)} onClick={() => toggleTone(label as string)}>
                    {label}
                  </Chip>
                ))}
              </div>
            </Specimen>

            <Specimen label="Card · selectable">
              <div className="ds-grid-3">
                {['Grow my list', 'Sell it', 'Just for me'].map((p, i) => (
                  <Card key={p} selected={picked === i} onClick={() => setPicked(i)}>
                    <div className="t-h3" style={{ marginBottom: 4 }}>{p}</div>
                    <p className="t-small t-secondary">{['Share a link, collect emails.', 'EPUB and a store kit.', 'A PDF to print and share.'][i]}</p>
                  </Card>
                ))}
              </div>
            </Specimen>

            <Specimen label="Stepper · flow progress">
              <Stepper steps={['Idea', 'Brief', 'Title', 'Outline', 'Write', 'Share']} current={3} />
            </Specimen>

            <Specimen label="Build rail · live generation">
              <div style={{ maxWidth: 360 }}>
                <BuildRail
                  stages={[
                    { title: 'Cover designed', detail: 'Morning light, ink on cream', state: 'done' },
                    { title: 'Chapter 1 of 6 · Why mornings feel rushed', detail: '1,240 words', state: 'done' },
                    { title: 'Chapter 2 of 6 · The ten-minute rule', detail: 'Writing… about 20 seconds left', state: 'active' },
                    { title: 'Chapter 3 of 6 · Your first week', state: 'pending' },
                  ]}
                />
              </div>
            </Specimen>

            <Specimen label="Message · info, success, warning, error">
              <div className="ds-stack">
                <Message tone="info" title="Demo content">This prototype uses prepared text. Your topic is matched to the closest sample book.</Message>
                <Message tone="success" title="Saved in this browser">Sign in when you want to download or share.</Message>
                <Message tone="warning" title="Selling on Amazon?">KDP asks you to declare AI-generated text and images when you publish.</Message>
                <Message tone="error" title="Chapter 4 didn't finish" action={<Button size="sm" iconLeft={<IconSparkles size={14} />}>Try again</Button>}>
                  The rest of your book is safe.
                </Message>
              </div>
            </Specimen>

            <Specimen label="Toggle">
              <div style={{ maxWidth: 420 }}>
                <Toggle label="Ask for an email before reading" hint="Readers leave their email to open the book. You see the list in your account." checked={gate} onChange={setGate} />
              </div>
            </Specimen>

            <Specimen label="Dialog · sign in">
              <Button onClick={() => setDialog(true)}>Open dialog</Button>
              <Dialog open={dialog} onClose={() => setDialog(false)} title="Keep your book">
                <p className="t-secondary" style={{ marginBottom: 'var(--space-5)' }}>
                  Sign in to download and share it. Your book is already saved, nothing will be lost.
                </p>
                <div className="ds-stack">
                  <Button variant="primary" size="lg" onClick={() => setDialog(false)}>
                    Continue with Google
                  </Button>
                  <Button variant="secondary" size="lg" onClick={() => setDialog(false)}>
                    Email me a sign-in link
                  </Button>
                </div>
              </Dialog>
            </Specimen>
          </Section>

          <Section id="covers" title="Covers" intro="Every cover is built from two parts. The book's theme sets the palette and a motif drawn from the topic; the direction sets the composition. Three directions on three themes give nine different covers, not one template with new words.">
            <div className="ds-covers">
              <div />
              {coverDirections.map((d) => (
                <div key={d.id}>
                  <div className="t-h3">{d.name}</div>
                  <div className="t-small t-secondary">{d.note}</div>
                </div>
              ))}
              {sampleBooks.map((b) => (
                <Fragment key={b.id}>
                  <div className="ds-covers__label">
                    <div className="t-small" style={{ fontWeight: 500 }}>{b.theme.name}</div>
                    <div className="t-caption">{b.title}</div>
                  </div>
                  {coverDirections.map((d) => (
                    <Cover key={`${b.id}-${d.id}`} title={b.title} subtitle={b.subtitle} author={b.author} theme={b.theme} direction={d.id} width="100%" />
                  ))}
                </Fragment>
              ))}
            </div>
          </Section>

          <Section id="book-page" title="Book page" intro="The book's own typography: Newsreader at 17/1.65 on warm white, generous margins.">
            <BookPage chapter="Chapter 1" title="Why mornings feel rushed">
              <p>Most of us start the day already behind. The phone wakes up before we do, and by the time the kettle boils we have read three emails and one headline we wish we hadn't.</p>
              <p>This chapter is about the first ten minutes. Not a five-hour routine, not a cold shower at dawn. Just ten minutes that belong to you.</p>
              <blockquote>I lost forty minutes every morning to my phone until I tried this.</blockquote>
              <h3>What changes in ten minutes</h3>
              <p>Small, repeated starts shape the rest of the day more than one big effort on a Sunday.</p>
            </BookPage>
          </Section>
        </main>
      </div>
    </div>
  )
}
