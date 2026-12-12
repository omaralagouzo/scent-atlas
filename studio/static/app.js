/* Scent Atlas Studio: one file, no build step. Hash routes: #/ board, #/p/<id> post, #/ideas (the idea bucket), #/grid, #/results, #/settings. */
'use strict'

const $app = document.getElementById('app')
const mem = { get: (k, d) => { try { return localStorage.getItem(k) ?? d } catch { return d } }, set: (k, v) => { try { localStorage.setItem(k, v) } catch {} } }
const S = { auth: null, board: null, ideas: null, ideaCat: mem.get('studio.ideaCat', 'all'), ideaStatus: mem.get('studio.ideaStatus', 'open'), ideaQ: '', ideaOpen: null, filter: mem.get('studio.filter', 'todo'), series: mem.get('studio.series', 'all'), q: '', variant: {}, files: new Map(), nextPick: null, showAll: {} }

/* ---------------------------------------------------------------- helpers */
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]))
const plural = (n, one, many) => `${n} ${n === 1 ? one : (many || one + 's')}`
const dur = (s) => (s ? `${Math.floor(s / 60)}:${String(Math.round(s % 60)).padStart(2, '0')}` : '')
const mb = (b) => (b ? `${(b / 1048576).toFixed(b > 1e8 ? 0 : 1)} MB` : '')
const fmtN = (n) => (n == null ? '–' : n >= 1e6 ? `${(n / 1e6).toFixed(n >= 1e7 ? 0 : 1)}M` : n >= 1e4 ? `${Math.round(n / 1e3)}K` : n >= 1e3 ? `${(n / 1e3).toFixed(1)}K` : `${Math.round(n * 10) / 10}`)
function ago(ts) {
  if (!ts) return ''
  const d = (Date.now() / 1000 - ts)
  if (d < 60) return 'just now'
  if (d < 3600) return `${Math.floor(d / 60)} min ago`
  if (d < 86400) return `${Math.floor(d / 3600)} h ago`
  if (d < 86400 * 7) return `${Math.floor(d / 86400)} d ago`
  return new Date(ts * 1000).toLocaleDateString(undefined, { day: 'numeric', month: 'short' })
}
const day = (iso) => (iso ? new Date(iso + 'T12:00:00').toLocaleDateString(undefined, { weekday: 'short', day: 'numeric', month: 'short' }) : '')
const isPhone = () => matchMedia('(max-width: 760px)').matches
const canShareFiles = () => !!(navigator.canShare && navigator.share) && /iPhone|iPad|iPod|Android/i.test(navigator.userAgent)

const I = {
  back: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 18-6-6 6-6"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"/><circle cx="12" cy="12" r="3"/></svg>',
  check: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5 10 17 19 7.5"/></svg>',
  save: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3v12m0 0 4.5-4.5M12 15l-4.5-4.5M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2"/></svg>',
  copy: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="8" y="8" width="13" height="13" rx="3"/><path d="M16 8V6a3 3 0 0 0-3-3H6a3 3 0 0 0-3 3v7a3 3 0 0 0 3 3h2"/></svg>',
  image: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="4"/><circle cx="9" cy="9" r="2"/><path d="m21 15-5-5L5 21"/></svg>',
  board: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="9" rx="2"/><rect x="14" y="3" width="7" height="5" rx="2"/><rect x="14" y="12" width="7" height="9" rx="2"/><rect x="3" y="16" width="7" height="5" rx="2"/></svg>',
  grid: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><rect x="3" y="3" width="18" height="18" rx="4"/><path d="M9 3v18M15 3v18M3 9h18M3 15h18"/></svg>',
  chart: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/></svg>',
  gear: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1Z"/></svg>',
  link: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1"/><path d="M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1"/></svg>',
  reel: '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 3h10a4 4 0 0 1 4 4v10a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V7a4 4 0 0 1 4-4Zm3 6.2v5.6a.6.6 0 0 0 .9.5l4.6-2.8a.6.6 0 0 0 0-1l-4.6-2.8a.6.6 0 0 0-.9.5Z"/></svg>',
  note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M12 8v5M12 16.5v.5"/></svg>',
  bulb: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.7.5 1.1 1.3 1.1 2.2h5c0-.9.4-1.7 1.1-2.2A6 6 0 0 0 12 3Z"/></svg>',
}

function toast(msg) {
  const t = document.getElementById('toast')
  t.textContent = msg
  t.classList.add('on')
  clearTimeout(toast.t)
  toast.t = setTimeout(() => t.classList.remove('on'), 1900)
}

async function copy(text, what = 'Copied') {
  try {
    await navigator.clipboard.writeText(text)
  } catch {
    const ta = Object.assign(document.createElement('textarea'), { value: text })
    ta.style.cssText = 'position:fixed;opacity:0'
    document.body.appendChild(ta)
    ta.select()
    document.execCommand('copy')
    ta.remove()
  }
  if (navigator.vibrate) navigator.vibrate(12)
  toast(what)
  const b = document.activeElement
  if (b && b.tagName === 'BUTTON' && !b.dataset.was) {
    b.dataset.was = b.innerHTML
    b.innerHTML = `${I.check}Copied`
    b.classList.add('copied')
    setTimeout(() => { b.innerHTML = b.dataset.was; delete b.dataset.was; b.classList.remove('copied') }, 1400)
  }
}

async function api(path, opts = {}) {
  const init = { credentials: 'same-origin', headers: { 'X-Studio': '1' }, ...opts }
  if (opts.json !== undefined) {
    init.method = init.method || 'POST'
    init.headers['Content-Type'] = 'application/json'
    init.body = JSON.stringify(opts.json)
  }
  const r = await fetch(path, init)
  if (r.status === 401 && !path.startsWith('/api/auth')) {
    S.auth = await (await fetch('/api/auth')).json()
    renderLock()
    throw new Error('signed out')
  }
  const data = r.headers.get('content-type')?.includes('json') ? await r.json() : null
  if (!r.ok) throw new Error(data?.detail || `Error ${r.status}`)
  return data
}

/* ---------------------------------------------------------------- data */
const posts = () => S.board?.posts || []
const seriesMap = () => Object.fromEntries((S.board?.series || []).map((s) => [s.id, s]))
const findPost = (id) => posts().find((p) => p.id === id)
const openNotes = (p) => p.feedback.filter((f) => f.status === 'open')
const trialsLeft = (p) => p.trials.filter((t) => t.state === 'ready').length
const allDone = (p) => p.state !== 'ready' && p.trials.every((t) => t.state !== 'ready')
const variants = (p) => [{ id: 'main', label: 'Main', name: 'Main post', state: p.state, video: p.video, cover: p.cover, hook: p.hook, posted_at: p.posted_at, posted_url: p.posted_url },
  ...p.trials.map((t) => ({ id: t.id, label: t.label, name: `Trial ${t.label}`, state: t.state, video: t.video, cover: t.cover, hook: t.hook, super_hook: t.super_hook, idea: t.idea, posted_at: t.posted_at, posted_url: t.posted_url }))]
const upNext = () => posts().filter((p) => p.state === 'ready').sort((a, b) => (a.made || '').localeCompare(b.made || '') || a.created_at - b.created_at)
function replacePost(p) {
  const i = S.board.posts.findIndex((x) => x.id === p.id)
  if (i >= 0) S.board.posts[i] = p
}
function seriesLabel(p) {
  const s = seriesMap()[p.series]
  if (!s || p.series === 'standalone') return s?.name || ''
  return p.episode ? `${s.name} · ${p.episode}` : s.name
}

/** The board's order (series by their sort, newest episode first) under the current filter: prev/next follow it. */
function boardList(filter = S.filter) {
  const q = S.q.trim().toLowerCase()
  const match = (p) => {
    if (filter === 'todo' && allDone(p)) return false
    if (filter === 'posted' && p.state !== 'posted') return false
    if (S.series !== 'all' && p.series !== S.series) return false
    if (q && !`${p.title} ${p.hook} ${p.caption} ${seriesLabel(p)}`.toLowerCase().includes(q)) return false
    return true
  }
  const order = (S.board?.series || []).map((s) => s.id)
  const rank = (k) => order.indexOf(k) + 1 || 99
  return posts().filter(match).sort((a, b) => rank(a.series) - rank(b.series) || (b.episode ?? 0) - (a.episode ?? 0) || (b.made || '').localeCompare(a.made || ''))
}
function navFor(id) {
  let list = boardList(), ctx = { todo: 'To post', posted: 'Posted', all: 'All' }[S.filter]
  if (!list.some((p) => p.id === id)) { list = boardList('all'); ctx = 'All' }
  if (!list.some((p) => p.id === id)) { list = posts(); ctx = 'All' }
  const i = list.findIndex((p) => p.id === id)
  return { i, n: list.length, prev: list[i - 1] || null, next: list[i + 1] || null, ctx, list }
}
const go = (p, dir) => { if (!p) return; S.navDir = dir; location.hash = `#/p/${encodeURIComponent(p.id)}` }

