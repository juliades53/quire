const NBSP = ' '
const SHORT = /(^|[\s(“"‘])(a|an|the|to|of|in|on|at|by|for|and|or|but|if|is|it|as|so|no|my|we|I|A|An|The|To|Of|In|On|At|By|For|And|Or|But|If|It|As|So|No|My|We) /g
const SEP = / (·|—|–|&) /g
const BLOCK = new Set(['P', 'LI', 'H1', 'H2', 'H3', 'H4', 'BLOCKQUOTE', 'BUTTON', 'LABEL', 'A', 'SPAN', 'DIV', 'FIGCAPTION', 'DT', 'DD'])
const SKIP = new Set(['SCRIPT', 'STYLE', 'TEXTAREA', 'INPUT', 'CODE', 'PRE', 'OPTION'])

export function tidy(text: string, last = false) {
  let out = text.replace(SEP, `${NBSP}$1 `).replace(SHORT, (_, pre, word) => `${pre}${word}${NBSP}`).replace(SHORT, (_, pre, word) => `${pre}${word}${NBSP}`)
  if (last && out.length > 24) {
    const i = out.lastIndexOf(' ')
    const tail = out.slice(i + 1)
    if (i > 0 && tail.length <= 12 && !tail.includes(NBSP)) out = `${out.slice(0, i)}${NBSP}${tail}`
  }
  return out
}

function fix(node: Text) {
  const parent = node.parentElement
  if (!parent || SKIP.has(parent.tagName) || parent.closest('[contenteditable="true"], svg')) return
  const value = node.nodeValue ?? ''
  if (!value.includes(' ')) return
  const last = BLOCK.has(parent.tagName) && parent.lastChild === node
  const next = tidy(value, last)
  if (next !== value) node.nodeValue = next
}

function walk(root: Node) {
  if (root.nodeType === Node.TEXT_NODE) return fix(root as Text)
  const it = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  let n = it.nextNode()
  while (n) {
    fix(n as Text)
    n = it.nextNode()
  }
}

export function startTypography(root: HTMLElement) {
  walk(root)
  new MutationObserver((records) => {
    for (const r of records) {
      if (r.type === 'characterData') fix(r.target as Text)
      else r.addedNodes.forEach(walk)
    }
  }).observe(root, { subtree: true, childList: true, characterData: true })
}
