import type { ChapterDef } from '../types'

export const morningChapters: ChapterDef[] = [
  {
    id: 'm1',
    title: 'Why mornings feel rushed',
    summary: 'The day starts before we do. Why willpower is not the problem, and what ten minutes can change.',
    sections: [
      {
        id: 'm1s1',
        heading: 'The day starts before you do',
        blocks: [
          { type: 'p', text: 'Most of us start the day already behind. The phone wakes up before we do, and by the time the kettle boils we have read three emails, one headline we wish we had not, and a message from school about tomorrow.' },
          { type: 'p', text: 'None of this is a personal failing. A morning is the busiest crossing of the day: your body is still waking up, your family needs things, and every app on your phone has been waiting all night to get your attention first.' },
          { type: 'p', text: 'So the morning rushes you. You react to it instead of starting it, and that feeling of being one step behind tends to follow you until lunch.' },
        ],
        rewrites: {
          shorter: [
            { type: 'p', text: 'Most of us start the day already behind. The phone wakes up first, and before the kettle boils we have read three emails and a message from school.' },
            { type: 'p', text: 'That is not a personal failing. Mornings are simply crowded, and if you react to them instead of starting them, the rush follows you until lunch.' },
          ],
          simpler: [
            { type: 'p', text: 'Many people feel late from the moment they wake up. They check the phone in bed and see emails and news before they are even out of bed.' },
            { type: 'p', text: 'This is normal. Mornings are busy. Your body is still waking up, your family needs you, and your phone wants your attention.' },
            { type: 'p', text: 'When the morning controls you, you feel behind for the rest of the day.' },
          ],
          example: [
            { type: 'p', text: 'Most of us start the day already behind. The phone wakes up before we do, and by the time the kettle boils we have read three emails and one headline we wish we had not.' },
            { type: 'tip', title: 'A typical 7:00 a.m.', text: 'Alarm at 6:55. Phone in hand at 6:56. Two work emails, a group chat, the news. At 7:10 you are standing in the kitchen, already annoyed, and you have not said a word to anyone yet.' },
            { type: 'p', text: 'That is not a personal failing. Mornings are crowded, and if you react to them instead of starting them, the rush follows you until lunch.' },
          ],
        },
      },
      {
        id: 'm1s2',
        heading: "Why willpower isn't the problem",
        blocks: [
          { type: 'p', text: 'When a morning routine fails, we usually blame ourselves. We set the alarm for 5 a.m., promise a run and a journal, and give up by Thursday.' },
          { type: 'p', text: 'The routine did not fail because you are lazy. It failed because it was built for a perfect day, and most days are not perfect. A child is sick, a train is late, you slept four hours. A routine that needs a perfect day will break on an ordinary one.' },
        ],
        rewrites: {
          shorter: [{ type: 'p', text: 'Routines rarely fail because of willpower. They fail because they are built for a perfect day, and most days are ordinary.' }],
          simpler: [
            { type: 'p', text: 'If your routine stops working, it is not because you are weak.' },
            { type: 'p', text: 'Most routines are too big. They work on a good day and break on a hard one.' },
          ],
          example: [
            { type: 'p', text: 'When a morning routine fails, we usually blame ourselves.' },
            { type: 'tip', title: 'The Monday plan', text: 'Up at 5:00, run, shower, journal, read ten pages. It works on Monday. On Tuesday the baby wakes at 3:00. By Thursday the plan is gone, and so is the confidence that you can keep one.' },
            { type: 'p', text: 'The plan failed because it needed a perfect day.' },
          ],
        },
      },
      {
        id: 'm1s3',
        heading: 'What ten minutes can do',
        blocks: [
          { type: 'p', text: 'This book asks for ten minutes. Not an hour, not a new identity. Ten minutes that belong to you before the day starts asking for things.' },
          { type: 'p', text: 'Ten minutes is small enough to survive a bad night and big enough to change how the next hour feels. Done most days, it becomes the part of the morning you protect without thinking about it.' },
          { type: 'list', items: ['You decide how the day starts, not your phone.', 'You get one calm moment before the noise.', 'You finish the morning with something already done.'] },
        ],
        rewrites: {
          shorter: [{ type: 'p', text: 'This book asks for ten minutes a day: small enough to survive a bad night, big enough to change how the next hour feels.' }],
          simpler: [
            { type: 'p', text: 'You only need ten minutes.' },
            { type: 'p', text: 'Ten minutes is easy to keep, even on a hard day. And it helps you feel calm before the busy part starts.' },
          ],
        },
      },
    ],
  },
  {
    id: 'm2',
    title: 'The ten-minute rule',
    summary: 'Light, water and one line on paper. A routine small enough to keep on the worst morning of the week.',
    sections: [
      {
        id: 'm2s1',
        heading: 'Small enough to survive a bad night',
        blocks: [
          { type: 'p', text: 'The rule is simple: for the first ten minutes after you get up, you do three small things, in the same order, before anything else.' },
          { type: 'p', text: 'It has to be small because the worst morning of your week is the one that decides whether a routine lasts. If it works on that morning, it will work on the others.' },
        ],
      },
      {
        id: 'm2s2',
        heading: 'Light, water, one line',
        blocks: [
          { type: 'p', text: 'First, light. Open the curtains or step outside for a minute. Daylight tells your body that the day has started, and it does this better than coffee.' },
          { type: 'p', text: 'Second, water. A full glass, before coffee or tea. You have not had anything to drink for eight hours.' },
          { type: 'p', text: 'Third, one line. Write one sentence on paper: the one thing that would make today feel good. Not a to-do list. One line.' },
          { type: 'tip', title: 'Keep it visible', text: 'Leave the glass and a small notebook on the kitchen counter the night before. The fewer decisions in the morning, the better.' },
        ],
      },
      {
        id: 'm2s3',
        heading: 'When ten becomes five',
        blocks: [
          { type: 'p', text: 'Some mornings you will only have five minutes. Keep the order and shorten each step. Thirty seconds of light, half a glass, three words on paper. The habit is the order, not the length.' },
        ],
      },
    ],
  },
  {
    id: 'm3',
    title: 'Phone last, not first',
    summary: 'The first thing you look at sets the tone. How to move the phone without relying on willpower.',
    sections: [
      {
        id: 'm3s1',
        heading: 'The first input sets the tone',
        blocks: [
          { type: 'p', text: 'Whatever you look at first in the morning shapes the next hour. If it is an angry email, the day starts defensive. If it is daylight and a glass of water, it starts on your terms.' },
          { type: 'p', text: 'The goal is not to quit your phone. It is to make it the third or fourth thing you meet, not the first.' },
        ],
      },
      {
        id: 'm3s2',
        heading: 'Move the phone, not your morals',
        blocks: [
          { type: 'p', text: 'The easiest change is physical. Charge the phone outside the bedroom, or at least across the room. Use a cheap alarm clock instead.' },
          { type: 'list', items: ['Charge it in the kitchen or hallway.', 'Turn on Do Not Disturb until 8:00.', 'Move email and news off the first home screen.'] },
        ],
      },
      {
        id: 'm3s3',
        heading: 'What to do with the urge',
        blocks: [
          { type: 'p', text: 'You will still reach for it. When you notice the reach, finish your ten minutes first, then check. Most of the time, nothing urgent was waiting.' },
        ],
      },
    ],
  },
  {
    id: 'm4',
    title: "Tonight's tiny plan",
    summary: 'A calm morning is decided the evening before. The three-line plan and the one thing to lay out.',
    sections: [
      {
        id: 'm4s1',
        heading: 'Decide once, in the evening',
        blocks: [
          { type: 'p', text: 'Mornings are bad at decisions. Evenings are better. Five minutes before bed, make the choices your morning self would rather not make.' },
        ],
      },
      {
        id: 'm4s2',
        heading: 'The three-line plan',
        blocks: [
          { type: 'list', items: ['What time will I get up?', 'What is the first thing I will do after the ten minutes?', 'What can wait until tomorrow afternoon?'] },
          { type: 'p', text: 'Three lines on the same notebook page as tomorrow’s one line. That is the whole plan.' },
        ],
      },
      {
        id: 'm4s3',
        heading: 'Lay out the first step',
        blocks: [
          { type: 'p', text: 'Put the glass on the counter. Leave the notebook open. Hang the coat by the door. Every object you set out tonight is one decision you will not have to make at 7 a.m.' },
        ],
      },
    ],
  },
  {
    id: 'm5',
    title: 'When the morning goes sideways',
    summary: 'Sick kids, early flights and 3 a.m. wake-ups. The two-minute version and why missing a day is part of the plan.',
    sections: [
      {
        id: 'm5s1',
        heading: 'The two-minute version',
        blocks: [
          { type: 'p', text: 'Some mornings start in chaos. Keep a two-minute version ready: open one curtain, drink a few sips of water, say your one line out loud instead of writing it.' },
          { type: 'p', text: 'Two minutes keeps the chain going. The chain matters more than any single morning.' },
        ],
      },
      {
        id: 'm5s2',
        heading: 'Missing a day is part of the plan',
        blocks: [
          { type: 'p', text: 'You will miss days. Plan for it. The rule is never miss two in a row. One missed day is life. Two is the start of a new habit you did not choose.' },
          { type: 'quote', text: 'Never miss twice.' },
        ],
      },
    ],
  },
  {
    id: 'm6',
    title: 'Your first seven days',
    summary: 'A day-by-day start, how to tell it is working, and when to change the routine.',
    sections: [
      {
        id: 'm6s1',
        heading: 'Day by day',
        blocks: [
          { type: 'list', items: ['Day 1: Move the phone charger out of the bedroom.', 'Day 2: Light and water only.', 'Day 3: Add the one line.', 'Day 4: Write tonight’s three-line plan.', 'Day 5: Try the two-minute version on purpose.', 'Day 6: Do the full ten minutes without checking the phone after.', 'Day 7: Read back your six lines.'] },
        ],
      },
      {
        id: 'm6s2',
        heading: 'How to know it is working',
        blocks: [
          { type: 'p', text: 'You will not feel transformed. You will notice smaller things: fewer mornings that start with a sigh, the first hour going a little slower, a notebook with seven lines in it that are yours.' },
          { type: 'p', text: 'That is the point. A calmer start is not a big event. It is ten small minutes, kept.' },
        ],
      },
    ],
  },
  {
    id: 'm7',
    title: 'Mornings with other people',
    summary: 'Partners, kids and housemates. How to keep ten minutes when the house wakes up with you.',
    sections: [
      {
        id: 'm7s1',
        heading: 'Say it out loud',
        blocks: [
          { type: 'p', text: 'Ten quiet minutes are easier to keep when the people you live with know about them. Tell your partner or housemates what you are trying, and ask for the same ten minutes every day, not for silence all morning.' },
          { type: 'p', text: 'With small children, move the ten minutes, not the habit. Five minutes before they wake and five after breakfast still count.' },
        ],
      },
      {
        id: 'm7s2',
        heading: 'Invite them in',
        blocks: [
          { type: 'p', text: 'Some families end up sharing the routine: water, light and one line each in the same notebook. It does not have to be private to be yours.' },
        ],
      },
    ],
  },
  {
    id: 'm8',
    title: 'Beyond the first ten minutes',
    summary: 'Once the habit holds: adding movement, reading or a walk without losing what works.',
    sections: [
      {
        id: 'm8s1',
        heading: 'Add one thing at a time',
        blocks: [
          { type: 'p', text: 'When the ten minutes have held for three weeks, you can grow them. Add one thing only: a short walk, five pages of a book or a few stretches. Keep it for two weeks before you add anything else.' },
          { type: 'p', text: 'If the new part starts to feel heavy, drop it and keep the original ten minutes. The point was never a perfect morning, only one that starts on your terms.' },
        ],
      },
    ],
  },
]
