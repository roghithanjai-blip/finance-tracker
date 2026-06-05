import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'

export default function Settings({ onBack }) {
  const [activeSection, setActiveSection] = useState(null)

  if (activeSection === 'accounts') return <ManageAccounts onBack={() => setActiveSection(null)} />
  if (activeSection === 'categories') return <ManageCategories onBack={() => setActiveSection(null)} />
  if (activeSection === 'sources') return <ManageSources onBack={() => setActiveSection(null)} />
  if (activeSection === 'archived') return <ArchivedItems onBack={() => setActiveSection(null)} />
  if (activeSection === 'data') return <ManageData onBack={() => setActiveSection(null)} />
  if (activeSection === 'about') return <About onBack={() => setActiveSection(null)} />

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>Settings</span>
      </div>

      <div style={styles.list}>
        {[
          { key: 'accounts', label: 'Manage Accounts' },
          { key: 'categories', label: 'Manage Categories' },
          { key: 'sources', label: 'Manage Income Sources' },
          { key: 'archived', label: 'Archived Items' },
          { key: 'data', label: 'Data' },
          { key: 'about', label: 'About' },
        ].map(item => (
          <button
            key={item.key}
            style={styles.row}
            onClick={() => setActiveSection(item.key)}
          >
            <span style={styles.rowLabel}>{item.label}</span>
            <span style={styles.arrow}>›</span>
          </button>
        ))}
      </div>
    </div>
  )
}

// ─── Manage Accounts ────────────────────────────────────────

