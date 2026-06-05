import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'

export default function AvailableCard() {
  const { netWorth, upcomingTotal, available } = useFinance()
  const [showBreakdown, setShowBreakdown] = useState(false)

  return (
    <>
      <div style={styles.card} onClick={() => setShowBreakdown(true)}>
        <span style={styles.label}>Available</span>
        <span style={styles.amount}>₹{available.toLocaleString('en-IN')}</span>
        <span style={styles.hint}>to spend →</span>
      </div>

      {showBreakdown && (
        <div style={styles.overlay} onClick={() => setShowBreakdown(false)}>
          <div style={styles.sheet} onClick={e => e.stopPropagation()}>
            <span style={styles.sheetLabel}>Breakdown</span>

            <div style={styles.row}>
              <span style={styles.rowLabel}>Net Worth</span>
              <span style={styles.rowValue}>₹{netWorth.toLocaleString('en-IN')}</span>
            </div>
            <div style={styles.divider} />
            <div style={styles.row}>
              <span style={styles.rowLabel}>Upcoming Bills</span>
              <span style={styles.rowValue}>− ₹{upcomingTotal.toLocaleString('en-IN')}</span>
            </div>
            <div style={styles.divider} />
            <div style={styles.row}>
              <span style={styles.rowLabelBold}>Available</span>
              <span style={styles.rowValueBold}>₹{available.toLocaleString('en-IN')}</span>
            </div>

            <button style={styles.closeButton} onClick={() => setShowBreakdown(false)}>
              Done
            </button>
          </div>
        </div>
      )}
    </>
  )
}

const styles = {
  card: {
    flex: 1,
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '22px 18px',
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
    cursor: 'pointer',
  },
  label: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  amount: {
    fontSize: '1.5rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
    lineHeight: 1.1,
    marginTop: '4px',
  },
  hint: {
    fontSize: '0.68rem',
    color: 'var(--text-muted)',
    marginTop: '4px',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.8)',
    display: 'flex',
    alignItems: 'flex-end',
    zIndex: 100,
  },
  sheet: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '24px 24px 0 0',
    padding: '32px 24px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    borderTop: '1px solid var(--border)',
  },
  sheetLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
    marginBottom: '4px',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  rowLabel: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
  },
  rowLabelBold: {
    fontSize: '0.95rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  rowValue: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    fontVariantNumeric: 'tabular-nums',
  },
  rowValueBold: {
    fontSize: '1rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    fontVariantNumeric: 'tabular-nums',
  },
  divider: {
    height: '1px',
    background: 'var(--border)',
  },
  closeButton: {
    marginTop: '8px',
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--surface-2)',
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    fontWeight: '500',
    border: '1px solid var(--border)',
  },
}