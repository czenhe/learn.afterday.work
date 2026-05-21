/* learn.afterday.work — BMAD Docs Viewer JS */

document.addEventListener('DOMContentLoaded', () => {
  initMermaid()
  initHighlight()
  buildSidebarNav()
  initScrollSpy()
  initSidebarToggle()
})

function initMermaid() {
  if (typeof mermaid === 'undefined') return
  mermaid.initialize({
    startOnLoad: true,
    theme: 'dark',
    themeVariables: {
      background: '#161b22',
      primaryColor: '#1c2128',
      primaryTextColor: '#e6edf3',
      primaryBorderColor: '#30363d',
      lineColor: '#58a6ff',
      secondaryColor: '#1c2128',
      tertiaryColor: '#0d1117',
    },
  })
}

function initHighlight() {
  if (typeof hljs === 'undefined') return
  document.querySelectorAll('pre code').forEach(el => {
    hljs.highlightElement(el)
  })
}

function buildSidebarNav() {
  const nav = document.querySelector('.sb-nav')
  if (!nav) return

  const headings = document.querySelectorAll('main h2')
  headings.forEach(h => {
    if (!h.id) {
      h.id = h.textContent.trim()
        .toLowerCase()
        .replace(/\s+/g, '-')
        .replace(/[^\w\-]/g, '')
    }
    const li = document.createElement('li')
    const a = document.createElement('a')
    a.href = `#${h.id}`
    a.textContent = h.textContent
    li.appendChild(a)
    nav.appendChild(li)
  })
}

function initScrollSpy() {
  const navLinks = () => document.querySelectorAll('.sb-nav a')

  const observer = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return
      navLinks().forEach(a => a.classList.remove('active'))
      const active = document.querySelector(`.sb-nav a[href="#${entry.target.id}"]`)
      if (active) active.classList.add('active')
    })
  }, { rootMargin: '-10% 0px -80% 0px' })

  document.querySelectorAll('main h2[id]').forEach(h => observer.observe(h))
}

function initSidebarToggle() {
  const sidebar = document.querySelector('.sidebar')
  if (!sidebar) return

  const btn = document.createElement('button')
  btn.className = 'sb-toggle'
  btn.textContent = '☰'
  btn.setAttribute('aria-label', 'メニューを開く')
  document.body.appendChild(btn)

  btn.addEventListener('click', () => {
    sidebar.classList.toggle('open')
    btn.textContent = sidebar.classList.contains('open') ? '✕' : '☰'
  })

  document.addEventListener('click', e => {
    if (!sidebar.contains(e.target) && e.target !== btn) {
      sidebar.classList.remove('open')
      btn.textContent = '☰'
    }
  })
}
