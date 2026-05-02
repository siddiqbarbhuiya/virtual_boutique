/**
 * sync-context.js
 *
 * Scans the MAISON ÉLITE project and regenerates PROJECT_CONTEXT.md.
 * Also appends a timestamped entry to CHANGELOG.md when anything changes.
 *
 * Run: node scripts/sync-context.js
 * Auto-triggered by the Claude Code Stop hook in .claude/settings.json
 */

import fs from 'fs'
import path from 'path'
import { fileURLToPath } from 'url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT = path.resolve(__dirname, '..')

// ─── helpers ────────────────────────────────────────────────────────────────

function read(rel) {
  const full = path.join(ROOT, rel)
  return fs.existsSync(full) ? fs.readFileSync(full, 'utf8') : ''
}

function write(rel, content) {
  const full = path.join(ROOT, rel)
  fs.mkdirSync(path.dirname(full), { recursive: true })
  fs.writeFileSync(full, content, 'utf8')
}

function scanDir(rel, exts = ['.jsx', '.js', '.tsx', '.ts']) {
  const abs = path.join(ROOT, rel)
  if (!fs.existsSync(abs)) return []
  const results = []
  for (const entry of fs.readdirSync(abs, { withFileTypes: true })) {
    const child = path.join(rel, entry.name)
    if (entry.isDirectory()) {
      results.push(...scanDir(child, exts))
    } else if (exts.some(e => entry.name.endsWith(e))) {
      results.push(child.replace(/\\/g, '/'))
    }
  }
  return results.sort()
}

function recentlyModified(relPaths, withinMs = 48 * 60 * 60 * 1000) {
  const cutoff = Date.now() - withinMs
  return relPaths.filter(r => {
    try {
      return fs.statSync(path.join(ROOT, r)).mtimeMs > cutoff
    } catch { return false }
  })
}

// ─── parsers ────────────────────────────────────────────────────────────────

function parseProducts(src) {
  const items = []
  // Each product is a { ... } block; extract named fields
  for (const m of src.matchAll(/\{([^{}]*)\}/gs)) {
    const b = m[1]
    const id    = b.match(/\bid:\s*(\d+)/)?.[1]
    const name  = b.match(/\bname:\s*['"]([^'"]+)['"]/)?.[1]
    const cat   = b.match(/\bcategory:\s*['"]([^'"]+)['"]/)?.[1]
    const price = b.match(/\bprice:\s*(\d+)/)?.[1]
    const color = b.match(/\bcolor:\s*['"]([^'"]+)['"]/)?.[1]
    const badge = b.match(/\bbadge:\s*(?:'([^']*)'|null)/)?.[1] ?? null
    if (id && name && cat && price) {
      items.push({ id: +id, name, category: cat, price: +price, color, badge })
    }
  }
  return items.sort((a, b) => a.id - b.id)
}

function parseCategories(src) {
  const m = src.match(/export const categories\s*=\s*\[([^\]]+)\]/)
  if (!m) return []
  return [...m[1].matchAll(/['"]([^'"]+)['"]/g)].map(x => x[1])
}

