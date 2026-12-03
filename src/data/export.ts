import JSZip from 'jszip'
import type { BuiltChapter } from './assemble'
import type { Block, Draft } from './types'

function esc(s: string) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;')
}

function blockHtml(b: Block) {
  switch (b.type) {
    case 'p':
      return `<p>${esc(b.text)}</p>`
    case 'h':
      return `<h3>${esc(b.text)}</h3>`
    case 'quote':
      return `<blockquote><p>${esc(b.text)}</p></blockquote>`
    case 'list':
      return `<ul>${b.items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`
    case 'tip':
      return `<aside><p><strong>${esc(b.title)}.</strong> ${esc(b.text)}</p></aside>`
  }
}

export function slugify(s: string) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 40) || 'my-book'
}

function save(blob: Blob, name: string) {
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = name
  document.body.appendChild(a)
  a.click()
  a.remove()
  setTimeout(() => URL.revokeObjectURL(url), 2000)
}

export async function svgToPng(svg: SVGSVGElement, width = 1200) {
  const clone = svg.cloneNode(true) as SVGSVGElement
  clone.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  clone.setAttribute('width', String(width))
  clone.setAttribute('height', String(width * 1.5))
  const data = new XMLSerializer().serializeToString(clone)
  const img = new Image()
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(data)}`
  await img.decode()
  const canvas = document.createElement('canvas')
  canvas.width = width
  canvas.height = width * 1.5
  canvas.getContext('2d')!.drawImage(img, 0, 0, canvas.width, canvas.height)
  return new Promise<Blob>((resolve, reject) => canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('png'))), 'image/png'))
}

export async function downloadCoverPng(svg: SVGSVGElement, draft: Draft) {
  save(await svgToPng(svg), `${slugify(draft.title)}-cover.png`)
}

export async function downloadEpub(draft: Draft, chapters: BuiltChapter[], closing: string, coverSvg?: SVGSVGElement | null) {
  const zip = new JSZip()
  const id = `urn:uuid:${crypto.randomUUID?.() ?? Date.now()}`
  zip.file('mimetype', 'application/epub+zip', { compression: 'STORE' })
  zip.file(
    'META-INF/container.xml',
    `<?xml version="1.0"?><container version="1.0" xmlns="urn:oasis:names:tc:opendocument:xmlns:container"><rootfiles><rootfile full-path="OEBPS/content.opf" media-type="application/oebps-package+xml"/></rootfiles></container>`,
  )
  const css = `body{font-family:Georgia,serif;line-height:1.6;margin:5%}h1{font-size:1.6em;margin:2em 0 1em}h3{font-size:1.15em;margin:1.6em 0 .6em}blockquote{margin:1.2em 0;padding-left:1em;border-left:2px solid #5a5046;font-style:italic}aside{margin:1.2em 0;padding:.8em 1em;background:#f5f0e6}.eyebrow{font-family:sans-serif;font-size:.75em;letter-spacing:.08em;text-transform:uppercase;color:#5a5046}`
  zip.file('OEBPS/style.css', css)
  const page = (title: string, body: string) =>
    `<?xml version="1.0" encoding="utf-8"?><!DOCTYPE html><html xmlns="http://www.w3.org/1999/xhtml" xmlns:epub="http://www.idpf.org/2007/ops" lang="en"><head><title>${esc(title)}</title><link rel="stylesheet" href="style.css"/></head><body>${body}</body></html>`
  let hasCover = false
  if (coverSvg) {
    try {
      zip.file('OEBPS/cover.png', await svgToPng(coverSvg, 1000))
      zip.file('OEBPS/cover.xhtml', page('Cover', `<div style="text-align:center"><img src="cover.png" alt="${esc(draft.title)}" style="max-width:100%"/></div>`))
      hasCover = true
    } catch {
      hasCover = false
    }
  }
  zip.file('OEBPS/title.xhtml', page(draft.title, `<h1>${esc(draft.title)}</h1>${draft.subtitle ? `<p><em>${esc(draft.subtitle)}</em></p>` : ''}<p>${esc(draft.author)}</p>`))
  chapters.forEach((c) => {
    const body = `<p class="eyebrow">Chapter ${c.index + 1}</p><h1>${esc(c.item.title)}</h1>${c.sections.map((s) => `${s.heading ? `<h3>${esc(s.heading)}</h3>` : ''}${s.blocks.map(blockHtml).join('')}`).join('')}`
    zip.file(`OEBPS/ch${c.index + 1}.xhtml`, page(c.item.title, body))
  })
  zip.file('OEBPS/end.xhtml', page('Thank you', `<h1>Thank you for reading</h1><p>${esc(closing)}</p><p>${esc(draft.author)}</p><p class="eyebrow">Made with Quire</p>`))
  const items = [
    ...(hasCover ? ['<item id="cover-img" href="cover.png" media-type="image/png" properties="cover-image"/>', '<item id="cover" href="cover.xhtml" media-type="application/xhtml+xml"/>'] : []),
    '<item id="title" href="title.xhtml" media-type="application/xhtml+xml"/>',
    ...chapters.map((c) => `<item id="ch${c.index + 1}" href="ch${c.index + 1}.xhtml" media-type="application/xhtml+xml"/>`),
    '<item id="end" href="end.xhtml" media-type="application/xhtml+xml"/>',
    '<item id="nav" href="nav.xhtml" media-type="application/xhtml+xml" properties="nav"/>',
    '<item id="css" href="style.css" media-type="text/css"/>',
  ]
  const spine = [...(hasCover ? ['cover'] : []), 'title', ...chapters.map((c) => `ch${c.index + 1}`), 'end'].map((i) => `<itemref idref="${i}"/>`).join('')
  zip.file(
    'OEBPS/nav.xhtml',
    page('Contents', `<nav epub:type="toc"><h1>Contents</h1><ol>${chapters.map((c) => `<li><a href="ch${c.index + 1}.xhtml">${esc(c.item.title)}</a></li>`).join('')}</ol></nav>`),
  )
  zip.file(
    'OEBPS/content.opf',
    `<?xml version="1.0" encoding="utf-8"?><package xmlns="http://www.idpf.org/2007/opf" version="3.0" unique-identifier="bookid"><metadata xmlns:dc="http://purl.org/dc/elements/1.1/"><dc:identifier id="bookid">${id}</dc:identifier><dc:title>${esc(draft.title)}</dc:title><dc:creator>${esc(draft.author)}</dc:creator><dc:language>en</dc:language><meta property="dcterms:modified">${new Date().toISOString().slice(0, 19)}Z</meta></metadata><manifest>${items.join('')}</manifest><spine>${spine}</spine></package>`,
  )
  const blob = await zip.generateAsync({ type: 'blob', mimeType: 'application/epub+zip' })
  save(blob, `${slugify(draft.title)}.epub`)
}
