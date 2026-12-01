import {
  bom,
  bomSubtotal,
  lineTotal,
  money,
  storeChecked,
  tiers,
} from './plan.js'

const stockLabel = {
  'in-stock': 'In stock',
  notify: 'Notify only',
  verify: 'Re-check',
}

function renderEstimates() {
  const root = document.getElementById('estimates-grid')
  if (!root) return

  root.innerHTML = tiers
    .map(
      (tier) => `
      <article class="phase">
        <h3>${tier.name}</h3>
        <p class="phase-tagline">${tier.tagline}</p>
        <p class="phase-price">${money(tier.hardwareLow)} – ${money(tier.hardwareHigh)}</p>
        <ul>
          ${tier.includes.map((item) => `<li>${item}</li>`).join('')}
        </ul>
        <p class="phase-labor">${tier.laborNote}</p>
      </article>
    `,
    )
    .join('')

  const totalLow = tiers.reduce((s, t) => s + t.hardwareLow, 0)
  const totalHigh = tiers.reduce((s, t) => s + t.hardwareHigh, 0)
  const summary = document.getElementById('estimate-summary')
  if (summary) {
    summary.textContent = `All three phases hardware: about ${money(totalLow)} – ${money(totalHigh)} before labor, tax, and surcharges.`
  }
}

function renderBom() {
  const body = document.getElementById('bom-body')
  const totalEl = document.getElementById('bom-total')
  const recommendedEl = document.getElementById('bom-recommended')
  if (!body) return

  body.innerHTML = bom
    .map((line) => {
      const total = lineTotal(line)
      return `
        <tr data-tier="${line.tier}">
          <td>${line.category}</td>
          <td>
            <strong>${line.item}</strong>
            <span class="sku">${line.sku}</span>
            ${line.note ? `<span class="note">${line.note}</span>` : ''}
          </td>
          <td>${line.qty}</td>
          <td>${money(line.unitUsd)}</td>
          <td>${money(total)}</td>
          <td><span class="stock stock-${line.stock}">${stockLabel[line.stock]}</span></td>
        </tr>
      `
    })
    .join('')

  if (totalEl) {
    totalEl.textContent = money(bomSubtotal())
  }
  if (recommendedEl) {
    recommendedEl.textContent = money(
      bomSubtotal((line) => line.tier !== 'optional'),
    )
  }
}

function renderStockNote() {
  const list = document.getElementById('doorbell-stock')
  const stamp = document.getElementById('store-stamp')
  if (list) {
    list.innerHTML = `
      <li>${storeChecked.doorbell.lite}</li>
      <li>${storeChecked.doorbell.g4Pro}</li>
      <li>${storeChecked.doorbell.g4ProKit}</li>
    `
  }
  if (stamp) stamp.textContent = storeChecked.dateLabel
  const disclaimer = document.getElementById('price-disclaimer')
  if (disclaimer) disclaimer.textContent = storeChecked.disclaimer
}

function initNav() {
  const header = document.querySelector('.site-header')
  if (!header) return

  const onScroll = () => {
    header.classList.toggle('is-scrolled', window.scrollY > 12)
  }
  onScroll()
  window.addEventListener('scroll', onScroll, { passive: true })
}

function initSchematicZoom() {
  const viewer = document.getElementById('schematic-viewer')
  if (!viewer) return

  const stage = viewer.querySelector('.schematic-stage')
  const image = viewer.querySelector('.schematic-image')
  const levelEl = viewer.querySelector('.zoom-level')
  if (!stage || !image || !levelEl) return

  const MIN = 0.25
  const MAX = 8
  let scale = 1
  let x = 0
  let y = 0
  let dragging = false
  let moved = false
  let lastX = 0
  let lastY = 0

  function applyTransform() {
    image.style.transform = `translate(-50%, -50%) translate(${x}px, ${y}px) scale(${scale})`
    levelEl.textContent = `${Math.round(scale * 100)}%`
  }

  function fitToStage() {
    const sw = stage.clientWidth || 1
    const sh = stage.clientHeight || 1
    const iw = image.naturalWidth || image.width || 1
    const ih = image.naturalHeight || image.height || 1
    scale = Math.min(sw / iw, sh / ih) * 0.96
    scale = Math.max(MIN, Math.min(MAX, scale))
    x = 0
    y = 0
    applyTransform()
  }

  function stageCenter() {
    const rect = stage.getBoundingClientRect()
    return {
      x: rect.left + rect.width / 2,
      y: rect.top + rect.height / 2,
    }
  }

  function zoomAt(factor, clientX, clientY) {
    const rect = stage.getBoundingClientRect()
    const cx = clientX - rect.left - rect.width / 2
    const cy = clientY - rect.top - rect.height / 2
    const next = Math.max(MIN, Math.min(MAX, scale * factor))
    const ratio = next / scale
    x = cx - (cx - x) * ratio
    y = cy - (cy - y) * ratio
    scale = next
    applyTransform()
  }

  function ready() {
    fitToStage()
  }

  if (image.complete && image.naturalWidth > 0) ready()
  else image.addEventListener('load', ready, { once: true })

  viewer.querySelectorAll('[data-zoom-action]').forEach((btn) => {
    btn.addEventListener('click', (event) => {
      event.preventDefault()
      event.stopPropagation()
      const action = btn.getAttribute('data-zoom-action')
      const center = stageCenter()
      if (action === 'in') zoomAt(1.25, center.x, center.y)
      else if (action === 'out') zoomAt(1 / 1.25, center.x, center.y)
      else if (action === 'reset') fitToStage()
    })
  })

  stage.addEventListener(
    'wheel',
    (event) => {
      event.preventDefault()
      const factor = event.deltaY < 0 ? 1.12 : 1 / 1.12
      zoomAt(factor, event.clientX, event.clientY)
    },
    { passive: false },
  )

  stage.addEventListener('pointerdown', (event) => {
    if (event.button !== 0) return
    dragging = true
    moved = false
    lastX = event.clientX
    lastY = event.clientY
    stage.classList.add('is-dragging')
    stage.setPointerCapture(event.pointerId)
  })

  stage.addEventListener('pointermove', (event) => {
    if (!dragging) return
    const dx = event.clientX - lastX
    const dy = event.clientY - lastY
    if (Math.abs(dx) + Math.abs(dy) > 2) moved = true
    x += dx
    y += dy
    lastX = event.clientX
    lastY = event.clientY
    applyTransform()
  })

  const endDrag = (event) => {
    if (!dragging) return
    dragging = false
    stage.classList.remove('is-dragging')
    if (stage.hasPointerCapture?.(event.pointerId)) {
      stage.releasePointerCapture(event.pointerId)
    }
    // Tap zooms in once so click feedback is obvious
    if (!moved) zoomAt(1.35, event.clientX, event.clientY)
  }

  stage.addEventListener('pointerup', endDrag)
  stage.addEventListener('pointercancel', endDrag)

  stage.addEventListener('keydown', (event) => {
    const center = stageCenter()
    if (event.key === '+' || event.key === '=') {
      event.preventDefault()
      zoomAt(1.25, center.x, center.y)
    }
    if (event.key === '-' || event.key === '_') {
      event.preventDefault()
      zoomAt(1 / 1.25, center.x, center.y)
    }
    if (event.key === '0') {
      event.preventDefault()
      fitToStage()
    }
  })

  window.addEventListener('resize', () => {
    fitToStage()
  })
}

renderEstimates()
renderBom()
renderStockNote()
initNav()
initSchematicZoom()
