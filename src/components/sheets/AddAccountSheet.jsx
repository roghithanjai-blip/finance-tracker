import { useState } from 'react'
import { useFinance } from '../../context/FinanceContext'

const ACCOUNT_TYPES = ['Cash', 'Bank Account', 'Digital Wallet', 'Stash']
const BANK_SUBTYPES = ['Spending', 'Savings', 'Current']

export default function AddAccountSheet({ onClose }) {
  const { addAccount } = useFinance()
  const [name, setName] = useState('')
  const [type, setType] = useState(ACCOUNT_TYPES[0])
  const [subType, setSubType] = useState('Spending')
  const [balance, setBalance] = useState('')
  const [minBalance, setMinBalance] = useState('')
  const [includeInAvailable, setIncludeInAvailable] = useState(true)

  async function handleSave() {
    if (!name.trim() || !balance) return
    await addAccount(name.trim(), type, parseFloat(balance), {
      minBalance: parseFloat(minBalance) || 0,
      subType: type === 'Bank Account' ? subType : null,
      includeInAvailable,
    })
    onClose()
  }

  return (
    <div style={styles.overlay} onClick={onClose}>
      <div style={styles.sheet} onClick={e => e.stopPropagation()}>
        <span style={styles.sheetLabel}>Add Account</span>

        <div style={styles.field}>
          <label style={styles.label}>Account Name</label>
          <input
            style={styles.input}
            placeholder="e.g. KVB Savings"
            value={name}
            onChange={e => setName(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Account Type</label>
          <div style={styles.chipRow}>
            {ACCOUNT_TYPES.map(t => (
              <button
                key={t}
                style={{
                  ...styles.chip,
                  ...(type === t ? styles.chipActive : {})
                }}
                onClick={() => setType(t)}
              >
                {t}
              </button>
            ))}
          </div>
        </div>

        {type === 'Bank Account' && (
          <div style={styles.field}>
            <label style={styles.label}>Account Subtype</label>
            <div style={styles.chipRow}>
              {BANK_SUBTYPES.map(st => (
                <button
                  key={st}
                  style={{
                    ...styles.chip,
                    ...(subType === st ? styles.chipActive : {})
                  }}
                  onClick={() => setSubType(st)}
                >
                  {st}
                </button>
              ))}
            </div>
          </div>
        )}

        <div style={styles.field}>
          <label style={styles.label}>Starting Balance (₹)</label>
          <input
            style={styles.input}
            placeholder="0"
            type="number"
            inputMode="decimal"
            value={balance}
            onChange={e => setBalance(e.target.value)}
          />
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Minimum Balance (₹)</label>
          <input
            style={styles.input}
            placeholder="0"
            type="number"
            inputMode="decimal"
            value={minBalance}
            onChange={e => setMinBalance(e.target.value)}
          />
          <p style={styles.hint}>
            This amount is always kept reserved. Won't count toward available to spend.
          </p>
        </div>

        <div style={styles.field}>
          <label style={styles.label}>Include in Available to Spend</label>
          <div style={styles.chipRow}>
            <button
              style={{
                ...styles.chip,
                ...(includeInAvailable ? styles.chipActive : {})
              }}
              onClick={() => setIncludeInAvailable(true)}
            >
              Yes
            </button>
            <button
              style={{
                ...styles.chip,
                ...(!includeInAvailable ? styles.chipActive : {})
              }}
              onClick={() => setIncludeInAvailable(false)}
            >
              No
            </button>
          </div>
          <p style={styles.hint}>
            {includeInAvailable
              ? 'Counts toward available to spend.'
              : 'Only shows in net worth.'}
          </p>
        </div>

        <button
          style={{
            ...styles.primaryButton,
            ...(!name.trim() || !balance ? styles.disabled : {})
          }}
          onClick={handleSave}
        >
          Add Account
        </button>

        <button style={styles.cancelButton} onClick={onClose}>Cancel</button>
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
    zIndex: 200,
  },
  sheet: {
    width: '100%',
    background: 'var(--surface)',
    borderRadius: '24px 24px 0 0',
    padding: '32px 24px 48px',
    display: 'flex',
    flexDirection: 'column',
    gap: '20px',
    maxHeight: '90vh',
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
  },
  chipActive: {
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    border: '1px solid var(--text-primary)',
  },
  hint: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    lineHeight: 1.5,
  },
  primaryButton: {
    width: '100%',
    padding: '16px',
    borderRadius: '14px',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '0.95rem',
    fontWeight: '600',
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
}