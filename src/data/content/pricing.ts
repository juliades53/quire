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
  {
    id: 'p2',
    title: 'Know your floor',
    summary: 'Work out the lowest number you can accept: costs, taxes, time off and the hours you never bill.',
    sections: [
      {
        id: 'p2s1',
        heading: 'The number under which you lose money',
        blocks: [
          { type: 'p', text: 'Your floor is not your price. It is the lowest rate at which the work still pays for your life. Below it, every new project makes you poorer, even when the calendar looks full.' },
          { type: 'p', text: 'To find it, start with a year, not an hour. Add what you want to take home, your taxes, your tools and software, insurance, a laptop every three years, and a small cushion for slow months.' },
        ],
      },
      {
        id: 'p2s2',
        heading: 'Divide by the hours you really sell',
        blocks: [
          { type: 'p', text: 'Most freelancers divide that total by forty hours a week. That is the mistake. Remove holidays, sick days, admin, sales calls and the gaps between projects, and most people bill between 900 and 1,200 hours a year.' },
          { type: 'tip', title: 'Quick check', text: 'Yearly total ÷ billable hours = your floor per hour. If a client offers less, the answer is no, however nice the project is.' },
          { type: 'p', text: 'Write the floor down somewhere you will see it before every quote. It is the one number you never negotiate.' },
        ],
      },
    ],
  },
  {
    id: 'p3',
    title: 'Price the outcome, not the hours',
    summary: 'Why hourly pricing punishes you for getting faster, and how to price what the work changes for the client.',
    sections: [
      {
        id: 'p3s1',
        heading: 'Hourly pricing punishes skill',
        blocks: [
          { type: 'p', text: 'When you charge by the hour, getting better at your job lowers your income. The logo that took you twenty hours in your first year takes eight now, and the client pays less for a better result.' },
          { type: 'p', text: 'Clients do not buy hours anyway. They buy a website that brings leads, a brand that lets them raise prices, a report they can show the board.' },
        ],
      },
      {
        id: 'p3s2',
        heading: 'Ask what the work changes',
        blocks: [
          { type: 'p', text: 'Before you quote, ask three questions: what happens if this project goes well, what does it cost you if it does not happen, and how will you know it worked.' },
          { type: 'list', items: ['If the answer is bigger than your fee by ten times, the price is easy to defend.', 'If it is not, the project may be too small to be worth a premium.', 'Either way, you now talk about results, not about your hours.'] },
        ],
      },
    ],
  },
  {
    id: 'p4',
    title: 'Three packages, one you want them to pick',
    summary: 'Build a simple, standard and premium option so clients compare your packages, not you and a competitor.',
    sections: [
      {
        id: 'p4s1',
        heading: 'Give a choice, not a yes or no',
        blocks: [
          { type: 'p', text: 'One price invites one question: is this too much? Three prices change the question to: which one is right for us? The client stops comparing you with someone cheaper and starts comparing you with yourself.' },
        ],
      },
      {
        id: 'p4s2',
        heading: 'How to build them',
        blocks: [
          { type: 'list', items: ['Simple: the smallest version that still solves the problem, priced just above your floor.', 'Standard: what most clients need, the one you want them to pick.', 'Premium: everything in standard plus speed, extra rounds or ongoing support, priced high enough that standard looks reasonable.'] },
          { type: 'p', text: 'Name each package by what it does for the client, not by size. "Launch ready" sells better than "Medium".' },
        ],
      },
    ],
  },
  {
    id: 'p5',
    title: 'Saying the number out loud',
    summary: 'Scripts for calls and emails, and how to stay quiet after you name the price.',
    sections: [
      {
        id: 'p5s1',
        heading: 'Say it once, then stop',
        blocks: [
          { type: 'p', text: 'The hardest part of pricing is the two seconds after you say the number. Most people fill the silence with a discount nobody asked for.' },
          { type: 'p', text: 'Say the price, say what it includes in one sentence, and stop talking. The silence feels long to you and normal to the client, who is just thinking.' },
        ],
      },
      {
        id: 'p5s2',
        heading: 'A script you can borrow',
        blocks: [
          { type: 'quote', text: 'For a full brand identity with two rounds of changes, the investment is €3,200. Most clients choose this option. Would you like me to send the details?' },
          { type: 'p', text: 'In an email, put the price in the first three lines. Hiding it at the bottom tells the client you are nervous about it.' },
        ],
      },
    ],
  },
  {
    id: 'p6',
    title: 'When they say it’s too expensive',
    summary: 'Separate budget problems from value problems, and what to cut instead of your rate.',
    sections: [
      {
        id: 'p6s1',
        heading: 'Two different problems',
        blocks: [
          { type: 'p', text: '"Too expensive" means one of two things. Either the client truly does not have the money, or they do not yet see why the work is worth it. The answer is different for each.' },
          { type: 'p', text: 'Ask: is it the total, or is it unclear what you get for it? Most people will tell you honestly.' },
        ],
      },
      {
        id: 'p6s2',
        heading: 'Cut scope, never your rate',
        blocks: [
          { type: 'p', text: 'If it is the budget, offer less work for less money: fewer pages, one round of changes, no source files. Your hourly value stays the same.' },
          { type: 'p', text: 'If it is value, go back to the outcome. Remind them what the project changes for their business and what it costs them to wait. Then let them decide.' },
        ],
      },
    ],
  },
  {
    id: 'p7',
    title: 'Raising rates with existing clients',
    summary: 'A respectful, well-timed message that keeps good clients and lets the wrong ones go.',
    sections: [
      {
        id: 'p7s1',
        heading: 'Timing and notice',
        blocks: [
          { type: 'p', text: 'Raise rates at natural breaks: the start of a year, the end of a project, a new scope. Give at least 30 days of notice so nobody feels trapped.' },
        ],
      },
      {
        id: 'p7s2',
        heading: 'The message',
        blocks: [
          { type: 'quote', text: 'From 1 March my rate for new work will be €65 an hour. I wanted you to hear it from me first, and anything we start before then stays at the current rate.' },
          { type: 'p', text: 'No long apology and no list of reasons. Good clients expect prices to grow with your skills. If one leaves over a fair increase, you have made room for one who values the work.' },
        ],
      },
    ],
  },
  {
    id: 'p8',
    title: 'Your pricing page in an afternoon',
    summary: 'What to show, what to hide and how to write a page that sells before the first call.',
    sections: [
      {
        id: 'p8s1',
        heading: 'Show a starting point',
        blocks: [
          { type: 'p', text: 'A "from €1,500" on your site does half the sales work for you. The people who cannot afford it stop writing, and the ones who write already accept the range.' },
          { type: 'list', items: ['Your three packages with a starting price each', 'What is included, in plain words', 'One sentence on who each package is for', 'A clear next step: book a call or send a brief'] },
        ],
      },
      {
        id: 'p8s2',
        heading: 'What to leave out',
        blocks: [
          { type: 'p', text: 'Leave out your hourly rate, long lists of tools, and every possible extra. A pricing page should help someone decide, not make them calculate.' },
        ],
      },
    ],
  },
  {
    id: 'p9',
    title: 'Retainers and repeat work',
    summary: 'Turn one-off projects into steady monthly income without becoming an employee.',
    sections: [
      {
        id: 'p9s1',
        heading: 'Sell the next month, not the next hour',
        blocks: [
          { type: 'p', text: 'At the end of a good project, the client often has more work than they know. Offer a fixed monthly package: a set number of days or tasks, a response time, and a price that is slightly lower than buying the same work one by one.' },
          { type: 'p', text: 'Keep a clear limit. A retainer without one turns into a job without a salary.' },
        ],
      },
    ],
  },
  {
    id: 'p10',
    title: 'Your pricing review, every six months',
    summary: 'A short checklist to keep your rate moving with your skills and the market.',
    sections: [
      {
        id: 'p10s1',
        heading: 'Twenty minutes, twice a year',
        blocks: [
          { type: 'list', items: ['Did your costs or taxes change? Update your floor.', 'Did more than 80% of clients say yes without a pause? You are too cheap.', 'Which package sells most? Make it the middle one.', 'What did you learn this year that clients now get for free?'] },
          { type: 'p', text: 'Put the next review in your calendar now. Prices that are never checked only move one way: down, against inflation.' },
        ],
      },
    ],
  },
]