function parseStoreKeys(src) {
  const state = [], actions = [], getters = []
  // state: lines like "  key: primitiveOrArray,"
  for (const m of src.matchAll(/^\s{2}(\w+):\s*(?:'[^']*'|"[^"]*"|\d+|true|false|null|\[\])/gm))
    state.push(m[1])
  // actions: "  key: (...) => ..." or "  key: (state) => ..."
  for (const m of src.matchAll(/^\s{2}(\w+):\s*(?:\([^)]*\)|[a-zA-Z_]\w*)\s*=>/gm))
    actions.push(m[1])
  // computed getters: "  get key()"
  for (const m of src.matchAll(/^\s{2}get\s+(\w+)\s*\(/gm))
    getters.push(m[1])
  return { state, actions, getters }
}

function parseDependencies(src) {
  try {
    const pkg = JSON.parse(src)
    const deps = Object.keys(pkg.dependencies || {})
    const dev = Object.keys(pkg.devDependencies || {})
    return { deps, dev }
  } catch { return { deps: [], dev: [] } }
}

// ─── snapshot ────────────────────────────────────────────────────────────────

function buildSnapshot() {
  const productsSrc  = read('src/data/products.js')
  const storeSrc     = read('src/store/useStore.js')
  const pkgSrc       = read('package.json')

  const products    = parseProducts(productsSrc)
  const categories  = parseCategories(productsSrc)
  const store       = parseStoreKeys(storeSrc)
  const { deps, dev } = parseDependencies(pkgSrc)

  const sceneComponents = scanDir('src/components/scene').map(f => path.basename(f))
  const uiComponents    = scanDir('src/components/ui').map(f => path.basename(f))
  const dataFiles       = scanDir('src/data').map(f => path.basename(f))
  const storeFiles      = scanDir('src/store').map(f => path.basename(f))
  const allSrc          = scanDir('src')
  const recent          = recentlyModified(allSrc)

  return {
    timestamp: new Date().toISOString(),
    products,
    categories,
    store,
    sceneComponents,
    uiComponents,
    dataFiles,
    storeFiles,
    allSrcFiles: allSrc,
    recentFiles: recent,
    dependencies: deps,
    devDependencies: dev,
  }
}

// ─── diff ────────────────────────────────────────────────────────────────────

function diffSnapshots(prev, next) {
  if (!prev) return null
  const changes = []

  // Products
  const prevIds = new Set(prev.products.map(p => p.id))
  const nextIds = new Set(next.products.map(p => p.id))
  const added   = next.products.filter(p => !prevIds.has(p.id))
  const removed = prev.products.filter(p => !nextIds.has(p.id))
  if (added.length)   changes.push(`Added products: ${added.map(p => `"${p.name}" (#${p.id})`).join(', ')}`)
  if (removed.length) changes.push(`Removed products: ${removed.map(p => `"${p.name}" (#${p.id})`).join(', ')}`)

  // Detect renamed/updated products (same id, different name or price)
  for (const np of next.products) {
    const pp = prev.products.find(p => p.id === np.id)
    if (pp && (pp.name !== np.name || pp.price !== np.price || pp.category !== np.category)) {
      changes.push(`Updated product #${np.id}: "${pp.name}" → "${np.name}" (${pp.category} $${pp.price} → ${np.category} $${np.price})`)
    }
  }

  // Components
  const prevScene = new Set(prev.sceneComponents)
  const nextScene = new Set(next.sceneComponents)
  const addedScene   = next.sceneComponents.filter(c => !prevScene.has(c))
  const removedScene = prev.sceneComponents.filter(c => !nextScene.has(c))
  if (addedScene.length)   changes.push(`Added scene components: ${addedScene.join(', ')}`)
  if (removedScene.length) changes.push(`Removed scene components: ${removedScene.join(', ')}`)

  const prevUI = new Set(prev.uiComponents)
  const nextUI = new Set(next.uiComponents)
  const addedUI   = next.uiComponents.filter(c => !prevUI.has(c))
  const removedUI = prev.uiComponents.filter(c => !nextUI.has(c))
  if (addedUI.length)   changes.push(`Added UI components: ${addedUI.join(', ')}`)
  if (removedUI.length) changes.push(`Removed UI components: ${removedUI.join(', ')}`)

  // Store
  const addedState   = next.store.state.filter(k => !prev.store.state.includes(k))
  const removedState = prev.store.state.filter(k => !next.store.state.includes(k))
  const addedActions = next.store.actions.filter(k => !prev.store.actions.includes(k))
  const removedActions = prev.store.actions.filter(k => !next.store.actions.includes(k))
  if (addedState.length)    changes.push(`New store state: ${addedState.join(', ')}`)
  if (removedState.length)  changes.push(`Removed store state: ${removedState.join(', ')}`)
  if (addedActions.length)  changes.push(`New store actions: ${addedActions.join(', ')}`)
  if (removedActions.length) changes.push(`Removed store actions: ${removedActions.join(', ')}`)

  // Dependencies
  const prevDeps = new Set(prev.dependencies)
  const nextDeps = new Set(next.dependencies)
  const addedDeps   = next.dependencies.filter(d => !prevDeps.has(d))
  const removedDeps = prev.dependencies.filter(d => !nextDeps.has(d))
  if (addedDeps.length)   changes.push(`Added dependencies: ${addedDeps.join(', ')}`)
  if (removedDeps.length) changes.push(`Removed dependencies: ${removedDeps.join(', ')}`)

  return changes
}

// ─── render markdown ─────────────────────────────────────────────────────────

function renderProjectContext(snap) {
  const { timestamp, products, categories, store, sceneComponents, uiComponents,
          dataFiles, storeFiles, allSrcFiles, recentFiles, dependencies, devDependencies } = snap

  const catCounts = {}
  for (const p of products) catCounts[p.category] = (catCounts[p.category] || 0) + 1

  const productTable = [
    '| ID | Name | Category | Price | Badge |',
    '|----|------|----------|-------|-------|',
    ...products.map(p =>
      `| ${p.id} | ${p.name} | ${p.category} | $${p.price} | ${p.badge || '—'} |`
    )
  ].join('\n')

  const recentSection = recentFiles.length
    ? recentFiles.map(f => `- \`${f}\``).join('\n')
    : '_No files modified in the last 48 hours._'

  return `# PROJECT_CONTEXT.md
> **Auto-generated** by \`scripts/sync-context.js\` — do not edit manually.
> Last updated: \`${timestamp}\`

---

## Product Catalog (${products.length} items)

${productTable}

### Categories (${categories.join(', ')})
${Object.entries(catCounts).map(([cat, n]) => `- ${cat}: ${n} items`).join('\n')}

---

## Components

### Scene Components (\`src/components/scene/\` — ${sceneComponents.length} files)
${sceneComponents.map(c => `- \`${c}\``).join('\n')}

### UI Components (\`src/components/ui/\` — ${uiComponents.length} files)
${uiComponents.map(c => `- \`${c}\``).join('\n')}

---

## Zustand Store (\`src/store/useStore.js\`)

**State fields:** ${store.state.join(', ')}

**Actions:** ${store.actions.map(a => `\`${a}\``).join(', ')}

**Computed getters:** ${store.getters.map(g => `\`${g}\``).join(', ')}

---

## Data Files (\`src/data/\`)
${dataFiles.map(f => `- \`${f}\``).join('\n')}

## All Source Files (${allSrcFiles.length} total)
${allSrcFiles.map(f => `- \`${f}\``).join('\n')}

---

## Dependencies
**Runtime (${dependencies.length}):** ${dependencies.join(', ')}

**Dev (${devDependencies.length}):** ${devDependencies.join(', ')}

---

## Recently Modified Files (last 48 h)
${recentSection}
`
}

// ─── main ────────────────────────────────────────────────────────────────────

const SNAPSHOT_PATH  = '.claude/context-snapshot.json'
const CONTEXT_PATH   = 'PROJECT_CONTEXT.md'
const CHANGELOG_PATH = 'CHANGELOG.md'

const snap = buildSnapshot()

// Load previous snapshot
let prev = null
const prevRaw = read(SNAPSHOT_PATH)
if (prevRaw) {
  try { prev = JSON.parse(prevRaw) } catch {}
}

// Diff
const changes = diffSnapshots(prev, snap)
const hasChanges = !prev || (changes && changes.length > 0)

// Always rewrite the context file
write(CONTEXT_PATH, renderProjectContext(snap))
write(SNAPSHOT_PATH, JSON.stringify(snap, null, 2))

// Append to changelog only when something actually changed
if (hasChanges) {
  const date = snap.timestamp.slice(0, 10)
  let entry
  if (!prev) {
    entry = `## ${date} — Initial snapshot\n- PROJECT_CONTEXT.md created with ${snap.products.length} products, ${snap.sceneComponents.length + snap.uiComponents.length} components.\n`
  } else {
    entry = `## ${date}\n${changes.map(c => `- ${c}`).join('\n')}\n`
  }
  const existing = read(CHANGELOG_PATH)
  // Insert after the heading if present, else prepend
  if (existing.startsWith('# Changelog')) {
    write(CHANGELOG_PATH, existing.replace('# Changelog\n', `# Changelog\n\n${entry}`))
  } else {
    write(CHANGELOG_PATH, `# Changelog\n\n${entry}${existing ? '\n' + existing : ''}`)
  }
  console.log('[sync-context] Changes detected:')
  changes?.forEach(c => console.log('  •', c))
} else {
  console.log('[sync-context] No changes detected.')
}

console.log(`[sync-context] PROJECT_CONTEXT.md updated (${snap.products.length} products, ${snap.sceneComponents.length + snap.uiComponents.length} components)`)
