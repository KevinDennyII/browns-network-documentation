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

renderEstimates()
renderBom()
renderStockNote()
initNav()