/* ---------------------------------------------------------------- lock */
function renderLock(err = '') {
  const first = !S.auth?.password_set
  document.title = 'Scent Atlas Studio'
  $app.innerHTML = `
  <div class="lock"><div class="lock-card">
    <img class="lock-mark" src="/static/icon.svg" alt="">
    <h1>${first ? 'Welcome to <em class="serif" style="color:var(--ember6)">Studio</em>' : 'Studio'}</h1>
    <p>${first ? 'Choose the password for this page. It stays the password from now on.' : 'Your posting desk.'}</p>
    <form id="lf" autocomplete="on">
      <input type="text" name="username" value="owner" autocomplete="username" class="sr" tabindex="-1" aria-hidden="true">
      <div class="pw">
        <input id="pw" type="password" name="password" placeholder="${first ? 'Set password' : 'Password'}" aria-label="${first ? 'Set password' : 'Password'}"
          autocomplete="${first ? 'new-password' : 'current-password'}" autofocus required minlength="4" enterkeyhint="go">
        <button type="button" class="eye" aria-label="Show password">${I.eye}</button>
      </div>
      <div class="err" id="lerr">${esc(err)}</div>
      <button class="btn primary lg block" type="submit">${first ? 'Set password and enter' : 'Enter'}</button>
    </form>
    <small>${first ? 'Private page: not listed, not indexed. One password, remembered on this device for a year.' : 'Remembered on this device for a year.'}</small>
  </div></div>`
  const f = document.getElementById('lf'), pw = document.getElementById('pw')
  f.querySelector('.eye').onclick = () => { pw.type = pw.type === 'password' ? 'text' : 'password'; pw.focus() }
  f.onsubmit = async (e) => {
    e.preventDefault()
    const btn = f.querySelector('button[type=submit]')
    btn.disabled = true
    try {
      await api(first ? '/api/auth/setup' : '/api/auth/login', { json: { password: pw.value } })
      if (first) toast('Password set. Welcome in.')
      S.auth = { password_set: true, signed_in: true }
      await load()
      route()
    } catch (ex) {
      btn.disabled = false
      document.getElementById('lerr').textContent = ex.message
      const card = document.querySelector('.lock-card')
      card.classList.remove('shake'); void card.offsetWidth; card.classList.add('shake')
      pw.select()
    }
  }
  setTimeout(() => pw.focus(), 50)
}

/* ---------------------------------------------------------------- shell */
function shell(tab, inner) {
  const todo = posts().filter((p) => p.state === 'ready').length
  const navs = [['board', '#/', 'Board', I.board], ['ideas', '#/ideas', 'Ideas', I.bulb], ['grid', '#/grid', 'Grid', I.grid], ['results', '#/results', 'Results', I.chart], ['settings', '#/settings', 'Settings', I.gear]]
  return `
  <header class="top"><div class="top-in">
    <a class="brand" href="#/"><img src="/static/icon.svg" alt=""><b>Scent Atlas</b><span>Studio</span></a>
    <nav class="nav">${navs.map(([k, h, l]) => `<a href="${h}" class="${tab === k ? 'on' : ''}">${l}</a>`).join('')}</nav>
  </div></header>
  <main>${inner}</main>
  <nav class="tabbar">${navs.map(([k, h, l, ic]) => `<a href="${h}" class="${tab === k ? 'on' : ''}">${ic}<span>${l}</span>${k === 'board' && todo ? `<i class="dot">${todo}</i>` : ''}</a>`).join('')}</nav>`
}

function cover(p, v, cls = '') {
  const c = (v && v.cover) || p.cover || (p.images && p.images[0])
  const d = (v && v.video?.duration) || p.video?.duration
  return `<div class="cv ${cls}">${c ? `<img loading="lazy" src="${c.url}" alt="">` : `<div class="ph">${esc(p.title)}</div>`}${d ? `<span class="dur">${dur(d)}</span>` : ''}</div>`
}

function statusBadge(p) {
  if (p.state === 'posted') return `<span class="badge posted">${I.check}Posted</span>`
  if (p.state === 'skipped') return '<span class="badge skipped">Skipped</span>'
  return ''
}

function postCard(p, i = 0) {
  const notes = openNotes(p).length
  const tdots = p.trials.length ? `<span class="tdots" title="Trial reels posted">${p.trials.map((t) => `<i class="${t.state !== 'ready' ? 'on' : ''}"></i>`).join('')}</span>` : ''
  return `<a class="card" href="#/p/${encodeURIComponent(p.id)}" style="animation-delay:${Math.min(i, 12) * 25}ms">
    <div style="position:relative">${statusBadge(p)}${notes ? `<span class="badge note">${plural(notes, 'note')}</span>` : ''}${cover(p)}</div>
    <div class="meta"><div class="t">${esc(p.title)}</div>
    <div class="s">${esc(seriesLabel(p) || day(p.made))}${p.trials.length ? ` · ${tdots}` : ''}</div></div></a>`
}

/* ---------------------------------------------------------------- board */
function viewBoard() {
  const all = posts()
  if (!all.length) {
    return shell('board', `<div class="empty"><h3>Nothing here yet</h3><p>Finished videos appear here as soon as a Claude session publishes them.</p></div>`)
  }
  const ready = all.filter((p) => p.state === 'ready')
  const trialsWaiting = all.reduce((n, p) => n + trialsLeft(p), 0)
  const posted = all.filter((p) => p.state === 'posted')
  const notes = all.reduce((n, p) => n + openNotes(p).length, 0)
  const next = upNext()[0]
  const h = new Date().getHours()
  const greet = h < 5 ? 'Up late' : h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'

  const shown = boardList()
  const counts = { todo: all.filter((p) => !allDone(p)).length, posted: posted.length, all: all.length }
  const sm = seriesMap()
  const order = (S.board.series || []).map((s) => s.id)
  const groups = {}
  for (const p of shown) (groups[p.series] = groups[p.series] || []).push(p)
  const gkeys = Object.keys(groups).sort((a, b) => (order.indexOf(a) + 1 || 99) - (order.indexOf(b) + 1 || 99))
  const usedSeries = order.filter((id) => all.some((p) => p.series === id))

  const sections = gkeys.map((k) => {
    const list = groups[k].sort((a, b) => (b.episode ?? 0) - (a.episode ?? 0) || (b.made || '').localeCompare(a.made || ''))
    const inSeries = all.filter((p) => p.series === k)
    const done = inSeries.filter((p) => p.state === 'posted').length
    const s = sm[k] || { name: k, promise: '' }
    return `<section class="series">
      <div class="series-h"><div><h3>${esc(s.name)}</h3>${s.promise ? `<p>${esc(s.promise)}</p>` : ''}</div>
        <div class="prog">${done} of ${inSeries.length} posted<div class="bar"><i style="width:${inSeries.length ? (done / inSeries.length) * 100 : 0}%"></i></div></div></div>
      <div class="grid">${list.map(postCard).join('')}</div></section>`
  }).join('')

  const quiet = new Set(['video_uploaded', 'cover_uploaded', 'trial_added'])
  const ev = (S.board.events || []).filter((e) => e.post_id && findPost(e.post_id) && !quiet.has(e.kind)).slice(0, 8)
  const evText = (e) => {
    const p = findPost(e.post_id), v = e.variant && e.variant !== 'main' ? p.trials.find((t) => t.id === e.variant) : null
    const name = `<a href="#/p/${encodeURIComponent(p.id)}">${esc(p.title)}</a>${v ? ` · trial ${esc(v.label)}` : ''}`
    switch (e.kind) {
      case 'published': return `${name} arrived`
      case 'new_version': return `${name}: new version ${esc(e.data.version || '')}`
      case 'video_uploaded': return `${name}: video uploaded`
      case 'cover_uploaded': return `${name}: cover uploaded`
      case 'trial_added': return `${name}: trial reel added`
      case 'state_posted': return `${name} marked posted`
      case 'state_ready': return `${name} back to ready`
      case 'state_skipped': return `${name} skipped`
      case 'feedback': return `Note on ${name}`
      case 'feedback_done': return `Claude answered your note on ${name}`
      case 'metrics': return `Results logged for ${name}`
      default: return `${name}: ${esc(e.kind)}`
    }
  }

  return shell('board', `
  <div class="hello"><div><h1>${greet}<em>.</em></h1>
    <p>${ready.length ? `${plural(ready.length, 'post')} ready${trialsWaiting ? ` and ${plural(trialsWaiting, 'trial reel')} waiting` : ''}.` : 'Everything is posted. Ask Claude for the next one.'}</p></div></div>
  <div class="stats">
    <a class="stat hot" href="#/" data-f="todo"><b>${ready.length}</b><span>Ready to post</span></a>
    <a class="stat" href="#/" data-f="todo"><b>${trialsWaiting}</b><span>Trial reels waiting</span></a>
    <a class="stat good" href="#/" data-f="posted"><b>${posted.length}</b><span>Posted</span></a>
    <a class="stat" href="#/results"><b>${notes}</b><span>${notes === 1 ? 'Note' : 'Notes'} for Claude</span></a>
  </div>
  ${next ? `<div class="next">
    <a href="#/p/${encodeURIComponent(next.id)}">${cover(next)}</a>
    <div><div class="kick">Up next${seriesLabel(next) ? ` · ${esc(seriesLabel(next))}` : ''}</div>
      <h2>${esc(next.title)}</h2>
      <p class="hook">${esc(next.hook)}</p>
      <div class="row"><a class="btn primary" href="#/p/${encodeURIComponent(next.id)}">Post it</a>
      ${next.trials.length ? `<span class="pill">${plural(next.trials.length, 'trial reel')}</span>` : ''}
      ${next.video?.duration ? `<span class="pill">${dur(next.video.duration)}</span>` : ''}</div></div>
  </div>` : ''}
  <div class="controls">
    <div class="seg" role="tablist">${[['todo', 'To post'], ['posted', 'Posted'], ['all', 'All']].map(([k, l]) => `<button data-filter="${k}" class="${S.filter === k ? 'on' : ''}">${l}<i>${counts[k]}</i></button>`).join('')}</div>
    <input class="search" type="search" placeholder="Search" value="${esc(S.q)}" id="q" aria-label="Search posts">
  </div>
  <div class="chips">${[['all', 'All series'], ...usedSeries.map((id) => [id, sm[id]?.name || id])].map(([id, l]) => `<button class="chip ${S.series === id ? 'on' : ''}" data-series="${id}">${esc(l)}${id !== 'all' ? `<i>${all.filter((p) => p.series === id).length}</i>` : ''}</button>`).join('')}</div>
  ${sections || `<div class="empty"><h3>${S.filter === 'todo' ? 'All caught up' : 'Nothing matches'}</h3><p>${S.filter === 'todo' ? 'Every video here is posted, trial reels included.' : 'Try another filter.'}</p></div>`}
  ${ev.length ? `<div class="feed"><h4>Recent</h4>${ev.map((e) => `<div class="ev"><span>${evText(e)}</span><time>${ago(e.at)}</time></div>`).join('')}</div>` : ''}
  `)
}

