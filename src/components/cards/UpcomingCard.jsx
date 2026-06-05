import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import BillList from '../sheets/BillList'

export default function UpcomingCard() {
  const { upcomingTotal, bills } = useFinance()
  const [showBills, setShowBills] = useState(false)
  const activeBills = bills.filter(b => b.active)

  return (
    <>
      <div style={styles.card} onClick={() => setShowBills(true)}>
        <span style={styles.label}>Upcoming</span>
        <span style={styles.amount}>₹{upcomingTotal.toLocaleString('en-IN')}</span>
        <span style={styles.hint}>
          {activeBills.length === 0 ? 'no bills' : `${activeBills.length} bill${activeBills.length > 1 ? 's' : ''} →`}
        </span>
      </div>

      {showBills && (
        <BillList onClose={() => setShowBills(false)} />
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
}