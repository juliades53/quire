import type { ChapterDef } from '../types'

export const kitchenChapters: ChapterDef[] = [
  {
    id: 'k1',
    title: "Nana's kitchen, before the recipes",
    summary: 'The small kitchen with the blue plates, the radio on the windowsill, and why nothing was ever measured.',
    sections: [
      {
        id: 'k1s1',
        heading: 'The blue plates',
        blocks: [
          { type: 'p', text: 'Nana’s kitchen was small enough that two people had to take turns opening the oven. The plates were blue and white, a wedding present she never stopped using, and by the time we were grown up there were only nine left, so somebody always ate from a soup bowl.' },
          { type: 'p', text: 'On Sundays the radio played on the windowsill, the window fogged up by eleven, and anyone who walked in was handed a spoon and asked whether it needed more salt. It always needed more salt.' },
        ],
        rewrites: {
          shorter: [{ type: 'p', text: 'Nana’s kitchen was tiny, the plates were blue and white, and on Sundays the window fogged up by eleven. Anyone who walked in was handed a spoon and asked about the salt.' }],
          simpler: [
            { type: 'p', text: 'Nana had a very small kitchen. She used the same blue and white plates for fifty years.' },
            { type: 'p', text: 'Every Sunday she cooked with the radio on. If you came in, she gave you a spoon to taste the food.' },
          ],
          example: [
            { type: 'p', text: 'Nana’s kitchen was small enough that two people had to take turns opening the oven.' },
            { type: 'tip', title: 'Christmas 1998', text: 'Fourteen people, nine blue plates. Uncle Tomas ate his pierogi out of a measuring jug and still says it was the best seat in the house.' },
            { type: 'p', text: 'Anyone who walked in was handed a spoon and asked whether it needed more salt.' },
          ],
        },
      },
      {
        id: 'k1s2',
        heading: 'A handful, a glass, until it looks right',
        blocks: [
          { type: 'p', text: 'Nana never measured anything. Flour was a handful, milk was a glass, and dough was done when it looked right. Writing these recipes down meant standing next to her with a scale and catching the handfuls before they went into the bowl.' },
          { type: 'p', text: 'So the measurements in this book are our best translation. Where she would have said “until it looks right”, we have kept that too, because she was usually right.' },
        ],
        rewrites: {
          shorter: [{ type: 'p', text: 'Nana never measured: a handful, a glass, until it looks right. The amounts in this book are our best translation, and we kept her words where they mattered.' }],
        },
      },
    ],
  },
  { id: 'k2', title: 'Sunday soup', summary: 'The chicken soup that started every Sunday, with the noodles she cut by hand.' },
  { id: 'k3', title: 'Pierogi for a crowd', summary: 'Potato and cheese pierogi, how to fold them, and how many to make for fourteen people.' },
  { id: 'k4', title: 'The birthday cake', summary: 'The same apple cake for every birthday for forty years, and the one year she tried chocolate.' },
  { id: 'k5', title: 'Pickles, jams and small things', summary: 'What filled the cellar every autumn, and the dumplings nobody could copy.' },
  { id: 'k6', title: 'What we cook now', summary: 'How the grandchildren changed the recipes, and the notes we want the next cooks to add.' },
  { id: 'k7', title: 'Holiday table', summary: 'The Christmas Eve dishes, in the order they come to the table.' },
  { id: 'k8', title: 'Letters and notes', summary: 'Her handwritten cards, copied as they are.' },
]