function bindBoard() {
  document.querySelectorAll('[data-filter]').forEach((b) => (b.onclick = () => { S.filter = b.dataset.filter; mem.set('studio.filter', S.filter); render() }))
  document.querySelectorAll('[data-f]').forEach((b) => (b.onclick = (e) => { e.preventDefault(); S.filter = b.dataset.f; render(); document.querySelector('.controls')?.scrollIntoView({ behavior: 'smooth' }) }))
  document.querySelectorAll('[data-series]').forEach((b) => (b.onclick = () => { S.series = b.dataset.series; mem.set('studio.series', S.series); render() }))
  const q = document.getElementById('q')
  if (q) q.oninput = () => {
    S.q = q.value
    clearTimeout(bindBoard.t)
    bindBoard.t = setTimeout(() => { const pos = q.selectionStart; render(); const n = document.getElementById('q'); n.focus(); n.setSelectionRange(pos, pos) }, 160)
  }
}

/* ---------------------------------------------------------------- saving files */
async function fetchFile(url, name, type, onProgress) {
  if (S.files.has(url)) return S.files.get(url)
  const r = await fetch(url, { credentials: 'same-origin' })
  if (!r.ok) throw new Error(`Download failed (${r.status})`)
  const total = Number(r.headers.get('content-length')) || 0
  const reader = r.body.getReader()
  const chunks = []
  let got = 0
  for (;;) {
    const { done, value } = await reader.read()
    if (done) break
    chunks.push(value)
    got += value.length
    if (total) onProgress(got / total)
  }
  const file = new File(chunks, name, { type })
  S.files.set(url, file)
  return file
}

/** Phones: first tap downloads, second tap opens the share sheet (Save Video / Instagram). iOS only allows the sheet
 *  straight from a tap, so the file is ready before it is asked for. Desktop: a plain download. */
async function saveMedia(btn, m, kind) {
  if (!m) return
  const type = kind === 'video' ? 'video/mp4' : /\.png$/i.test(m.filename) ? 'image/png' : 'image/jpeg'
  if (!canShareFiles()) {
    const a = Object.assign(document.createElement('a'), { href: `${m.url}?dl=1`, download: m.filename })
    document.body.appendChild(a); a.click(); a.remove()
    toast('Downloading…')
    return
  }
  const ready = S.files.get(m.url)
  if (ready) {
    try {
      await navigator.share({ files: [ready] })
    } catch (e) {
      if (e.name !== 'AbortError') { toast('Opening the file instead'); location.href = m.url }
    }
    return
  }
  const label = btn.innerHTML
  btn.disabled = true
  try {
    await fetchFile(m.url, m.filename, type, (p) => { btn.innerHTML = `${I.save}<span class="pct">${Math.round(p * 100)}%</span>` })
    btn.disabled = false
    btn.innerHTML = `${I.save}Tap to save`
    btn.classList.add('ok')
    if (navigator.vibrate) navigator.vibrate(20)
  } catch (e) {
    btn.disabled = false
    btn.innerHTML = label
    toast(e.message)
  }
}

/* ---------------------------------------------------------------- post */
function winner(p) {
  const rows = variants(p).map((v) => ({ v, m: p.metrics[v.id] })).filter((r) => r.m)
  if (rows.length < 2) return null
  const by = (k, low) => { const r = rows.filter((x) => x.m[k] != null); return r.length >= 2 ? r.sort((a, b) => (low ? a.m[k] - b.m[k] : b.m[k] - a.m[k]))[0].v.id : null }
  return by('skip_rate', true) || by('avg_watch_s') || by('views')
}

