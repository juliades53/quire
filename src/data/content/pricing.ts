import type { ChapterDef } from '../types'

export const pricingChapters: ChapterDef[] = [
  {
    id: 'p1',
    title: 'Why your rate feels like a guess',
    summary: 'Where most freelance rates come from, and why copying someone else’s number keeps you underpaid.',
    sections: [
      {
        id: 'p1s1',
        heading: 'The number you picked in a hurry',
        blocks: [
          { type: 'p', text: 'Ask a new freelancer where their rate came from and you usually hear one of three answers: a friend charges that, it is what my old salary works out to per hour, or it felt like a number a client would not argue with.' },
          { type: 'p', text: 'All three are guesses. None of them starts with what you need to earn, what your work changes for the client, or how much time a project really takes once you add emails, revisions and invoicing.' },
        ],
        rewrites: {
          shorter: [{ type: 'p', text: 'Most freelance rates are guesses: a friend’s number, an old salary divided by hours, or whatever felt safe. None of them starts with what you need or what your work is worth.' }],
          simpler: [
            { type: 'p', text: 'Many freelancers choose a price without a plan.' },
            { type: 'p', text: 'They copy a friend, or divide their old salary by hours. This does not count the extra work, like emails and changes.' },
          ],
          example: [
            { type: 'p', text: 'Ask a new freelancer where their rate came from and you usually hear a guess.' },
            { type: 'tip', title: 'Lena, brand designer', text: 'Lena charged €35 an hour because her friend did. A logo took her 10 hours of design and another 8 of calls, emails and revisions she never billed. Her real rate was under €20.' },
            { type: 'p', text: 'The guess hid the time that never shows up on the invoice.' },
          ],
        },
      },
      {
        id: 'p1s2',
        heading: 'What a guess costs you',
        blocks: [
          { type: 'p', text: 'A low guess is expensive in quiet ways. You take more projects to make the same money, you have less time to do each one well, and clients learn to see you as the cheap option.' },
          { type: 'p', text: 'Raising a rate later is possible, but it is harder than starting at the right number. This book is about finding that number on purpose.' },
        ],
        rewrites: {
          shorter: [{ type: 'p', text: 'A low guess costs you time, quality and how clients see you. It is easier to start right than to raise prices later.' }],
        },
      },
    ],
  },
  { id: 'p2', title: 'Know your floor', summary: 'Work out the lowest number you can accept: costs, taxes, time off and the hours you never bill.' },
  { id: 'p3', title: 'Price the outcome, not the hours', summary: 'Why hourly pricing punishes you for getting faster, and how to price what the work changes for the client.' },
  { id: 'p4', title: 'Three packages, one you want them to pick', summary: 'Build a simple, standard and premium option so clients compare your packages, not you and a competitor.' },
  { id: 'p5', title: 'Saying the number out loud', summary: 'Scripts for calls and emails, and how to stay quiet after you name the price.' },
  { id: 'p6', title: 'When they say it’s too expensive', summary: 'Separate budget problems from value problems, and what to cut instead of your rate.' },
  { id: 'p7', title: 'Raising rates with existing clients', summary: 'A respectful, well-timed message that keeps good clients and lets the wrong ones go.' },
  { id: 'p8', title: 'Your pricing page in an afternoon', summary: 'What to show, what to hide and how to write a page that sells before the first call.' },
  { id: 'p9', title: 'Retainers and repeat work', summary: 'Turn one-off projects into steady monthly income without becoming an employee.' },
  { id: 'p10', title: 'Your pricing review, every six months', summary: 'A short checklist to keep your rate moving with your skills and the market.' },
]
