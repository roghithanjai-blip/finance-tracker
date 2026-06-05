import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'

export default function BillForm({ onClose }) {
  const { addBill } = useFinance()
  const [name, setName] = useState('')
  const [amount, setAmount] = useState('')
  const [dueDate, setDueDate] = useState('')
  const [recurringType, setRecurringType] = useState('one_time')

  const canSave = name.trim() && amount && dueDate

  async function handleSave() {
    await addBill({
      name: name.trim(),
      amount: parseFloat(amount),
      dueDate: new Date(dueDate).toISOString(),
      recurringType,
    })
    onClose()
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={styles.title}>Add Bill</h3>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Bill Name</label>
          <input
            style={styles.input}
            placeholder="e.g. Rent"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Amount (₹)</label>
          <input
            style={styles.input}
            placeholder="0"
            type="number"
            inputMode="decimal"
            value={amount}
            onChange={e => setAmount(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Due Date</label>
          <input
            style={styles.input}
            type="date"
            value={dueDate}
            onChange={e => setDueDate(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Recurring</label>
          <div style={styles.chipRow}>
            {[
              { label: 'One Time', value: 'one_time' },
              { label: 'Weekly', value: 'weekly' },
              { label: 'Monthly', value: 'monthly' },
            ].map(opt => (
              <button
                key={opt.value}
                style={{
                  ...styles.chip,
                  ...(recurringType === opt.value ? styles.chipActive : {})
                }}
                onClick={() => setRecurringType(opt.value)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        <button
          style={{
            ...styles.primaryButton,
            ...(!canSave ? styles.disabled : {})
          }}
          onClick={handleSave}
        >
          Add Bill
        </button>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.9)',
    display: 'flex',
    alignItems: 'flex-end',
    zIndex: 200,
  },
  sheet: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '24px 24px 0 0',
    padding: '28px 20px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '18px',
    maxHeight: '95vh',
    overflowY: 'auto',
    borderTop: '1px solid var(--border)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  title: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  closeBtn: {
    color: 'var(--text-muted)',
    fontSize: '1rem',
    padding: '4px 8px',
  },
  amountDisplay: {
    display: 'flex',
    alignItems: 'baseline',
    gap: '4px',
    padding: '4px 0',
  },
  currency: {
    fontSize: '1.6rem',
    color: 'var(--text-muted)',
    fontWeight: '300',
  },
  amount: {
    fontSize: '3.2rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.03em',
    lineHeight: 1,
  },
  field: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  label: {
    fontSize: '0.68rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  chipRow: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  chip: {
    padding: '8px 16px',
    borderRadius: '24px',
    border: '1px solid var(--border)',
    background: 'var(--surface-2)',
    color: 'var(--text-secondary)',
    fontSize: '0.85rem',
    letterSpacing: '0.01em',
  },
  chipActive: {
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    border: '1px solid var(--text-primary)',
  },
  input: {
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: '12px',
    padding: '14px 16px',
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    outline: 'none',
    width: '100%',
  },
  primaryButton: {
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '0.95rem',
    fontWeight: '600',
    letterSpacing: '0.01em',
  },
  cancelButton: {
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--surface-2)',
    color: 'var(--text-secondary)',
    fontSize: '0.95rem',
    border: '1px solid var(--border)',
  },
  disabled: {
    opacity: 0.25,
  },
  warningText: {
    fontSize: '0.95rem',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    lineHeight: 1.5,
  },
  warningAmount: {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: 'var(--text-secondary)',
    textAlign: 'center',
    letterSpacing: '-0.03em',
  },
}