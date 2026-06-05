import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'

export default function BillList({ onClose }) {
  const { bills, accounts, payBill } = useFinance()
  const [payingBill, setPayingBill] = useState(null)
  const [selectedAccount, setSelectedAccount] = useState(null)

  const activeBills = bills.filter(b => b.active)
  const activeAccounts = accounts.filter(a => !a.archived)

  async function confirmPay() {
    if (!selectedAccount) return
    await payBill(payingBill.id, selectedAccount)
    setPayingBill(null)
    setSelectedAccount(null)
  }

  if (payingBill) {
    return (
      <div style={styles.overlay} onClick={() => setPayingBill(null)}>
        <div style={styles.sheet} onClick={e => e.stopPropagation()}>
          <span style={styles.sheetLabel}>Pay Bill</span>
          <p style={styles.billName}>{payingBill.name}</p>
          <p style={styles.payAmount}>₹{payingBill.amount.toLocaleString('en-IN')}</p>

          <span style={styles.selectLabel}>Select Account</span>
          <div style={styles.accountList}>
            {activeAccounts.map(acc => (
              <button
                key={acc.id}
                style={{
                  ...styles.accountOption,
                  ...(selectedAccount === acc.id ? styles.accountOptionActive : {})
                }}
                onClick={() => setSelectedAccount(acc.id)}
              >
                <span style={styles.accName}>{acc.name}</span>
                <span style={styles.accBalance}>₹{acc.balance.toLocaleString('en-IN')}</span>
              </button>
            ))}
          </div>

          <button
            style={{
              ...styles.confirmBtn,
              ...(!selectedAccount ? styles.disabled : {})
            }}
            onClick={confirmPay}
          >
            Confirm Payment
          </button>
          <button style={styles.cancelBtn} onClick={() => setPayingBill(null)}>
            Cancel
          </button>
        </div>
      </div>
    )
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>
        <span style={styles.sheetLabel}>Upcoming Bills</span>

        {activeBills.length === 0 ? (
          <p style={styles.empty}>No upcoming bills</p>
        ) : (
          <div style={styles.list}>
            {activeBills.map(bill => (
              <div key={bill.id} style={styles.billRow}>
                <div style={styles.billInfo}>
                  <span style={styles.billName}>{bill.name}</span>
                  <span style={styles.billMeta}>
                    Due {new Date(bill.dueDate).toLocaleDateString('en-IN', {
                      day: 'numeric', month: 'short'
                    })} · {bill.recurringType.replace('_', ' ')}
                  </span>
                </div>
                <div style={styles.billRight}>
                  <span style={styles.billAmount}>₹{bill.amount.toLocaleString('en-IN')}</span>
                  <button style={styles.payBtn} onClick={() => setPayingBill(bill)}>
                    Pay
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}

        <button style={styles.cancelBtn} onClick={onClose}>Close</button>
      </div>
    </div>
  )
}

const styles = {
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
    gap: '16px',
    maxHeight: '80vh',
    overflowY: 'auto',
    borderTop: '1px solid var(--border)',
  },
  sheetLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  empty: {
    fontSize: '0.9rem',
    color: 'var(--text-muted)',
    textAlign: 'center',
    padding: '24px 0',
  },
  list: {
    display: 'flex',
    flexDirection: 'column',
  },
  billRow: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px 0',
    borderBottom: '1px solid var(--border-subtle)',
  },
  billInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '4px',
  },
  billName: {
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    fontWeight: '500',
  },
  billMeta: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    textTransform: 'capitalize',
    letterSpacing: '0.02em',
  },
  billRight: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
  },
  billAmount: {
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: '500',
  },
  payBtn: {
    padding: '7px 16px',
    borderRadius: '20px',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    fontSize: '0.8rem',
    background: 'var(--surface-2)',
    letterSpacing: '0.02em',
  },
  billName2: {
    fontSize: '1.1rem',
    fontWeight: '600',
    color: 'var(--text-primary)',
  },
  payAmount: {
    fontSize: '2.2rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.03em',
  },
  selectLabel: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  accountList: {
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
  },
  accountOption: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '16px',
    borderRadius: '14px',
    border: '1px solid var(--border)',
    background: 'var(--surface-2)',
    color: 'var(--text-primary)',
  },
  accountOptionActive: {
    border: '1px solid var(--text-secondary)',
    background: 'var(--surface-3)',
  },
  accName: {
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    fontWeight: '500',
  },
  accBalance: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    fontVariantNumeric: 'tabular-nums',
  },
  confirmBtn: {
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '0.95rem',
    fontWeight: '600',
    letterSpacing: '0.01em',
  },
  cancelBtn: {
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
}