function viewPost(id) {
  const p = findPost(id)
  if (!p) return shell('board', `<a class="back" href="#/">${I.back}Board</a><div class="empty"><h3>Not found</h3><p>This post isn't here (any more).</p></div>`)
  document.title = `${p.title} · Studio`
  const vs = variants(p)
  const cur = vs.find((v) => v.id === S.variant[p.id]) || vs[0]
  const done = vs.filter((v) => v.state !== 'ready').length
  const pct = Math.round((done / vs.length) * 100)
  const notes = openNotes(p)
  const win = winner(p)
  const nav = navFor(p.id)
  const tags = p.tags || []
  const pinned = p.extra?.pinned_comment
  const cap = p.caption || ''
  const capLen = [...cap].length

  const checks = vs.map((v) => `<div class="check ${v.state !== 'ready' ? 'done' : ''}">
      <span class="lbl">${v.id === 'main' ? I.reel.replace('<svg', '<svg style="width:18px;height:18px"') : esc(v.label)}</span>
      <div class="tx"><b>${v.name}${v.state === 'skipped' ? ' · skipped' : ''}</b>
        <span>${v.state === 'posted' ? `Posted ${ago(v.posted_at)}${v.posted_url ? ` · <a href="${esc(v.posted_url)}" target="_blank" rel="noopener">open ↗</a>` : ` · <a href="#" data-link="${v.id}">add link</a>`}` : esc(v.id === 'main' ? 'Your feed post' : v.hook)}</span></div>
      <button class="toggle ${v.state === 'posted' ? 'on' : ''}" data-post-toggle="${v.id}" aria-label="Mark ${v.name} posted" aria-pressed="${v.state === 'posted'}"></button>
    </div>`).join('')

  const trials = p.trials.length ? `<div class="box"><h3>Trial reels <span class="r muted">same caption, different hooks</span></h3>
    <div class="trials">${p.trials.map((t) => `<div class="trial ${cur.id === t.id ? 'on' : ''}">
      <div class="cv r916" data-pick="${t.id}" style="position:relative"><span class="lab">${esc(t.label)}</span>${win === t.id ? '<span class="winner">WINNER</span>' : ''}
        ${t.cover ? `<img loading="lazy" src="${t.cover.url}" alt="">` : t.video ? `<video muted playsinline preload="metadata" src="${t.video.url}#t=1.2"></video>` : '<div class="ph">no video</div>'}
        ${t.state === 'posted' ? '<span class="badge posted" style="top:auto;bottom:8px">' + I.check + 'Posted</span>' : ''}</div>
      <div class="hk">“${esc(t.hook)}”</div>${t.idea ? `<div class="idea">${esc(t.idea)}</div>` : ''}
    </div>`).join('')}</div></div>` : ''

  const imgs = p.images || []
  const groups = [...new Set(imgs.map((m) => m.group || 'Images'))]
  const gallery = imgs.length ? `<div class="box"><h3>Images <span class="r"><button class="btn sm" id="imgall">${I.save}Save all ${imgs.length}</button></span></h3>
    ${groups.map((g) => `<div class="igroup"><div class="ghead">${esc(g)} <span class="muted num">${imgs.filter((m) => (m.group || 'Images') === g).length}</span></div>
    <div class="imgs">${imgs.filter((m) => (m.group || 'Images') === g).map((m) => `<div class="img">
      <a href="${m.url}" target="_blank" rel="noopener"><img loading="lazy" src="${m.url}" alt="" style="aspect-ratio:${m.width && m.height ? `${m.width}/${m.height}` : 'auto'}"></a>
      <button class="btn sm" style="width:100%" data-img="${m.id}">${I.save}Save ${imgs.indexOf(m) - imgs.findIndex((x) => (x.group || 'Images') === g) + 1}</button></div>`).join('')}</div></div>`).join('')}
  </div>` : ''

  const mrows = vs.filter((v) => p.metrics[v.id])
  const maxViews = Math.max(1, ...mrows.map((v) => p.metrics[v.id].views || 0))
  const results = `<div class="box"><h3>Results <span class="r"><button class="btn sm" id="addm">+ Add numbers</button></span></h3>
    ${mrows.length ? `<div class="scroll-x"><table class="res"><thead><tr><th></th><th>Views</th><th>Avg watch</th><th>Skip rate</th><th>Likes</th><th>Shares</th><th>Saves</th><th>Follows</th></tr></thead><tbody>
    ${mrows.map((v) => { const m = p.metrics[v.id]; return `<tr class="${win === v.id ? 'best' : ''}"><td class="v">${win === v.id ? '🏆 ' : ''}${esc(v.name)}</td>
      <td><span class="hbar" style="width:${Math.round(((m.views || 0) / maxViews) * 40)}px"></span>${fmtN(m.views)}</td><td>${m.avg_watch_s != null ? `${m.avg_watch_s}s` : '–'}</td>
      <td>${m.skip_rate != null ? `${m.skip_rate}%` : '–'}</td><td>${fmtN(m.likes)}</td><td>${fmtN(m.shares)}</td><td>${fmtN(m.saves)}</td><td>${fmtN(m.follows)}</td></tr>` }).join('')}
    </tbody></table></div>${win ? `<p class="muted" style="margin:10px 0 0;font-size:13.5px">Winner by ${p.metrics[win].skip_rate != null ? 'lowest skip rate' : p.metrics[win].avg_watch_s != null ? 'longest average watch' : 'views'}: <b style="color:var(--fg)">${esc(vs.find((v) => v.id === win).hook || '')}</b></p>` : ''}`
    : '<p class="muted" style="margin:0">After a day or two, copy the numbers from Instagram’s insights (views, average watch time, skip rate…). Claude reads them to learn which hooks hold people.</p>'}
    <form id="mform" class="form" style="margin-top:14px" hidden>
      <div class="field" style="grid-column:1/-1"><label>Which video</label><select name="variant">${vs.map((v) => `<option value="${v.id}" ${v.id === cur.id ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select></div>
      ${[['views', 'Views'], ['avg_watch_s', 'Avg watch (s)'], ['skip_rate', 'Skip rate %'], ['likes', 'Likes'], ['comments', 'Comments'], ['shares', 'Shares'], ['saves', 'Saves'], ['follows', 'Follows']].map(([k, l]) => `<div class="field"><label>${l}</label><input name="${k}" inputmode="decimal" autocomplete="off"></div>`).join('')}
      <div class="row end" style="grid-column:1/-1"><button type="button" class="btn ghost" id="mcancel">Cancel</button><button class="btn dark">Save numbers</button></div>
    </form></div>`

  const fb = `<div class="box"><h3>Notes for Claude ${notes.length ? `<span class="pill note">${notes.length} open</span>` : ''}</h3>
    <form id="fform"><textarea class="in" name="text" placeholder="What should change? e.g. “Trial C: hook is too slow, cut the first line”" rows="3"></textarea>
    <div class="row" style="margin-top:8px"><select class="in" name="variant" style="width:auto;height:40px">${vs.map((v) => `<option value="${v.id}" ${v.id === cur.id ? 'selected' : ''}>${esc(v.name)}</option>`).join('')}</select><span class="sp"></span><button class="btn dark">Send note</button></div></form>
    ${p.feedback.length ? `<div class="notes">${p.feedback.map((f) => `<div class="note ${f.status}"><p>${esc(f.text)}</p>
      <div class="by">${f.variant !== 'main' ? `<span class="pill">${esc(vs.find((v) => v.id === f.variant)?.name || f.variant)}</span>` : ''}<span>${ago(f.created_at)}</span>
      <span>· ${f.status === 'open' ? 'waiting for the next session' : 'done'}</span><span class="sp"></span>
      <button class="btn sm ghost" data-fb="${f.id}" data-act="${f.status === 'open' ? 'resolve' : 'reopen'}">${f.status === 'open' ? 'Mark done' : 'Reopen'}</button>
      <button class="btn sm ghost" data-fb="${f.id}" data-act="delete" aria-label="Delete note">✕</button></div>
      ${f.reply ? `<div class="reply">${esc(f.reply)}</div>` : ''}</div>`).join('')}</div>` : ''}</div>`

  const history = p.history.length ? `<dt>Earlier</dt><dd>${p.history.map((h) => `<a href="${h.url}" target="_blank">${esc(h.version || h.filename)}</a>`).join(' · ')}</dd>` : ''
  return shell('board', `
  <div class="pnav"><a class="back" href="#/">${I.back}Board</a>
    <span class="pos num">${nav.i + 1} of ${nav.n}<span class="muted"> · ${nav.ctx}</span></span><span class="sp"></span>
    <button class="navbtn" id="prevp" ${nav.prev ? '' : 'disabled'} aria-label="Previous post" title="Previous (←)">${I.back}</button>
    <button class="navbtn" id="nextp" ${nav.next ? '' : 'disabled'} aria-label="Next post" title="Next (→)">${I.back.replace('<svg', '<svg style="transform:scaleX(-1)"')}</button></div>
  <div class="post ${S.navDir ? `anim-${S.navDir}` : ''}">
    <div class="stage">
      <div class="player">${cur.video ? `<video id="vid" src="${cur.video.url}" poster="${cur.cover?.url || p.cover?.url || ''}" controls playsinline preload="metadata"></video>` : cur.cover ? `<img src="${cur.cover.url}" alt="">` : imgs.length ? `<img src="${imgs[0].url}" alt="">` : ''}</div>
      ${vs.length > 1 ? `<div class="vtabs">${vs.map((v) => `<button data-pick="${v.id}" class="${v.id === cur.id ? 'on' : ''}">${v.id === 'main' ? 'Main' : esc(v.label)}${v.state === 'posted' ? `<span class="ok">${I.check}</span>` : ''}</button>`).join('')}</div>` : ''}
      <div class="acts">
        <button class="btn primary wide lg" id="savev" ${cur.video ? '' : 'disabled'}>${I.save}Save ${cur.id === 'main' ? 'video' : `trial ${esc(cur.label)}`}${cur.video ? ` <span class="muted" style="color:rgba(255,255,255,.8);font-weight:500">${mb(cur.video.size)}</span>` : ''}</button>
        <button class="btn" id="savec" ${p.cover ? '' : 'disabled'}>${I.image}Cover</button>
        <button class="btn" id="copycap">${I.copy}Caption</button>
      </div>
    </div>
    <div>
      <div class="head"><div class="kick">${esc(seriesLabel(p) || 'Standalone')}</div><h1>${esc(p.title)}</h1>
        <div class="facts"><span class="pill ${p.state}">${p.state === 'posted' ? `Posted ${ago(p.posted_at)}` : p.state === 'skipped' ? 'Skipped' : 'Ready to post'}</span>
        ${p.video?.duration ? `<span class="pill">${dur(p.video.duration)}</span>` : ''}${p.version ? `<span class="pill">${esc(p.version)}</span>` : ''}${p.made ? `<span class="pill">Made ${day(p.made)}</span>` : ''}
        ${notes.length ? `<span class="pill note">${plural(notes.length, 'open note')}</span>` : ''}</div></div>

      <div class="box"><h3>Posting <span class="r ring" style="--p:${pct}"><b>${done}/${vs.length}</b></span></h3><div class="checklist">${checks}</div>
        ${done === vs.length && nav.next ? `<a class="btn primary block" style="margin-top:12px" href="#/p/${encodeURIComponent(nav.next.id)}" data-dir="l">All done · next: ${esc(nav.next.title)} →</a>` : ''}</div>

      <div class="box"><h3>Caption <span class="r muted num">${capLen} / 2,200</span></h3>
        <div class="caption" id="cap">${esc(cap)}</div>
        <div class="row" style="margin-top:10px"><button class="btn dark" id="copycap2">${I.copy}Copy caption</button>${p.comment_prompt ? `<button class="btn" id="copyq">${I.copy}Comment prompt</button>` : ''}</div>
      </div>

      ${tags.length ? `<div class="box"><h3>Tag <span class="r"><button class="btn sm" id="copytags">${I.copy}Copy all</button></span></h3>
        <div class="tags">${tags.map((t) => `<button class="tag ${t.required === false ? 'opt' : ''}" data-copy="${esc(t.handle)}">${esc(t.handle)}<small>${esc(t.who || '')}${t.required === false ? ' · optional' : ''}${t.note ? ` · ${esc(t.note)}` : ''}</small></button>`).join('')}</div></div>` : ''}

      ${pinned ? `<div class="box"><h3>Pin this comment <span class="r"><button class="btn sm" data-copy="${esc(pinned)}">${I.copy}Copy</button></span></h3><p class="prompt">${esc(pinned)}</p></div>` : ''}

      ${gallery}
      ${trials}
      ${results}
      ${fb}

      <div class="box"><h3>Details</h3><dl class="kv">
        <dt>Hook</dt><dd>${esc(p.hook)}</dd>
        ${p.comment_prompt ? `<dt>Asks</dt><dd>${esc(p.comment_prompt)}</dd>` : ''}
        ${p.notes ? `<dt>Notes</dt><dd style="white-space:pre-wrap">${esc(p.notes)}</dd>` : ''}
        ${cur.video ? `<dt>File</dt><dd>${esc(cur.video.filename)} · ${mb(cur.video.size)}</dd>` : ''}
        ${history}
        <dt>Story</dt><dd><code>${esc(p.story)}</code></dd>
      </dl>
      <div class="row" style="margin-top:14px"><button class="btn sm" id="skip">${p.state === 'skipped' ? 'Un-skip' : 'Skip this post'}</button>
      ${!isPhone() && vs.filter((v) => v.video).length > 1 ? `<button class="btn sm" id="dlall">${I.save}Download all ${vs.filter((v) => v.video).length}</button>` : ''}</div></div>
      ${nav.next ? `<a class="nextcard" href="#/p/${encodeURIComponent(nav.next.id)}" data-dir="l">${nav.next.cover ? `<img src="${nav.next.cover.url}" alt="">` : ''}
        <div><small>Next${nav.ctx !== 'All' ? ` · ${esc(nav.ctx.toLowerCase())}` : ''}</small><b>${esc(nav.next.title)}</b><span>${esc(seriesLabel(nav.next))}</span></div>
        <i>${I.back.replace('<svg', '<svg style="transform:scaleX(-1)"')}</i></a>` : ''}
    </div>
  </div>`)
}

function confetti() {
  const c = Object.assign(document.createElement('canvas'), { className: 'confetti' })
  const ctx = c.getContext('2d'), W = (c.width = innerWidth * 2), H = (c.height = innerHeight * 2)
  c.style.width = '100%'; c.style.height = '100%'
  document.body.appendChild(c)
  const cols = ['#f77f2f', '#ffb983', '#e0651f', '#2b9a66', '#d9a52c', '#fff']
  const ps = Array.from({ length: 140 }, () => ({ x: W / 2 + (Math.random() - 0.5) * 200, y: H * 0.62, vx: (Math.random() - 0.5) * 34, vy: -Math.random() * 42 - 18, r: Math.random() * 7 + 5, c: cols[(Math.random() * cols.length) | 0], a: Math.random() * 6, s: Math.random() * 0.3 - 0.15 }))
  let t = 0
  ;(function f() {
    ctx.clearRect(0, 0, W, H)
    for (const p of ps) { p.vy += 1.25; p.vx *= 0.985; p.x += p.vx; p.y += p.vy; p.a += p.s; ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.a); ctx.fillStyle = p.c; ctx.fillRect(-p.r, -p.r / 2.4, p.r * 2, p.r / 1.2); ctx.restore() }
    if (++t < 110) requestAnimationFrame(f); else c.remove()
  })()
}

function bindPost(id) {
  const p = findPost(id)
  if (!p) return
  const vs = variants(p)
  const cur = vs.find((v) => v.id === S.variant[p.id]) || vs[0]
  const update = (np, msg) => { replacePost(np); render(); if (msg) toast(msg) }
  const nav = navFor(p.id)
  S.navDir = null
  const pe = document.querySelector('.post')
  pe?.addEventListener('animationend', () => pe.classList.remove('anim-l', 'anim-r'), { once: true })
  document.getElementById('prevp').onclick = () => go(nav.prev, 'r')
  document.getElementById('nextp').onclick = () => go(nav.next, 'l')
  document.querySelectorAll('[data-dir]').forEach((a) => (a.onclick = () => { S.navDir = a.dataset.dir }))
  if (nav.next?.cover) new Image().src = nav.next.cover.url
  if (isPhone() && nav.n > 1 && !mem.get('studio.tip.swipe')) { mem.set('studio.tip.swipe', '1'); setTimeout(() => toast('Tip: swipe left or right for the next post'), 900) }
  if (nav.prev?.cover) new Image().src = nav.prev.cover.url
  document.querySelectorAll('[data-pick]').forEach((b) => (b.onclick = () => {
    S.variant[p.id] = b.dataset.pick
    render()
    const v = document.getElementById('vid')
    if (isPhone()) document.querySelector('.player')?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    v?.play().catch(() => {})
  }))
  document.querySelectorAll('[data-post-toggle]').forEach((b) => (b.onclick = async () => {
    const vid = b.dataset.postToggle, v = vs.find((x) => x.id === vid)
    const to = v.state === 'posted' ? 'ready' : 'posted'
    b.classList.toggle('on', to === 'posted')
    if (navigator.vibrate) navigator.vibrate(to === 'posted' ? [10, 40, 18] : 10)
    try {
      const np = await api(`/api/posts/${encodeURIComponent(p.id)}/state`, { json: { variant: vid, state: to } })
      const wasDone = allDone(p)
      let msg = to === 'posted' ? `${v.name} posted` : `${v.name} back to ready`
      if (to === 'posted') {
        // move the player on to the next video still to post, so Save is one tap away
        const nv = variants(np).find((x) => x.state === 'ready')
        if (nv && vid === (S.variant[p.id] || 'main')) { S.variant[p.id] = nv.id; msg += ` · now ${nv.name}` }
      }
      update(np, msg)
      if (!wasDone && allDone(np) && np.state === 'posted') { confetti(); toast(np.trials.length ? 'All posted. Main and every trial reel.' : 'Posted!') }
    } catch (e) { b.classList.toggle('on'); toast(e.message) }
  }))
  document.querySelectorAll('[data-link]').forEach((a) => (a.onclick = async (e) => {
    e.preventDefault()
    const url = prompt('Paste the Instagram link for this post')
    if (!url) return
    try { update(await api(`/api/posts/${encodeURIComponent(p.id)}/link`, { json: { variant: a.dataset.link, url } }), 'Link saved') } catch (ex) { toast(ex.message) }
  }))
  const capCopy = () => copy(p.caption || '', 'Caption copied')
  document.getElementById('copycap').onclick = capCopy
  document.getElementById('copycap2').onclick = capCopy
  document.getElementById('cap').onclick = (e) => e.currentTarget.classList.toggle('open')
  const q = document.getElementById('copyq')
  if (q) q.onclick = () => copy(p.comment_prompt, 'Comment prompt copied')
  const ct = document.getElementById('copytags')
  if (ct) ct.onclick = () => copy((p.tags || []).filter((t) => t.required !== false).map((t) => t.handle).join(' '), 'Tags copied')
  document.querySelectorAll('[data-copy]').forEach((b) => (b.onclick = () => copy(b.dataset.copy, `${b.dataset.copy.length > 40 ? 'Comment' : b.dataset.copy} copied`)))
  const sv = document.getElementById('savev')
  sv.onclick = () => saveMedia(sv, cur.video, 'video')
  if (S.files.has(cur.video?.url) && canShareFiles()) { sv.innerHTML = `${I.save}Tap to save`; sv.classList.add('ok') }
  const sc = document.getElementById('savec')
  sc.onclick = () => saveMedia(sc, p.cover, 'cover')
  const imgs = p.images || []
  document.querySelectorAll('[data-img]').forEach((b) => {
    const m = imgs.find((x) => String(x.id) === b.dataset.img)
    b.onclick = () => saveMedia(b, m, 'image')
  })
  const ia = document.getElementById('imgall')
  if (ia) ia.onclick = () => imgs.forEach((m, i) => setTimeout(() => { const a = Object.assign(document.createElement('a'), { href: `${m.url}?dl=1`, download: m.filename }); document.body.appendChild(a); a.click(); a.remove() }, i * 500))
  const da = document.getElementById('dlall')
  if (da) da.onclick = () => vs.filter((v) => v.video).forEach((v, i) => setTimeout(() => { const a = Object.assign(document.createElement('a'), { href: `${v.video.url}?dl=1`, download: v.video.filename }); document.body.appendChild(a); a.click(); a.remove() }, i * 700))
  document.getElementById('skip').onclick = async () => {
    try { update(await api(`/api/posts/${encodeURIComponent(p.id)}/state`, { json: { variant: 'main', state: p.state === 'skipped' ? 'ready' : 'skipped' } }), p.state === 'skipped' ? 'Back on the board' : 'Skipped') } catch (e) { toast(e.message) }
  }
  const mf = document.getElementById('mform')
  document.getElementById('addm').onclick = () => { mf.hidden = !mf.hidden; if (!mf.hidden) mf.querySelector('input').focus() }
  document.getElementById('mcancel').onclick = () => (mf.hidden = true)
  mf.onsubmit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(mf))
    try { update(await api(`/api/posts/${encodeURIComponent(p.id)}/metrics`, { json: data }), 'Numbers saved') } catch (ex) { toast(ex.message) }
  }
  const ff = document.getElementById('fform')
  ff.onsubmit = async (e) => {
    e.preventDefault()
    const data = Object.fromEntries(new FormData(ff))
    if (!data.text.trim()) return toast('Write the note first')
    try { update(await api(`/api/posts/${encodeURIComponent(p.id)}/feedback`, { json: data }), 'Note saved. The next session picks it up.') } catch (ex) { toast(ex.message) }
  }
  document.querySelectorAll('[data-fb]').forEach((b) => (b.onclick = async () => {
    if (b.dataset.act === 'delete' && !confirm('Delete this note?')) return
    try { update(await api(`/api/feedback/${b.dataset.fb}`, { json: { action: b.dataset.act } })) } catch (e) { toast(e.message) }
  }))
}

/* ---------------------------------------------------------------- grid preview */
function viewGrid() {
  const ready = upNext()
  const posted = posts().filter((p) => p.state === 'posted').sort((a, b) => b.posted_at - a.posted_at)
  const pick = findPost(S.nextPick) && findPost(S.nextPick).state === 'ready' ? findPost(S.nextPick) : ready[0]
  const cells = [...(pick ? [{ p: pick, next: true }] : []), ...posted.map((p) => ({ p }))]
  return shell('grid', `
  <div class="ig">
    <div class="ig-head"><div class="av"><img src="/static/icon.svg" alt=""></div>
      <div><b>Scent Atlas</b><div class="muted">${plural(posted.length, 'post')} on the feed · ${ready.length} ready</div></div></div>
    ${ready.length ? `<div class="row" style="margin:0 0 12px"><label class="muted" for="pick" style="font-size:13px;font-weight:600">Preview next:</label>
      <select id="pick" class="in" style="flex:1 1 200px;min-width:0;height:40px">${ready.map((p) => `<option value="${esc(p.id)}" ${pick && p.id === pick.id ? 'selected' : ''}>${esc(p.title)}${seriesLabel(p) ? ` · ${esc(seriesLabel(p))}` : ''}</option>`).join('')}</select></div>` : ''}
    <p class="muted" style="font-size:13px;margin:0 0 12px">How your profile grid looks with the next post on top. Instagram crops covers to 3:4 here.</p>
    <div class="ig-grid">${cells.map(({ p, next }) => `<a class="cell ${next ? 'next' : ''}" href="#/p/${encodeURIComponent(p.id)}">${p.cover ? `<img src="${p.cover.url}" alt="" loading="lazy">` : `<div class="ph" style="position:absolute;inset:0;display:grid;place-items:center;font:400 18px/1 var(--serif);text-align:center;padding:8px">${esc(p.title)}</div>`}
      ${next ? '<span class="tg">NEXT</span>' : ''}<span class="rl">${I.reel}</span></a>`).join('') || '<p class="muted">Nothing posted yet.</p>'}</div>
  </div>`)
}
function bindGrid() {
  const s = document.getElementById('pick')
  if (s) s.onchange = () => { S.nextPick = s.value; render() }
}

/* ---------------------------------------------------------------- results */
function viewResults() {
  const withM = posts().filter((p) => Object.keys(p.metrics).length)
  const notes = posts().flatMap((p) => p.feedback.filter((f) => f.status === 'open').map((f) => ({ p, f })))
  const hooks = posts().flatMap((p) => variants(p).filter((v) => p.metrics[v.id]).map((v) => ({ p, v, m: p.metrics[v.id] })))
  const bySkip = hooks.filter((h) => h.m.skip_rate != null).sort((a, b) => a.m.skip_rate - b.m.skip_rate)
  const byViews = hooks.filter((h) => h.m.views != null).sort((a, b) => b.m.views - a.m.views)
  const trialTests = withM.filter((p) => p.trials.length && winner(p))
  const trialWins = trialTests.filter((p) => winner(p) !== 'main').length
  const lb = (list, f) => list.slice(0, 10).map(({ p, v, m }, i) => `<tr><td><b>${i + 1}</b></td><td style="white-space:normal;text-align:left"><a href="#/p/${encodeURIComponent(p.id)}" style="text-decoration:none"><b>${esc(p.title)}</b> <span class="muted">· ${esc(v.name)}</span><br><span style="font-size:13px;color:var(--fg2)">${esc(v.hook || '')}</span></a></td><td>${f(m)}</td></tr>`).join('')
  return shell('results', `
  <div class="hello"><div><h1>What <em>works</em></h1><p>Numbers you log on each post. Claude reads these before writing the next hook.</p></div></div>
  <div class="stats">
    <div class="stat"><b>${withM.length}</b><span>Posts with numbers</span></div>
    <div class="stat"><b>${trialTests.length}</b><span>Hook tests decided</span></div>
    <div class="stat hot"><b>${trialWins}</b><span>Won by a trial hook</span></div>
    <div class="stat"><b>${fmtN(hooks.reduce((n, h) => n + (h.m.views || 0), 0))}</b><span>Views logged</span></div>
  </div>
  ${notes.length ? `<div class="box"><h3>Open notes for Claude</h3><div class="notes" style="margin:0">${notes.map(({ p, f }) => `<a class="note" href="#/p/${encodeURIComponent(p.id)}" style="text-decoration:none;display:block"><p><b>${esc(p.title)}</b>: ${esc(f.text)}</p><div class="by">${ago(f.created_at)}</div></a>`).join('')}</div></div>` : ''}
  ${hooks.length ? `
  ${bySkip.length ? `<div class="box"><h3>Hooks that hold (lowest skip rate)</h3><div class="scroll-x"><table class="res"><tbody>${lb(bySkip, (m) => `${m.skip_rate}%`)}</tbody></table></div></div>` : ''}
  ${byViews.length ? `<div class="box"><h3>Most views</h3><div class="scroll-x"><table class="res"><tbody>${lb(byViews, (m) => fmtN(m.views))}</tbody></table></div></div>` : ''}
  ` : `<div class="empty"><h3>No numbers yet</h3><p>Open a post you've posted, tap <b>+ Add numbers</b>, and copy them from Instagram's insights.<br>Once trial reels have numbers, the winning hook is crowned here.</p></div>`}`)
}

/* ---------------------------------------------------------------- settings */
function viewSettings() {
  return shell('settings', `<div class="set">
  <div class="hello"><div><h1>Settings</h1></div></div>
  <div id="setbody"><div class="skel" style="height:220px"></div></div></div>`)
}
async function bindSettings() {
  let s
  try { s = await api('/api/settings') } catch { return }
  const pct = s.disk_total ? Math.round(((s.disk_total - s.disk_free) / s.disk_total) * 100) : 0
  document.getElementById('setbody').innerHTML = `
  <div class="box"><h3>Install</h3><p style="margin:0">On iPhone: Share → <b>Add to Home Screen</b>. The Studio then opens like an app, already signed in.</p></div>
  <div class="box"><h3>Password</h3>
    <form id="pwf" class="form"><div class="field"><label>Current</label><input type="password" name="current" autocomplete="current-password" required></div>
    <div class="field"><label>New</label><input type="password" name="new" autocomplete="new-password" required minlength="4"></div>
    <div class="row end" style="grid-column:1/-1"><button class="btn dark">Change password</button></div></form>
    <p class="muted" style="font-size:13px;margin:10px 0 0">Changing it signs out every other device. Forgot it? Ask Claude to reset the Studio password: the next visit asks you to set a new one.</p></div>
  <div class="box"><h3>Claude publishing key</h3>
    <p style="margin:0 0 10px">Claude sessions use this key to put new videos here. When a session asks for the <b>Studio key</b>, paste it into that form (never into the chat).</p>
    <div class="token"><code id="tok">${'•'.repeat(24)}</code><button class="btn sm" id="show">Show</button><button class="btn sm dark" id="ctok">${I.copy}Copy</button></div></div>
  <div class="box"><h3>Storage</h3>
    <div class="okline"><i class="${s.persistent ? '' : 'bad'}"></i>${s.persistent ? 'Persistent disk attached' : 'No persistent disk: files are lost on the next deploy'}</div>
    <p class="muted" style="margin:8px 0 6px;font-size:13.5px">${mb(s.media_bytes)} of videos · ${mb(s.disk_free)} free</p>
    <div class="bar"><i style="width:${pct}%;background:var(--ember)"></i></div></div>
  <div class="box"><h3>Data</h3><div class="row"><a class="btn" href="/api/export" download="studio-export.json">${I.save}Export everything (JSON)</a><button class="btn" id="out">Sign out</button></div></div>`
  let shown = false
  document.getElementById('show').onclick = (e) => { shown = !shown; document.getElementById('tok').textContent = shown ? s.publish_token : '•'.repeat(24); e.target.textContent = shown ? 'Hide' : 'Show' }
  document.getElementById('ctok').onclick = () => copy(s.publish_token, 'Key copied')
  document.getElementById('out').onclick = async () => { await api('/api/auth/logout', { method: 'POST' }); S.auth.signed_in = false; renderLock() }
  const f = document.getElementById('pwf')
  f.onsubmit = async (e) => {
    e.preventDefault()
    try { await api('/api/auth/change', { json: Object.fromEntries(new FormData(f)) }); f.reset(); toast('Password changed') } catch (ex) { toast(ex.message) }
  }
}

/* ---------------------------------------------------------------- idea bucket */
const IDEA_STATUS = { idea: 'Idea', picked: 'Picked', making: 'Making', made: 'Made', dropped: 'Dropped' }
const CAT_NAMES = { yours: 'Yours', format: 'Formats', house: 'Houses', 'most-copied': 'Most-copied' }
const catName = (c) => CAT_NAMES[c] || (S.board?.series || []).find((s) => s.id === c)?.name || c.replace(/-/g, ' ').replace(/^./, (x) => x.toUpperCase())
const ideaOpen = (i) => i.status === 'idea' || i.status === 'picked' || i.status === 'making'
const ideaNext = (i) => i.status === 'picked' || i.status === 'making'
const ideaIn = (i, st) => st === 'all' || (st === 'open' ? ideaOpen(i) : st === 'next' ? ideaNext(i) : i.status === st)
const IDEA_RANK = { making: 0, picked: 1 }
function ideaList() {
  const q = S.ideaQ.trim().toLowerCase()
  return (S.ideas || []).filter((i) => (S.ideaCat === 'all' || i.category === S.ideaCat)
    && ideaIn(i, S.ideaStatus)
    && (!q || `${i.title} ${i.summary} ${i.breakdown} ${i.hook}`.toLowerCase().includes(q)))
    .sort((a, b) => (IDEA_RANK[a.status] ?? 2) - (IDEA_RANK[b.status] ?? 2) || (a.source === 'owner' ? 0 : 1) - (b.source === 'owner' ? 0 : 1) || a.sort - b.sort)
}
function ideaThumb(i) {
  return `<div class="ith">${i.thumb_url ? `<img src="${i.thumb_url}" alt="" loading="lazy">` : `<span>${esc((i.title || '?').replace(/^[^A-Za-z0-9]*/, '').slice(0, 1).toUpperCase())}</span>`}</div>`
}
function ideaRow(i, k) {
  const open = S.ideaOpen === i.id
  const post = i.story && findPost(i.story)
  return `<div class="idea ${open ? 'open' : ''} st-${i.status}" data-idea="${esc(i.id)}" style="animation-delay:${Math.min(k, 14) * 18}ms">
    <button class="idea-h" data-toggle="${esc(i.id)}" aria-expanded="${open}">${ideaThumb(i)}
      <div class="idea-t"><b>${esc(i.title)}</b><span>${esc(i.summary || i.hook || i.breakdown.split('\n')[0] || '')}</span></div>
      <span class="ist ${i.status}">${i.source === 'owner' && i.status === 'idea' ? 'Yours' : IDEA_STATUS[i.status] || i.status}</span></button>
    ${open ? `<div class="idea-b">
      <div class="kick">${esc(catName(i.category))}${i.source === 'owner' ? ' · added by you' : ''}</div>
      ${i.hook ? `<p class="hook">“${esc(i.hook)}”</p>` : ''}
      ${i.breakdown ? `<div class="brk">${esc(i.breakdown)}</div>` : ''}
      ${post ? `<p><a class="btn sm" href="#/p/${encodeURIComponent(post.id)}">${I.reel}Open the video</a></p>` : ''}
      <label class="muted" style="font-size:12.5px;font-weight:600" for="n-${esc(i.id)}">Your note for Claude</label>
      <textarea class="in" id="n-${esc(i.id)}" rows="2" placeholder="e.g. do this one next, with SWY Intensely">${esc(i.owner_note)}</textarea>
      <div class="row" style="margin-top:8px">
        ${i.status !== 'picked' && i.status !== 'made' ? `<button class="btn sm primary" data-st="picked">${I.check}Pick it</button>` : ''}
        ${i.status === 'picked' || i.status === 'dropped' ? '<button class="btn sm" data-st="idea">Back to ideas</button>' : ''}
        ${i.status !== 'dropped' && i.status !== 'made' ? '<button class="btn sm" data-st="dropped">Drop</button>' : ''}
        <span class="sp"></span>
        <button class="btn sm dark" data-save>Save note</button>
        ${i.source === 'owner' ? '<button class="btn sm" data-del>Delete</button>' : ''}
      </div></div>` : ''}
  </div>`
}
function viewIdeas() {
  if (!S.ideas) return shell('ideas', '<div class="hello"><div><h1>Idea <em>bucket</em></h1></div></div><div class="skel" style="height:320px"></div>')
  const all = S.ideas
  const cats = ['all', ...['yours', 'format', 'house', 'most-copied'].filter((c) => all.some((i) => i.category === c)),
    ...[...new Set(all.map((i) => i.category))].filter((c) => !['yours', 'format', 'house', 'most-copied'].includes(c))]
  const list = ideaList()
  const n = (st) => all.filter((i) => (S.ideaCat === 'all' || i.category === S.ideaCat) && ideaIn(i, st)).length
  return shell('ideas', `
  <div class="hello"><div><h1>Idea <em>bucket</em></h1><p>Every idea, yours and Claude's. Pick one and Claude makes it next: every session reads this first.</p></div></div>
  <form class="box addidea" id="addidea"><h3>Drop an idea in</h3>
    <input class="in" name="title" placeholder="The idea in a few words" required maxlength="200" autocomplete="off">
    <textarea class="in" name="breakdown" rows="3" placeholder="How it goes, the hook, references (optional)"></textarea>
    <div class="row end"><label class="row" style="gap:6px;font-size:13.5px;font-weight:600"><input type="checkbox" name="picked"> Make it next</label><button class="btn dark">Add to the bucket</button></div></form>
  <div class="controls">
    <div class="seg" role="tablist">${[['open', 'Open'], ['next', 'Up next'], ['made', 'Made'], ['dropped', 'Dropped'], ['all', 'All']].map(([k, l]) => `<button data-ist="${k}" class="${S.ideaStatus === k ? 'on' : ''}">${l}<i>${n(k)}</i></button>`).join('')}</div>
    <input class="search" type="search" placeholder="Search ideas" value="${esc(S.ideaQ)}" id="iq" aria-label="Search ideas">
  </div>
  <div class="chips">${cats.map((c) => `<button class="chip ${S.ideaCat === c ? 'on' : ''}" data-icat="${esc(c)}">${esc(c === 'all' ? 'Everything' : catName(c))}<i>${c === 'all' ? all.length : all.filter((i) => i.category === c).length}</i></button>`).join('')}</div>
  <div class="ideas">${list.map(ideaRow).join('') || '<div class="empty"><h3>Nothing here</h3><p>Try another filter, or drop an idea in above.</p></div>'}</div>`)
}
async function loadIdeas() { S.ideas = await api('/api/ideas') }
function bindIdeas() {
  if (!S.ideas) { loadIdeas().then(() => { if (render.last === '/ideas') render() }).catch((e) => toast(e.message)); return }
  document.querySelectorAll('[data-ist]').forEach((b) => (b.onclick = () => { S.ideaStatus = b.dataset.ist; mem.set('studio.ideaStatus', S.ideaStatus); render() }))
  document.querySelectorAll('[data-icat]').forEach((b) => (b.onclick = () => { S.ideaCat = b.dataset.icat; mem.set('studio.ideaCat', S.ideaCat); render() }))
  document.querySelectorAll('[data-toggle]').forEach((b) => (b.onclick = () => { S.ideaOpen = S.ideaOpen === b.dataset.toggle ? null : b.dataset.toggle; render() }))
  const q = document.getElementById('iq')
  if (q) q.oninput = () => { S.ideaQ = q.value; const pos = q.selectionStart; render(); const q2 = document.getElementById('iq'); q2.focus(); q2.setSelectionRange(pos, pos) }
  const swap = (i) => { S.ideas = S.ideas.map((x) => (x.id === i.id ? i : x)) }
  const el = document.querySelector('.idea.open')
  if (el) {
    const id = el.dataset.idea
    el.querySelectorAll('[data-st]').forEach((b) => (b.onclick = async () => {
      try { swap(await api(`/api/ideas/${encodeURIComponent(id)}`, { json: { status: b.dataset.st, owner_note: el.querySelector('textarea').value } })); toast(b.dataset.st === 'picked' ? 'Picked: Claude makes it next' : b.dataset.st === 'dropped' ? 'Dropped' : 'Back in the bucket'); render() } catch (e) { toast(e.message) }
    }))
    el.querySelector('[data-save]').onclick = async () => {
      try { swap(await api(`/api/ideas/${encodeURIComponent(id)}`, { json: { owner_note: el.querySelector('textarea').value } })); toast('Note saved') } catch (e) { toast(e.message) }
    }
    const del = el.querySelector('[data-del]')
    if (del) del.onclick = async () => {
      if (!confirm('Delete this idea?')) return
      try { await api(`/api/ideas/${encodeURIComponent(id)}`, { method: 'DELETE' }); S.ideas = S.ideas.filter((x) => x.id !== id); S.ideaOpen = null; render() } catch (e) { toast(e.message) }
    }
  }
  const f = document.getElementById('addidea')
  f.onsubmit = async (e) => {
    e.preventDefault()
    const d = new FormData(f)
    try {
      const i = await api('/api/ideas', { json: { title: d.get('title'), breakdown: d.get('breakdown'), picked: !!d.get('picked') } })
      S.ideas = [i, ...S.ideas]; S.ideaOpen = i.id; S.ideaCat = 'all'; S.ideaStatus = 'open'; toast('In the bucket'); render()
    } catch (ex) { toast(ex.message) }
  }
}

/* ---------------------------------------------------------------- router */
function route() {
  if (!S.auth?.signed_in) return renderLock()
  render()
}
function render() {
  const h = location.hash.replace(/^#/, '') || '/'
  const y = scrollY
  const same = render.last === h
  render.last = h
  document.body.classList.toggle('detail', h.startsWith('/p/'))
  if (h.startsWith('/p/')) {
    const id = decodeURIComponent(h.slice(3))
    $app.innerHTML = viewPost(id)
    bindPost(id)
  } else if (h === '/ideas') { document.title = 'Ideas · Studio'; $app.innerHTML = viewIdeas(); bindIdeas() }
  else if (h === '/grid') { document.title = 'Grid · Studio'; $app.innerHTML = viewGrid(); bindGrid() }
  else if (h === '/results') { document.title = 'Results · Studio'; $app.innerHTML = viewResults() }
  else if (h === '/settings') { document.title = 'Settings · Studio'; $app.innerHTML = viewSettings(); bindSettings() }
  else { document.title = 'Scent Atlas Studio'; $app.innerHTML = viewBoard(); bindBoard() }
  if (same) scrollTo(0, y)
  else scrollTo(0, h === '/' ? (S.boardY || 0) : 0)
}
addEventListener('hashchange', () => {
  if (render.last === '/') S.boardY = scrollY
  route()
})

// swipe between posts on a phone, arrow keys (or j / k) on a computer, Esc back to the board
let touch0 = null
document.addEventListener('touchstart', (e) => {
  touch0 = null
  if (!location.hash.startsWith('#/p/') || e.touches.length > 1) return
  if (e.target.closest('video, input, textarea, select, .scroll-x, .trials, .vtabs, .acts, .tags, .caption')) return
  const t = e.touches[0]
  touch0 = { x: t.clientX, y: t.clientY, t: Date.now() }
}, { passive: true })
document.addEventListener('touchend', (e) => {
  if (!touch0) return
  const t = e.changedTouches[0], dx = t.clientX - touch0.x, dy = t.clientY - touch0.y, fast = Date.now() - touch0.t < 650
  touch0 = null
  if (fast && Math.abs(dx) > 70 && Math.abs(dy) < Math.abs(dx) * 0.5) {
    const nav = navFor(decodeURIComponent(location.hash.slice(4)))
    if (dx < 0) go(nav.next, 'l'); else go(nav.prev, 'r')
  }
}, { passive: true })
document.addEventListener('keydown', (e) => {
  if (!location.hash.startsWith('#/p/') || e.metaKey || e.ctrlKey || e.altKey) return
  if (/INPUT|TEXTAREA|SELECT|VIDEO/.test(document.activeElement?.tagName || '')) return
  const nav = navFor(decodeURIComponent(location.hash.slice(4)))
  if (e.key === 'ArrowRight' || e.key === 'j') go(nav.next, 'l')
  else if (e.key === 'ArrowLeft' || e.key === 'k') go(nav.prev, 'r')
  else if (e.key === 'Escape') location.hash = '#/'
})

async function load() {
  S.board = await api('/api/board')
}

// refresh when coming back to the tab (a session may have published something new)
document.addEventListener('visibilitychange', async () => {
  if (document.visibilityState !== 'visible' || !S.auth?.signed_in) return
  if (document.activeElement && /INPUT|TEXTAREA|SELECT/.test(document.activeElement.tagName)) return
  if (document.querySelector('video') && !document.querySelector('video').paused) return
  try { await load(); if (render.last === '/ideas') await loadIdeas(); render() } catch {}
})

;(async function boot() {
  $app.innerHTML = '<div class="lock"><div class="lock-card"><img class="lock-mark" src="/static/icon.svg" alt=""></div></div>'
  try {
    S.auth = await (await fetch('/api/auth', { credentials: 'same-origin' })).json()
    if (S.auth.signed_in) await load()
  } catch (e) {
    $app.innerHTML = `<div class="lock"><div class="lock-card"><h1>Offline</h1><p>${esc(e.message)}</p><button class="btn primary" onclick="location.reload()">Retry</button></div></div>`
    return
  }
  route()
})()