function ManageAccounts({ onBack }) {
  const { accounts, archiveAccount } = useFinance()
  const active = accounts.filter(a => !a.archived)

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>Accounts</span>
      </div>
      <div style={styles.list}>
        {active.length === 0 && <p style={styles.empty}>No active accounts</p>}
        {active.map(acc => (
          <div key={acc.id} style={styles.row}>
            <div style={styles.rowInfo}>
              <span style={styles.rowLabel}>{acc.name}</span>
              <span style={styles.rowMeta}>
                {acc.type}{acc.subType ? ` · ${acc.subType}` : ''} · ₹{acc.balance.toLocaleString('en-IN')}
                {acc.minBalance > 0 ? ` · min ₹${acc.minBalance.toLocaleString('en-IN')}` : ''}
              </span>
            </div>
            <button style={styles.archiveBtn} onClick={() => archiveAccount(acc.id)}>
              Archive
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Manage Categories ───────────────────────────────────────

function ManageCategories({ onBack }) {
  const { categories, addCategory, archiveCategory } = useFinance()
  const [newName, setNewName] = useState('')
  const active = categories.filter(c => !c.archived)

  async function handleAdd() {
    if (!newName.trim()) return
    await addCategory(newName.trim())
    setNewName('')
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>Categories</span>
      </div>
      <div style={styles.addRow}>
        <input
          style={styles.addInput}
          placeholder="New category name"
          value={newName}
          onChange={e => setNewName(e.target.value)}
        />
        <button
          style={{ ...styles.addBtn, ...(!newName.trim() ? styles.disabled : {}) }}
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
      <div style={styles.list}>
        {active.map(cat => (
          <div key={cat.id} style={styles.row}>
            <span style={styles.rowLabel}>{cat.name}</span>
            <button style={styles.archiveBtn} onClick={() => archiveCategory(cat.id)}>
              Archive
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Manage Sources ──────────────────────────────────────────

function ManageSources({ onBack }) {
  const { sources, addSource, archiveSource } = useFinance()
  const [newName, setNewName] = useState('')
  const active = sources.filter(s => !s.archived)

  async function handleAdd() {
    if (!newName.trim()) return
    await addSource(newName.trim())
    setNewName('')
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>Income Sources</span>
      </div>
      <div style={styles.addRow}>
        <input
          style={styles.addInput}
          placeholder="New source name"
          value={newName}
          onChange={e => setNewName(e.target.value)}
        />
        <button
          style={{ ...styles.addBtn, ...(!newName.trim() ? styles.disabled : {}) }}
          onClick={handleAdd}
        >
          Add
        </button>
      </div>
      <div style={styles.list}>
        {active.map(src => (
          <div key={src.id} style={styles.row}>
            <span style={styles.rowLabel}>{src.name}</span>
            <button style={styles.archiveBtn} onClick={() => archiveSource(src.id)}>
              Archive
            </button>
          </div>
        ))}
      </div>
    </div>
  )
}

// ─── Archived Items ──────────────────────────────────────────

function ArchivedItems({ onBack }) {
  const { accounts, categories, sources, restoreAccount, restoreCategory, restoreSource } = useFinance()
  const archivedAccounts = accounts.filter(a => a.archived)
  const archivedCategories = categories.filter(c => c.archived)
  const archivedSources = sources.filter(s => s.archived)
  const hasAny = archivedAccounts.length > 0 || archivedCategories.length > 0 || archivedSources.length > 0

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>Archived</span>
      </div>
      {!hasAny && <p style={styles.empty}>Nothing archived yet</p>}
      {archivedAccounts.length > 0 && (
        <>
          <p style={styles.sectionLabel}>Accounts</p>
          <div style={styles.list}>
            {archivedAccounts.map(acc => (
              <div key={acc.id} style={styles.row}>
                <div style={styles.rowInfo}>
                  <span style={styles.rowLabel}>{acc.name}</span>
                  <span style={styles.rowMeta}>{acc.type}</span>
                </div>
                <button style={styles.restoreBtn} onClick={() => restoreAccount(acc.id)}>
                  Restore
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {archivedCategories.length > 0 && (
        <>
          <p style={styles.sectionLabel}>Categories</p>
          <div style={styles.list}>
            {archivedCategories.map(cat => (
              <div key={cat.id} style={styles.row}>
                <span style={styles.rowLabel}>{cat.name}</span>
                <button style={styles.restoreBtn} onClick={() => restoreCategory(cat.id)}>
                  Restore
                </button>
              </div>
            ))}
          </div>
        </>
      )}
      {archivedSources.length > 0 && (
        <>
          <p style={styles.sectionLabel}>Income Sources</p>
          <div style={styles.list}>
            {archivedSources.map(src => (
              <div key={src.id} style={styles.row}>
                <span style={styles.rowLabel}>{src.name}</span>
                <button style={styles.restoreBtn} onClick={() => restoreSource(src.id)}>
                  Restore
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  )
}

// ─── Manage Data ─────────────────────────────────────────────

function ManageData({ onBack }) {
  const { exportData, clearAllData } = useFinance()
  const [confirmClear, setConfirmClear] = useState(false)

  async function handleClear() {
    await clearAllData()
    setConfirmClear(false)
    onBack()
  }

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>Data</span>
      </div>

      <div style={styles.list}>
        <button style={styles.row} onClick={exportData}>
          <div style={styles.rowInfo}>
            <span style={styles.rowLabel}>Export Data</span>
            <span style={styles.rowMeta}>Download a JSON backup of all your data</span>
          </div>
          <span style={styles.arrow}>›</span>
        </button>

        <button style={styles.row} onClick={() => setConfirmClear(true)}>
          <div style={styles.rowInfo}>
            <span style={{ ...styles.rowLabel, color: 'var(--text-secondary)' }}>
              Clear All Data
            </span>
            <span style={styles.rowMeta}>Permanently delete everything</span>
          </div>
          <span style={styles.arrow}>›</span>
        </button>
      </div>

      {confirmClear && (
        <div style={styles.confirmOverlay}>
          <div style={styles.confirmSheet}>
            <span style={styles.confirmTitle}>Clear All Data?</span>
            <p style={styles.confirmText}>
              This will permanently delete all accounts, transactions, bills, and settings. This cannot be undone.
            </p>
            <button style={styles.dangerBtn} onClick={handleClear}>
              Yes, Clear Everything
            </button>
            <button style={styles.cancelBtn} onClick={() => setConfirmClear(false)}>
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

// ─── About ───────────────────────────────────────────────────

function About({ onBack }) {
  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <button style={styles.backBtn} onClick={onBack}>← Back</button>
        <span style={styles.title}>About</span>
      </div>
      <div style={styles.aboutContent}>
        <p style={styles.aboutTitle}>Finance Tracker</p>
        <p style={styles.aboutVersion}>Version 2.0</p>
        <p style={styles.aboutDesc}>
          A personal money operating system. Offline-first. No cloud. No accounts. Just your finances.
        </p>
      </div>
    </div>
  )
}

// ─── Shared styles ───────────────────────────────────────────

const styles = {
  container: {
    height: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    alignItems: 'center',
    gap: '16px',
    padding: '56px 24px 20px',
    flexShrink: 0,
    borderBottom: '1px solid var(--border-subtle)',
  },
  backBtn: {
    color: 'var(--text-secondary)',
    fontSize: '0.9rem',
    letterSpacing: '0.02em',
  },
  title: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
    letterSpacing: '-0.01em',
  },
  list: {
    flex: 1,
    overflowY: 'auto',
    padding: '8px 24px',
    display: 'flex',
    flexDirection: 'column',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '18px 0',
    borderBottom: '1px solid var(--border-subtle)',
    width: '100%',
    background: 'none',
    textAlign: 'left',
  },
  rowInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  rowLabel: {
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    fontWeight: '400',
  },
  rowMeta: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.02em',
  },
  arrow: {
    fontSize: '1.1rem',
    color: 'var(--text-muted)',
  },
  archiveBtn: {
    fontSize: '0.78rem',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '6px 14px',
    background: 'var(--surface)',
    letterSpacing: '0.02em',
  },
  restoreBtn: {
    fontSize: '0.78rem',
    color: 'var(--text-primary)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '6px 14px',
    background: 'var(--surface)',
    letterSpacing: '0.02em',
  },
  addRow: {
    display: 'flex',
    gap: '8px',
    padding: '16px 24px',
    flexShrink: 0,
    borderBottom: '1px solid var(--border-subtle)',
  },
  addInput: {
    flex: 1,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '13px 16px',
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    outline: 'none',
  },
  addBtn: {
    padding: '13px 20px',
    borderRadius: '12px',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '0.9rem',
    fontWeight: '600',
    letterSpacing: '0.01em',
  },
  empty: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    padding: '32px 24px',
    textAlign: 'center',
    letterSpacing: '0.02em',
  },
  sectionLabel: {
    fontSize: '0.68rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
    padding: '20px 24px 4px',
  },
  disabled: {
    opacity: 0.25,
  },
  aboutContent: {
    padding: '36px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  aboutTitle: {
    fontSize: '1.3rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  aboutVersion: {
    fontSize: '0.8rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.04em',
  },
  aboutDesc: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.7',
    marginTop: '12px',
  },
  confirmOverlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.85)',
    display: 'flex',
    alignItems: 'flex-end',
    zIndex: 300,
  },
  confirmSheet: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '24px 24px 0 0',
    padding: '32px 24px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    borderTop: '1px solid var(--border)',
  },
  confirmTitle: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  confirmText: {
    fontSize: '0.9rem',
    color: 'var(--text-secondary)',
    lineHeight: '1.6',
  },
  dangerBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--surface-2)',
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    fontWeight: '600',
    border: '1px solid var(--border)',
    marginTop: '8px',
  },
  cancelBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '0.95rem',
    fontWeight: '600',
  },
}