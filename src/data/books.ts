import { themes } from './themes'
import type { BookId, SampleBook } from './types'
import { morningChapters } from './content/morning'
import { pricingChapters } from './content/pricing'
import { kitchenChapters } from './content/kitchen'

export const books: Record<BookId, SampleBook> = {
  morning: {
    id: 'morning',
    theme: themes.morning,
    keywords: ['morning', 'routine', 'habit', 'habits', 'stress', 'sleep', 'calm', 'mindful', 'mindfulness', 'wellness', 'wellbeing', 'productivity', 'productive', 'burnout', 'focus', 'coach', 'coaching', 'health', 'healthy', 'meditation', 'energy', 'parent', 'parents', 'anxiety', 'self-care', 'yoga', 'fitness', 'mindset', 'balance', 'time', 'life', 'happiness', 'motivation', 'journal', 'therapy'],
    titleIdeas: [
      { title: 'The 10-Minute Morning', subtitle: 'A calmer start for busy people' },
      { title: 'Before the Inbox', subtitle: 'Ten quiet minutes that change your day' },
      { title: 'Slow Start', subtitle: 'A morning routine you can actually keep' },
      { title: 'Morning, First', subtitle: 'Take back the first hour of your day' },
    ],
    audienceIdeas: ['Busy parents with young kids', 'Professionals who start the day on email', 'People coming back from burnout'],
    defaultPurpose: 'list',
    defaultTones: ['Warm', 'Calm'],
    sampleAuthor: 'Maya Lin',
    outline: morningChapters.slice(0, 6),
    extraChapters: morningChapters.slice(6),
    closing: {
      list: 'Want help making it stick? Join the free 7-day morning challenge.',
      sell: 'If this book helped, a short review means a lot.',
      self: 'Thank you for reading.',
    },
    storeBlurb:
      'Most of us start the day already behind. The 10-Minute Morning is a short, practical guide to taking back the first ten minutes of your day: no 5 a.m. alarms, no cold showers, just a small routine that survives real life with kids, inboxes and bad sleep.',
  },
  pricing: {
    id: 'pricing',
    theme: themes.pricing,
    keywords: ['price', 'prices', 'pricing', 'rate', 'rates', 'freelance', 'freelancer', 'freelancers', 'freelancing', 'business', 'client', 'clients', 'money', 'marketing', 'sell', 'selling', 'sales', 'career', 'startup', 'consulting', 'consultant', 'designer', 'designers', 'agency', 'income', 'hustle', 'brand', 'branding', 'entrepreneur', 'invoice', 'portfolio', 'small business', 'shop', 'etsy', 'leadership', 'negotiation', 'linkedin'],
    titleIdeas: [
      { title: 'Price Like a Pro', subtitle: "A freelancer's guide to setting rates" },
      { title: 'Worth It', subtitle: 'How to charge what your work is worth' },
      { title: 'The Rate Card', subtitle: 'Pricing for designers, writers and makers' },
      { title: 'Stop Guessing', subtitle: 'A simple system for freelance pricing' },
    ],
    audienceIdeas: ['New freelancers in their first year', 'Designers and writers who undercharge', 'Side hustlers going full-time'],
    defaultPurpose: 'sell',
    defaultTones: ['Expert', 'Direct'],
    sampleAuthor: 'Sam Okafor',
    outline: pricingChapters.slice(0, 6),
    extraChapters: pricingChapters.slice(6),
    closing: {
      list: 'Get the free pricing calculator that goes with this book.',
      sell: 'If this book helped you raise your rates, a short review helps other freelancers find it.',
      self: 'Thank you for reading.',
    },
    storeBlurb:
      'Your rate should not be a guess. Price Like a Pro walks freelancers through finding their floor, pricing the outcome instead of the hours, building three packages and saying the number out loud without flinching.',
  },
  kitchen: {
    id: 'kitchen',
    theme: themes.kitchen,
    keywords: ['recipe', 'recipes', 'cook', 'cooking', 'cookbook', 'food', 'family', 'kitchen', 'bake', 'baking', 'grandma', 'grandmother', 'nana', 'mom', 'mother', 'memoir', 'memories', 'story', 'stories', 'travel', 'garden', 'gardening', 'wedding', 'kids', 'children', 'history', 'holiday', 'holidays', 'christmas', 'dinner', 'soup', 'cake', 'pet', 'dog', 'home', 'gift'],
    titleIdeas: [
      { title: "Sunday at Nana's", subtitle: 'Our family recipes' },
      { title: "Nana's Table", subtitle: 'Recipes and stories from our kitchen' },
      { title: 'Pass the Pierogi', subtitle: 'A family cookbook' },
      { title: 'What We Cook', subtitle: 'Three generations of family recipes' },
    ],
    audienceIdeas: ['My children and grandchildren', 'Cousins scattered across countries', "Anyone who ate at Nana's table"],
    defaultPurpose: 'self',
    defaultTones: ['Warm', 'Playful'],
    sampleAuthor: 'The Novak family',
    outline: kitchenChapters.slice(0, 6),
    extraChapters: kitchenChapters.slice(6),
    closing: {
      list: 'Want the printable recipe cards? Leave your email and they are yours.',
      sell: 'If you cooked from this book, a short review helps other families find it.',
      self: 'Cook these, change them, and write your own notes in the margins.',
    },
    storeBlurb:
      "Every family has a table everyone remembers. Sunday at Nana's collects the soups, pierogi and birthday cakes from ours, with the stories that came with them.",
  },
}

