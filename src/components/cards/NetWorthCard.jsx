import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import AccountCarousel from '../sheets/AccountCarousel'

export default function NetWorthCard() {
  const { netWorth, settings, togglePrivacyMode } = useFinance()
  const [showCarousel, setShowCarousel] = useState(false)
  const masked = settings.privacyMode

  return (
    <>
      <div style={styles.card} onClick={() => setShowCarousel(true)}>
        <div style={styles.topRow}>
          <span style={styles.label}>Net Worth</span>
          <button
            style={styles.eyeBtn}
            onClick={e => {
              e.stopPropagation()
              togglePrivacyMode()
            }}
          >
            {masked ? (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            ) : (
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            )}
          </button>
        </div>

        {masked ? (
          <span style={styles.masked}>── ── ──</span>
        ) : (
          <span style={styles.amount}>₹{netWorth.toLocaleString('en-IN')}</span>
        )}

        <span style={styles.hint}>tap to view accounts →</span>
      </div>

      {showCarousel && (
        <AccountCarousel onClose={() => setShowCarousel(false)} />
      )}
    </>
  )
}

const styles = {
  card: {
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '28px 24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    cursor: 'pointer',
  },
  topRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  eyeBtn: {
    color: 'var(--text-muted)',
    padding: '4px',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
  },
  amount: {
    fontSize: '2.6rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.03em',
    lineHeight: 1.1,
    marginTop: '4px',
  },
  masked: {
    fontSize: '2rem',
    fontWeight: '700',
    color: 'var(--text-muted)',
    letterSpacing: '0.1em',
    marginTop: '4px',
  },
  hint: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    marginTop: '6px',
    letterSpacing: '0.02em',
  },
}