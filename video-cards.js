import { videos } from './data/konten.js'
import { icon } from './icons.js'

const topics = [
  ['modus', 'Waspadai promosi', 'Megaphone'],
  ['dampak', 'Kenali kecanduan', 'Activity'],
  ['cegah', 'Cegah judi online', 'ShieldAlert'],
]

const cover = ([tone, label, symbol], id) => `<div class="video-cover ${tone}">
  <div class="video-art" aria-hidden="true">
    <svg class="video-pattern" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" fill="none">
      <circle cx="246" cy="100" r="48"/><circle cx="246" cy="100" r="70"/><circle cx="246" cy="100" r="92"/>
      <path d="M25 78h14m-7-7v14m265-48h14m-7-7v14M54 125h10m-5-5v10"/>
    </svg>
    <span class="video-emblem">${icon(symbol)}</span>
  </div>
  ${id ? `<img src="https://i.ytimg.com/vi/${id}/hqdefault.jpg" alt="" loading="lazy">` : ''}
  <span class="video-topic">${label}</span>
</div>`

export function videoGrid() {
  return `<div class="grid video-grid">${videos.map(([title, source, id], i) => {
    const search = `https://www.youtube.com/results?search_query=${encodeURIComponent(`${title} ${source}`)}`
    const play = `<span class="video-play">${icon('Play')}</span>`
    return `<article class="card video-card"><div class="video-media">
      ${id
        ? `<button class="video-trigger" type="button" data-video="${i}" aria-label="Putar ${title}">${cover(topics[i], id)}${play}</button>`
        : `<a class="video-trigger" href="${search}" target="_blank" rel="noopener" aria-label="Cari ${title} di YouTube (tab baru)">${cover(topics[i], id)}${play}<span class="video-destination">Cari di YouTube ${icon('ArrowUpRight')}</span></a>`}
      </div><h3>${title}</h3><p class="video-source">${source}</p>
    </article>`
  }).join('')}</div>`
}

document.addEventListener('error', event => {
  if (event.target.matches?.('.video-cover img')) event.target.hidden = true
}, true)

document.addEventListener('click', event => {
  const button = event.target.closest('[data-video]')
  if (!button) return
  const [title, , id] = videos[Number(button.dataset.video)]
  if (!id) return
  const frame = document.createElement('iframe')
  frame.src = `https://www.youtube-nocookie.com/embed/${encodeURIComponent(id)}?autoplay=1`
  frame.title = title
  frame.allow = 'autoplay; encrypted-media; picture-in-picture'
  frame.allowFullscreen = true
  button.replaceWith(frame)
  frame.focus()
})