export const toneOptions = ['Warm', 'Expert', 'Playful', 'Calm', 'Direct']

const purposeChapters = { list: 6, sell: 8, self: 6 }

export function chapterCount(purpose: keyof typeof purposeChapters) {
  return purposeChapters[purpose]
}

export function defaultOutline(id: BookId, purpose: keyof typeof purposeChapters) {
  const b = books[id]
  const all = [...b.outline, ...b.extraChapters]
  return all.slice(0, purposeChapters[purpose]).map(({ id, title, summary }) => ({ id, title, summary }))
}

export function findChapter(bookId: BookId, chapterId: string) {
  const b = books[bookId]
  return [...b.outline, ...b.extraChapters].find((c) => c.id === chapterId)
}

export function matchBook(text: string): { id: BookId; close: boolean } {
  const lower = ` ${text.toLowerCase()} `
  let best: BookId = 'morning'
  let bestScore = 0
  for (const b of Object.values(books)) {
    const score = b.keywords.reduce((n, k) => (lower.includes(k) ? n + (lower.includes(` ${k}`) ? 2 : 1) : n), 0)
    if (score > bestScore) {
      best = b.id
      bestScore = score
    }
  }
  return { id: best, close: bestScore >= 2 }
}

export type IdeaCheck = { ok: true } | { ok: false; message: string }

export function checkIdea(raw: string): IdeaCheck {
  const text = raw.trim()
  if (!text) return { ok: false, message: 'Start with one sentence about your book.' }
  const words = text.split(/\s+/).filter((w) => /[a-z]/i.test(w))
  const readable = words.filter((w) => /[aeiouy]/i.test(w) && !/(.)\1{3,}/.test(w))
  if (words.length && readable.length / words.length < 0.6) {
    return { ok: false, message: "That doesn't read like a topic yet. Try a short sentence, like “a calm morning routine for busy parents”." }
  }
  if (words.length < 3) {
    return { ok: false, message: 'Tell us a little more: who is it for, or what will they learn? For example “how new freelancers can set their rates”.' }
  }
  return { ok: true }
}

export function topicFromIdea(idea: string) {
  const t = idea.trim().replace(/\s+/g, ' ').replace(/[.!]+$/, '')
  return t.charAt(0).toUpperCase() + t.slice(1)
}
