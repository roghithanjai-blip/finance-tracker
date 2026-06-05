import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import AddAccountSheet from './AddAccountSheet'

export default function AccountCarousel({ onClose }) {
  const { accounts } = useFinance()
  const [index, setIndex] = useState(0)
  const [showAddAccount, setShowAddAccount] = useState(false)

  const active = accounts.filter(a => !a.archived)
  const items = [...active, { id: '__add__', name: 'Add Account' }]
  const current = items[index]

  return (
    <>
      <div style={styles.overlay} onClick={onClose}>
        <div style={styles.sheet} onClick={e => e.stopPropagation()}>
          <div style={styles.indicators}>
            {items.map((_, i) => (
              <div
                key={i}
                style={{
                  ...styles.dot,
                  ...(i === index ? styles.dotActive : {})
                }}
                onClick={() => setIndex(i)}
              />
            ))}
          </div>

          {current.id === '__add__' ? (
            <div style={styles.addCard} onClick={() => setShowAddAccount(true)}>
              <span style={styles.addIcon}>+</span>
              <span style={styles.addLabel}>Add Account</span>
            </div>
          ) : (
            <div style={styles.card}>
              <span style={styles.accountType}>{current.type}</span>
              <span style={styles.accountName}>{current.name}</span>
              <span style={styles.accountBalance}>
                ₹{current.balance.toLocaleString('en-IN')}
              </span>
            </div>
          )}

          <div style={styles.nav}>
            <button
              style={styles.navBtn}
              onClick={() => setIndex(i => Math.max(0, i - 1))}
              disabled={index === 0}
            >
              ←
            </button>
            <button
              style={styles.navBtn}
              onClick={() => setIndex(i => Math.min(items.length - 1, i + 1))}
              disabled={index === items.length - 1}
            >
              →
            </button>
          </div>

          <button style={styles.closeBtn} onClick={onClose}>Close</button>
        </div>
      </div>

      {showAddAccount && (
        <AddAccountSheet onClose={() => setShowAddAccount(false)} />
      )}
    </>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.7)',
    display: 'flex',
    alignItems: 'flex-end',
    zIndex: 100,
  },
  sheet: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '20px 20px 0 0',
    padding: '28px 24px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
  },
  indicators: {
    display: 'flex',
    justifyContent: 'center',
    gap: '6px',
  },
  dot: {
    width: '6px',
    height: '6px',
    borderRadius: '50%',
    background: 'var(--border)',
    cursor: 'pointer',
  },
  dotActive: {
    background: 'var(--text-primary)',
  },
  card: {
    background: 'var(--surface-2)',
    borderRadius: '16px',
    padding: '28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  accountType: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    textTransform: 'uppercase',
    letterSpacing: '0.08em',
  },
  accountName: {
    fontSize: '1.2rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  accountBalance: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
    marginTop: '8px',
  },
  addCard: {
    background: 'var(--surface-2)',
    borderRadius: '16px',
    padding: '28px 24px',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '12px',
    cursor: 'pointer',
    minHeight: '140px',
  },
  addIcon: {
    fontSize: '2rem',
    color: 'var(--text-secondary)',
  },
  addLabel: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
  },
  nav: {
    display: 'flex',
    justifyContent: 'center',
    gap: '32px',
  },
  navBtn: {
    fontSize: '1.4rem',
    color: 'var(--text-secondary)',
    padding: '8px 16px',
  },
  closeBtn: {
    width: '100%',
    padding: '14px',
    borderRadius: '12px',
    background: 'var(--surface-2)',
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
  },
}