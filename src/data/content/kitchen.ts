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
  {
    id: 'k2',
    title: 'Sunday soup',
    summary: 'The chicken soup that started every Sunday, with the noodles she cut by hand.',
    sections: [
      {
        id: 'k2s1',
        heading: 'Before anyone woke up',
        blocks: [
          { type: 'p', text: 'The soup went on the stove at seven, before anyone else was awake. By the time we arrived the whole stairwell smelled of it, and the neighbours knew it was Sunday without looking at a calendar.' },
          { type: 'p', text: 'She never skimmed it in a hurry. "Soup tells you when it is ready," she said, and she meant the moment the broth turned clear and golden.' },
        ],
      },
      {
        id: 'k2s2',
        heading: 'How we make it now',
        blocks: [
          { type: 'list', items: ['1 whole chicken, about 1.5 kg', '2 carrots, 1 parsnip, half a celery root', '1 onion, burnt in a dry pan until black on one side', 'Salt, 5 peppercorns, 2 bay leaves, a handful of parsley'] },
          { type: 'p', text: 'Cover with cold water, bring it up slowly and keep it just below a boil for three hours. Add the vegetables for the last hour. Serve with thin egg noodles and more parsley than seems reasonable.' },
        ],
      },
    ],
  },
  {
    id: 'k3',
    title: 'Pierogi for a crowd',
    summary: 'Potato and cheese pierogi, how to fold them, and how many to make for fourteen people.',
    sections: [
      {
        id: 'k3s1',
        heading: 'The folding table',
        blocks: [
          { type: 'p', text: 'Pierogi were never made by one person. Nana rolled the dough, the aunts cut circles with a glass, and the children were allowed to pinch the edges as long as nothing leaked in the pot.' },
          { type: 'tip', title: 'How many', text: 'Twelve per adult, eight per child, and twenty extra for the people who say they are not hungry.' },
        ],
      },
      {
        id: 'k3s2',
        heading: 'Dough and filling',
        blocks: [
          { type: 'list', items: ['Dough: 500 g flour, 1 egg, a pinch of salt, about 250 ml warm water', 'Filling: 1 kg boiled potatoes, 400 g farmer’s cheese, 2 fried onions, salt and a lot of black pepper'] },
          { type: 'p', text: 'Boil in salted water until they float, then one more minute. Serve with the rest of the fried onion and a spoon of sour cream.' },
        ],
      },
    ],
  },
  {
    id: 'k4',
    title: 'The birthday cake',
    summary: 'The same apple cake for every birthday for forty years, and the one year she tried chocolate.',
    sections: [
      {
        id: 'k4s1',
        heading: 'Forty years of the same cake',
        blocks: [
          { type: 'p', text: 'Every birthday in our family had the same cake: apples from the garden, a thin layer of shortcrust, and a top that cracked in exactly the same places every time.' },
          { type: 'p', text: 'In 1994 she made a chocolate cake instead. Nobody complained, everybody was polite, and the next year the apple cake was back without a word.' },
        ],
      },
      {
        id: 'k4s2',
        heading: 'The recipe',
        blocks: [
          { type: 'list', items: ['300 g flour, 200 g cold butter, 100 g sugar, 2 egg yolks', '1.5 kg sour apples, grated, with cinnamon and a spoon of sugar', 'Bake at 180 °C for 50 minutes'] },
          { type: 'p', text: 'Let it rest overnight. It is better the next day, which is why she always baked it the day before.' },
        ],
      },
    ],
  },
  {
    id: 'k5',
    title: 'Pickles, jams and small things',
    summary: 'What filled the cellar every autumn, and the dumplings nobody could copy.',
    sections: [
      {
        id: 'k5s1',
        heading: 'The cellar in October',
        blocks: [
          { type: 'p', text: 'By October the cellar shelves were full: cucumbers with dill and garlic, plum jam that took two days, and jars with labels only she could read.' },
          { type: 'p', text: 'We still make the cucumbers. Three per jar of dill, two cloves of garlic, a horseradish leaf, and salt water that tastes like the sea.' },
        ],
      },
      {
        id: 'k5s2',
        heading: 'The dumplings',
        blocks: [
          { type: 'p', text: 'Her plum dumplings are the one recipe we never managed to copy. We have her notes, we follow them exactly, and they are good. They are just not hers.' },
        ],
      },
    ],
  },
  {
    id: 'k6',
    title: 'What we cook now',
    summary: 'How the grandchildren changed the recipes, and the notes we want the next cooks to add.',
    sections: [
      {
        id: 'k6s1',
        heading: 'Small changes',
        blocks: [
          { type: 'p', text: 'The soup now has ginger in it, the pierogi sometimes have spinach, and one of us makes the apple cake without sugar. Nana would have frowned, then asked for a second piece.' },
          { type: 'p', text: 'Recipes are not museum pieces. They stay alive because people change them a little, cook them often and argue about the salt.' },
        ],
      },
      {
        id: 'k6s2',
        heading: 'Your notes',
        blocks: [
          { type: 'p', text: 'These pages are left for you. Write down what you changed, who came to dinner, and what you would do differently next time.' },
        ],
      },
    ],
  },
  {
    id: 'k7',
    title: 'Holiday table',
    summary: 'The Christmas Eve dishes, in the order they come to the table.',
    sections: [
      {
        id: 'k7s1',
        heading: 'In the order they arrive',
        blocks: [
          { type: 'list', items: ['Beetroot soup with small mushroom dumplings', 'Pierogi with cabbage and mushrooms', 'Fried carp, which the children never eat', 'Poppy seed noodles and dried fruit compote'] },
          { type: 'p', text: 'There is always one extra plate on the table, for a guest who might knock. In our family, someone usually did.' },
        ],
      },
    ],
  },
  {
    id: 'k8',
    title: 'Letters and notes',
    summary: 'Her handwritten cards, copied as they are.',
    sections: [
      {
        id: 'k8s1',
        heading: 'In her words',
        blocks: [
          { type: 'quote', text: 'Salt at the end, not the start. Taste three times. If the kitchen is warm, the dough is lazy, so let it rest.' },
          { type: 'p', text: 'We found the cards in a biscuit tin after she was gone. They are short, a little bossy and full of crossed-out numbers. We copied them exactly, spelling and all.' },
        ],
      },
    ],
  },
]
