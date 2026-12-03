export async function readCoverFile(file: File): Promise<string> {
  if (!/^image\/(jpeg|png|webp)$/.test(file.type)) throw new Error('Use a JPG, PNG or WebP image.')
  if (file.size > 15 * 1024 * 1024) throw new Error('This image is over 15 MB. Try a smaller file.')
  const url = URL.createObjectURL(file)
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const i = new Image()
      i.onload = () => resolve(i)
      i.onerror = () => reject(new Error('This file could not be opened as an image.'))
      i.src = url
    })
    if (img.naturalWidth < 600 || img.naturalHeight < 900) throw new Error(`This image is ${img.naturalWidth} × ${img.naturalHeight} px. Covers need at least 600 × 900, ideally 1600 × 2400.`)
    const w = 1200
    const h = 1800
    const canvas = document.createElement('canvas')
    canvas.width = w
    canvas.height = h
    const ctx = canvas.getContext('2d')
    if (!ctx) throw new Error('Your browser could not prepare the image.')
    const scale = Math.max(w / img.naturalWidth, h / img.naturalHeight)
    const dw = img.naturalWidth * scale
    const dh = img.naturalHeight * scale
    ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh)
    return canvas.toDataURL('image/jpeg', 0.86)
  } finally {
    URL.revokeObjectURL(url)
  }
}

export function ratioNote(file: File): Promise<string> {
  return new Promise((resolve) => {
    const url = URL.createObjectURL(file)
    const i = new Image()
    i.onload = () => {
      const r = i.naturalWidth / i.naturalHeight
      URL.revokeObjectURL(url)
      resolve(Math.abs(r - 2 / 3) > 0.04 ? 'Your image is not 2:3, so the edges are trimmed to fit.' : '')
    }
    i.onerror = () => {
      URL.revokeObjectURL(url)
      resolve('')
    }
    i.src = url
  })
}
