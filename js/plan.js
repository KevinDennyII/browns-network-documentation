/** Prices checked against store.ui.com US list (Nov 2026). Confirm cart before ordering. */

export const house = {
  address: '8021 Blue Oak Way',
  resident: 'Sean Brown',
  builder: 'Monticello Homes',
  lotSqFt: 43952,
  coveredSqFt: 6058,
}

export const bom = [
  {
    category: 'Core network',
    item: 'Cloud Gateway Fiber',
    sku: 'UCG-Fiber',
    qty: 1,
    unitUsd: 279,
    note: '10G uplink, IDS/IPS, Protect with added NVMe',
    stock: 'in-stock',
    tier: 'core',
  },
  {
    category: 'Core network',
    item: 'M.2 SSD tray + 1–2TB NVMe',
    sku: 'UCG tray + drive',
    qty: 1,
    unitUsd: 140,
    note: 'Required for Protect on Fiber',
    stock: 'verify',
    tier: 'core',
  },
  {
    category: 'Core network',
    item: 'Pro Max 16 PoE',
    sku: 'USW-Pro-Max-16-PoE',
    qty: 1,
    unitUsd: 399,
    note: '2.5G + PoE++ for APs and cameras',
    stock: 'in-stock',
    tier: 'core',
  },
  {
    category: 'Wi‑Fi',
    item: 'U7 Pro',
    sku: 'U7-Pro',
    qty: 2,
    unitUsd: 189,
    note: 'Great Room + primary coverage',
    stock: 'in-stock',
    tier: 'core',
  },
  {
    category: 'Wi‑Fi',
    item: 'U7 Lite',
    sku: 'U7-Lite',
    qty: 2,
    unitUsd: 99,
    note: 'Bedroom / bonus wing fill',
    stock: 'in-stock',
    tier: 'core',
  },
  {
    category: 'Wi‑Fi',
    item: 'U7 Outdoor (optional)',
    sku: 'U7-Outdoor',
    qty: 1,
    unitUsd: 229,
    note: 'Patio + yard if indoor spill is weak',
    stock: 'verify',
    tier: 'optional',
  },
  {
    category: 'Protect',
    item: 'Doorbell Lite',
    sku: 'UVC-Doorbell-Lite-B',
    qty: 1,
    unitUsd: 99,
    note: 'US store in stock. G4 Doorbell Pro: notify only.',
    stock: 'in-stock',
    tier: 'security',
  },
  {
    category: 'Protect',
    item: 'WiFi Smart Chime',
    sku: 'UP-Chime',
    qty: 1,
    unitUsd: 59,
    note: '',
    stock: 'in-stock',
    tier: 'security',
  },
  {
    category: 'Protect',
    item: 'G6 Bullet',
    sku: 'UVC-G6-Bullet',
    qty: 2,
    unitUsd: 199,
    note: 'Driveway approach + garage corner',
    stock: 'in-stock',
    tier: 'security',
  },
  {
    category: 'Protect',
    item: 'G6 Turret',
    sku: 'UVC-G6-Turret',
    qty: 2,
    unitUsd: 199,
    note: 'Porch soffit + rear patio',
    stock: 'in-stock',
    tier: 'security',
  },
  {
    category: 'Protect',
    item: 'G5 Turret Ultra (budget fill)',
    sku: 'UVC-G5-Turret-Ultra',
    qty: 2,
    unitUsd: 129,
    note: 'Side yards / pool stub later',
    stock: 'verify',
    tier: 'optional',
  },
  {
    category: 'Automation',
    item: 'Home Assistant Green or mini PC',
    sku: 'HA hardware',
    qty: 1,
    unitUsd: 150,
    note: 'Local brain; Matter/Zigbee as needed',
    stock: 'verify',
    tier: 'automation',
  },
  {
    category: 'Automation',
    item: 'SkyConnect / ZBT-1 + starter sensors',
    sku: 'Zigbee kit',
    qty: 1,
    unitUsd: 120,
    note: 'Contact, motion, temp — expand over time',
    stock: 'verify',
    tier: 'automation',
  },
  {
    category: 'Power',
    item: 'UPS for rack / utility shelf',
    sku: 'UPS ~1000VA',
    qty: 1,
    unitUsd: 180,
    note: 'Gateway + switch + HA ride through blips',
    stock: 'verify',
    tier: 'core',
  },
  {
    category: 'Plant',
    item: 'Cat6A runs, patch, keystones, rack/shelf',
    sku: 'structured cabling',
    qty: 1,
    unitUsd: 450,
    note: 'Pull while walls/attic are friendly',
    stock: 'verify',
    tier: 'core',
  },
]

export const tiers = [
  {
    name: 'Phase 1 — Network spine',
    tagline: 'Gateway, PoE, Wi‑Fi, VLANs, UPS',
    includes: [
      'Cloud Gateway Fiber + Pro Max 16 PoE',
      '4× Wi‑Fi 7 APs (2 Pro + 2 Lite)',
      'Trusted / IoT / Guest / Cameras SSIDs',
      'Cabling allowance + UPS',
    ],
    hardwareLow: 2200,
    hardwareHigh: 2800,
    laborNote: 'Half to full day if drops exist; more if fishing attic.',
  },
  {
    name: 'Phase 2 — Eyes on the house',
    tagline: 'Doorbell Lite + 4 cameras + Protect storage',
    includes: [
      'Doorbell Lite + chime (G4 Pro unavailable)',
      '2× G6 Bullet + 2× G6 Turret',
      'NVMe for Protect retention',
      'Camera VLAN + firewall rules',
    ],
    hardwareLow: 1100,
    hardwareHigh: 1600,
    laborNote: 'Exterior mounts through stucco/masonry take time.',
  },
  {
    name: 'Phase 3 — Automation that sticks',
    tagline: 'Home Assistant + Apple Home + scenes',
    includes: [
      'HA host + Zigbee/Matter radio',
      'HomeKit Bridge for Siri',
      'Landscape / Xmas / soffit timers → HA',
      'Protect events driving lights',
    ],
    hardwareLow: 300,
    hardwareHigh: 800,
    laborNote: 'Ongoing — “not maintenance free” is the feature.',
  },
]

export const storeChecked = {
  dateLabel: 'Checked Nov 30, 2026 against store.ui.com (US)',
  doorbell: {
    g4Pro: 'G4 Doorbell Pro — Notify me when available (~$299 list)',
    g4ProKit: 'G4 Doorbell Pro PoE Kit — No restock date yet (~$379 list)',
    lite: 'Doorbell Lite — In stock / Add to Cart (~$99 list)',
  },
  disclaimer:
    'List prices exclude store surcharges, tax, shipping, and installation. Re-check the Ubiquiti cart before ordering.',
}

export function money(n) {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    maximumFractionDigits: 0,
  }).format(n)
}

export function lineTotal(line) {
  return line.qty * line.unitUsd
}

export function bomSubtotal(predicate = () => true) {
  return bom.filter(predicate).reduce((sum, line) => sum + lineTotal(line), 0)
}
