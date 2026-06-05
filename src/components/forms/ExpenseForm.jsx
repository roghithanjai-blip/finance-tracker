import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import NumericKeypad from '../ui/NumericKeypad'

export default function ExpenseForm({ onClose }) {
  const { accounts, categories, addTransaction } = useFinance()
  const [amount, setAmount] = useState('0')
  const [categoryId, setCategoryId] = useState('')
  const [accountId, setAccountId] = useState('')
  const [note, setNote] = useState('')
  const [showWarning, setShowWarning] = useState(false)

  const activeAccounts = accounts.filter(a => !a.archived)
  const activeCategories = categories.filter(c => !c.archived)
  const canSave = parseFloat(amount) > 0 && categoryId && accountId

  function handleSave() {
    const account = accounts.find(a => a.id === accountId)
    if (account && account.balance - parseFloat(amount) < 0) {
      setShowWarning(true)
      return
    }
    save()
  }

  async function save() {
    await addTransaction({
      type: 'expense',
      amount: parseFloat(amount),
      accountId,
      categoryId,
      sourceId: null,
      toAccountId: null,
      note,
    })
    onClose()
  }

  if (showWarning) {
    const account = accounts.find(a => a.id === accountId)
    const newBalance = account.balance - parseFloat(amount)
    return (
      <div style={styles.overlay}>
        <div style={styles.sheet}>
          <h3 style={styles.title}>Warning</h3>
          <p style={styles.warningText}>This transaction will make {account.name}</p>
          <p style={styles.warningAmount}>₹{newBalance.toLocaleString('en-IN')}</p>
          <p style={styles.warningText}>Continue?</p>
          <button style={styles.primaryButton} onClick={save}>Continue</button>
          <button style={styles.cancelButton} onClick={() => setShowWarning(false)}>Go Back</button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <h3 style={styles.title}>Expense</h3>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={styles.amountDisplay}>
          <span style={styles.currency}>₹</span>
          <span style={styles.amount}>{amount || '0'}</span>
        </div>

        <NumericKeypad value={amount} onChange={setAmount} />

        <div style={styles.field}>
          <label style={styles.label}>Category</label>
          <div style={styles.chipRow}>
            {activeCategories.map(cat => (
              <button
                key={cat.id}
                style={{
                  ...styles.chip,
                  ...(categoryId === cat.id ? styles.chipActive : {})
                }}
                onClick={() => setCategoryId(cat.id)}
              >
                {cat.name}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Account</label>
          <div style={styles.chipRow}>
            {activeAccounts.map(acc => (
              <button
                key={acc.id}
                style={{
                  ...styles.chip,
                  ...(accountId === acc.id ? styles.chipActive : {})
                }}
                onClick={() => setAccountId(acc.id)}
              >
                {acc.name}
              </button>
            ))}
          </div>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Note (optional)</label>
          <input
            style={styles.input}
            placeholder="Add a note"
            value={note}
            onChange={e => setNote(e.target.value)}
          />
        </div>

        <button
          style={{
            ...styles.primaryButton,
            ...(!canSave ? styles.disabled : {})
          }}
          onClick={handleSave}
        >
          Save Expense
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