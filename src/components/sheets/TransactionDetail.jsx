import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import NumericKeypad from '../ui/NumericKeypad'

export default function TransactionDetail({ transaction, onClose }) {
  const { categories, sources, accounts, editHistory, updateTransaction } = useFinance()
  const [editing, setEditing] = useState(false)
  const [newAmount, setNewAmount] = useState(transaction.amount.toString())

  const txHistory = editHistory.filter(h => h.transactionId === transaction.id)

  function getTypeLabel() {
    if (transaction.type === 'expense') return 'Expense'
    if (transaction.type === 'income') return 'Income'
    if (transaction.type === 'transfer') return 'Transfer'
    if (transaction.type === 'bill_payment') return 'Bill Payment'
    return ''
  }

  function getCategoryOrSource() {
    if (transaction.type === 'expense') {
      const cat = categories.find(c => c.id === transaction.categoryId)
      return cat ? cat.name : '—'
    }
    if (transaction.type === 'income') {
      const src = sources.find(s => s.id === transaction.sourceId)
      return src ? src.name : '—'
    }
    return null
  }

  function getAccountName(id) {
    const acc = accounts.find(a => a.id === id)
    return acc ? acc.name : '—'
  }

  async function handleSaveEdit() {
    const parsed = parseFloat(newAmount)
    if (!parsed || parsed === transaction.amount) {
      setEditing(false)
      return
    }
    await updateTransaction(transaction.id, parsed)
    setEditing(false)
    onClose()
  }

  if (editing) {
    return (
      <div style={styles.overlay}>
        <div style={styles.sheet}>
          <div style={styles.header}>
            <span style={styles.sheetLabel}>Edit Amount</span>
            <button style={styles.closeBtn} onClick={() => setEditing(false)}>✕</button>
          </div>

          <div style={styles.amountDisplay}>
            <span style={styles.currency}>₹</span>
            <span style={styles.amount}>{newAmount || '0'}</span>
          </div>

          <NumericKeypad value={newAmount} onChange={setNewAmount} />

          <button style={styles.primaryButton} onClick={handleSaveEdit}>
            Save
          </button>
          <button style={styles.cancelButton} onClick={() => setEditing(false)}>
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>
        <div style={styles.header}>
          <span style={styles.sheetLabel}>{getTypeLabel()}</span>
          <button style={styles.closeBtn} onClick={onClose}>✕</button>
        </div>

        <div style={styles.amountRow}>
          <span style={styles.mainAmount}>
            ₹{transaction.amount.toLocaleString('en-IN')}
          </span>
          <button style={styles.editBtn} onClick={() => setEditing(true)}>
            Edit
          </button>
        </div>

        <div style={styles.details}>
          {transaction.type === 'transfer' ? (
            <>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>From</span>
                <span style={styles.detailValue}>{getAccountName(transaction.accountId)}</span>
              </div>
              <div style={styles.divider} />
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>To</span>
                <span style={styles.detailValue}>{getAccountName(transaction.toAccountId)}</span>
              </div>
            </>
          ) : (
            <>
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Account</span>
                <span style={styles.detailValue}>{getAccountName(transaction.accountId)}</span>
              </div>
              {getCategoryOrSource() && (
                <>
                  <div style={styles.divider} />
                  <div style={styles.detailRow}>
                    <span style={styles.detailLabel}>
                      {transaction.type === 'expense' ? 'Category' : 'Source'}
                    </span>
                    <span style={styles.detailValue}>{getCategoryOrSource()}</span>
                  </div>
                </>
              )}
            </>
          )}

          {transaction.note && (
            <>
              <div style={styles.divider} />
              <div style={styles.detailRow}>
                <span style={styles.detailLabel}>Note</span>
                <span style={styles.detailValue}>{transaction.note}</span>
              </div>
            </>
          )}

          <div style={styles.divider} />
          <div style={styles.detailRow}>
            <span style={styles.detailLabel}>Date</span>
            <span style={styles.detailValue}>
              {new Date(transaction.createdAt).toLocaleDateString('en-IN', {
                day: 'numeric', month: 'short', year: 'numeric',
                hour: '2-digit', minute: '2-digit'
              })}
            </span>
          </div>
        </div>

        {txHistory.length > 0 && (
          <div style={styles.historySection}>
            <span style={styles.historyLabel}>Edit History</span>
            {txHistory.map(h => (
              <div key={h.id} style={styles.historyRow}>
                <span style={styles.historyText}>
                  ₹{h.oldAmount.toLocaleString('en-IN')} → ₹{h.newAmount.toLocaleString('en-IN')}
                </span>
                <span style={styles.historyDate}>
                  {new Date(h.editedAt).toLocaleDateString('en-IN', {
                    day: 'numeric', month: 'short'
                  })}
                </span>
              </div>
            ))}
          </div>
        )}

        <button style={styles.cancelButton} onClick={onClose}>
          Close
        </button>
      </div>
    </div>
  )
}

const styles = {
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.85)',
    display: 'flex',
    alignItems: 'flex-end',
    zIndex: 300,
  },
  sheet: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '24px 24px 0 0',
    padding: '28px 24px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    maxHeight: '90vh',
    overflowY: 'auto',
    borderTop: '1px solid var(--border)',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  sheetLabel: {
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
  amountRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  mainAmount: {
    fontSize: '2.6rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.03em',
    lineHeight: 1,
  },
  editBtn: {
    fontSize: '0.82rem',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
    borderRadius: '20px',
    padding: '7px 16px',
    background: 'var(--surface-2)',
    letterSpacing: '0.02em',
  },
  details: {
    display: 'flex',
    flexDirection: 'column',
    background: 'var(--surface-2)',
    borderRadius: '16px',
    padding: '4px 16px',
    border: '1px solid var(--border)',
  },
  detailRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 0',
  },
  detailLabel: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
  },
  detailValue: {
    fontSize: '0.85rem',
    color: 'var(--text-primary)',
    fontWeight: '500',
    textAlign: 'right',
    maxWidth: '60%',
  },
  divider: {
    height: '1px',
    background: 'var(--border)',
  },
  historySection: {
    display: 'flex',
    flexDirection: 'column',
    gap: '10px',
  },
  historyLabel: {
    fontSize: '0.68rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  historyRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '10px 16px',
    background: 'var(--surface-2)',
    borderRadius: '10px',
    border: '1px solid var(--border)',
  },
  historyText: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    fontVariantNumeric: 'tabular-nums',
  },
  historyDate: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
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
}