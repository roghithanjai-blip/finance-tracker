import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'
import TransactionDetail from '../sheets/TransactionDetail'

function groupByDate(transactions) {
  const groups = {}
  const sorted = [...transactions].sort(
    (a, b) => new Date(b.createdAt) - new Date(a.createdAt)
  )
  for (const tx of sorted) {
    const date = new Date(tx.createdAt)
    const today = new Date()
    const yesterday = new Date()
    yesterday.setDate(today.getDate() - 1)

    let label
    if (date.toDateString() === today.toDateString()) {
      label = 'Today'
    } else if (date.toDateString() === yesterday.toDateString()) {
      label = 'Yesterday'
    } else {
      label = date.toLocaleDateString('en-IN', {
        day: 'numeric', month: 'short', year: 'numeric'
      })
    }

    if (!groups[label]) groups[label] = []
    groups[label].push(tx)
  }
  return groups
}

export default function RecentActivity() {
  const { transactions, categories, sources, accounts } = useFinance()
  const [selectedTx, setSelectedTx] = useState(null)

  if (transactions.length === 0) {
    return (
      <div style={styles.empty}>
        <span style={styles.emptyText}>No transactions yet</span>
      </div>
    )
  }

  const groups = groupByDate(transactions)

  function getLabel(tx) {
    if (tx.type === 'expense') {
      const cat = categories.find(c => c.id === tx.categoryId)
      return cat ? cat.name : 'Expense'
    }
    if (tx.type === 'income') {
      const src = sources.find(s => s.id === tx.sourceId)
      return src ? src.name : 'Income'
    }
    if (tx.type === 'transfer') {
      const from = accounts.find(a => a.id === tx.accountId)
      const to = accounts.find(a => a.id === tx.toAccountId)
      return `${from?.name || ''} → ${to?.name || ''}`
    }
    if (tx.type === 'bill_payment') {
      return tx.note || 'Bill Payment'
    }
    return ''
  }

  function getPrefix(tx) {
    if (tx.type === 'income') return '+'
    if (tx.type === 'transfer') return '⇄'
    return '−'
  }

  function getPrefixColor(tx) {
    if (tx.type === 'income') return 'var(--text-primary)'
    return 'var(--text-secondary)'
  }

  return (
    <>
      <div style={styles.container}>
        <span style={styles.sectionTitle}>Activity</span>
        {Object.entries(groups).map(([date, txs]) => (
          <div key={date} style={styles.group}>
            <span style={styles.dateLabel}>{date}</span>
            {txs.map(tx => (
              <div
                key={tx.id}
                style={styles.row}
                onClick={() => setSelectedTx(tx)}
              >
                <div style={styles.left}>
                  <span style={{ ...styles.prefix, color: getPrefixColor(tx) }}>
                    {getPrefix(tx)}
                  </span>
                  <div style={styles.txInfo}>
                    <span style={styles.txLabel}>{getLabel(tx)}</span>
                    {tx.note && tx.type !== 'bill_payment' && (
                      <span style={styles.txNote}>{tx.note}</span>
                    )}
                  </div>
                </div>
                <span style={{
                  ...styles.amount,
                  color: tx.type === 'income' ? 'var(--text-primary)' : 'var(--text-secondary)'
                }}>
                  ₹{tx.amount.toLocaleString('en-IN')}
                </span>
              </div>
            ))}
          </div>
        ))}
      </div>

      {selectedTx && (
        <TransactionDetail
          transaction={selectedTx}
          onClose={() => setSelectedTx(null)}
        />
      )}
    </>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    gap: '16px',
    paddingBottom: '24px',
  },
  sectionTitle: {
    fontSize: '0.7rem',
    color: 'var(--text-secondary)',
    textTransform: 'uppercase',
    letterSpacing: '0.12em',
    fontWeight: '500',
  },
  group: {
    display: 'flex',
    flexDirection: 'column',
  },
  dateLabel: {
    fontSize: '0.72rem',
    color: 'var(--text-muted)',
    paddingBottom: '8px',
    letterSpacing: '0.04em',
  },
  row: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '14px 0',
    borderBottom: '1px solid var(--border-subtle)',
    cursor: 'pointer',
  },
  left: {
    display: 'flex',
    alignItems: 'center',
    gap: '12px',
    flex: 1,
    marginRight: '12px',
  },
  prefix: {
    fontSize: '0.85rem',
    width: '14px',
    textAlign: 'center',
    fontWeight: '600',
    flexShrink: 0,
  },
  txInfo: {
    display: 'flex',
    flexDirection: 'column',
    gap: '2px',
  },
  txLabel: {
    fontSize: '0.95rem',
    color: 'var(--text-primary)',
    fontWeight: '400',
  },
  txNote: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.01em',
  },
  amount: {
    fontSize: '0.95rem',
    fontVariantNumeric: 'tabular-nums',
    fontWeight: '500',
    flexShrink: 0,
  },
  empty: {
    padding: '32px 0',
    display: 'flex',
    justifyContent: 'center',
  },
  emptyText: {
    fontSize: '0.85rem',
    color: 'var(--text-muted)',
    letterSpacing: '0.04em',
  },
}