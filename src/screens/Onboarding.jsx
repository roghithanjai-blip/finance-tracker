import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'

const ACCOUNT_TYPES = ['Cash', 'Bank Account', 'Digital Wallet', 'Stash']
const BANK_SUBTYPES = ['Spending', 'Savings', 'Current']

export default function Onboarding() {
  const { addAccount, addBill, setUserName } = useFinance()
  const [step, setStep] = useState(1)

  // Step 1 state
  const [name, setName] = useState('')

  // Step 2 state
  const [accountName, setAccountName] = useState('')
  const [accountType, setAccountType] = useState(ACCOUNT_TYPES[0])
  const [subType, setSubType] = useState('Spending')
  const [startingBalance, setStartingBalance] = useState('')
  const [minBalance, setMinBalance] = useState('')
  const [includeInAvailable, setIncludeInAvailable] = useState(true)

  // Step 3 state
  const [billName, setBillName] = useState('')
  const [billAmount, setBillAmount] = useState('')
  const [billDueDate, setBillDueDate] = useState('')
  const [billRecurring, setBillRecurring] = useState('one_time')

  async function handleSaveName() {
    if (!name.trim()) return
    await setUserName(name.trim())
    setStep(2)
  }

  async function handleCreateAccount() {
    if (!accountName.trim() || !startingBalance) return
    await addAccount(accountName.trim(), accountType, parseFloat(startingBalance), {
      minBalance: parseFloat(minBalance) || 0,
      subType: accountType === 'Bank Account' ? subType : null,
      includeInAvailable,
    })
    setStep(3)
  }

  async function handleAddBill() {
    if (!billName.trim() || !billAmount || !billDueDate) return
    await addBill({
      name: billName.trim(),
      amount: parseFloat(billAmount),
      dueDate: new Date(billDueDate).toISOString(),
      recurringType: billRecurring,
    })
    setStep(4)
  }

  if (step === 4) return null

  return (
    <div style={styles.container}>
      {step === 1 && (
        <div style={styles.screen}>
          <div style={styles.content}>
            <h1 style={styles.title}>Finance Tracker</h1>
            <p style={styles.subtitle}>Your personal money operating system.</p>

            <div style={styles.field}>
              <label style={styles.label}>What's your name?</label>
              <input
                style={styles.input}
                placeholder="e.g. Roghith"
                value={name}
                onChange={e => setName(e.target.value)}
                autoFocus
              />
            </div>
          </div>

          <button
            style={{
              ...styles.primaryButton,
              ...(!name.trim() ? styles.buttonDisabled : {})
            }}
            onClick={handleSaveName}
          >
            Continue
          </button>
        </div>
      )}

      {step === 2 && (
        <div style={styles.screen}>
          <div style={styles.content}>
            <h2 style={styles.heading}>Create First Account</h2>
            <p style={styles.hint}>Where do you keep your money?</p>

            <div style={styles.field}>
              <label style={styles.label}>Account Name</label>
              <input
                style={styles.input}
                placeholder="e.g. KVB Savings"
                value={accountName}
                onChange={e => setAccountName(e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Account Type</label>
              <div style={styles.typeGrid}>
                {ACCOUNT_TYPES.map(type => (
                  <button
                    key={type}
                    style={{
                      ...styles.typeButton,
                      ...(accountType === type ? styles.typeButtonActive : {})
                    }}
                    onClick={() => setAccountType(type)}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            {accountType === 'Bank Account' && (
              <div style={styles.field}>
                <label style={styles.label}>Account Subtype</label>
                <div style={styles.typeGrid}>
                  {BANK_SUBTYPES.map(st => (
                    <button
                      key={st}
                      style={{
                        ...styles.typeButton,
                        ...(subType === st ? styles.typeButtonActive : {})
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
                value={startingBalance}
                onChange={e => setStartingBalance(e.target.value)}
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
              <p style={styles.subtypeHint}>
                This amount is always kept reserved. Won't count toward available to spend.
              </p>
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Include in Available to Spend</label>
              <div style={styles.toggleRow}>
                <button
                  style={{
                    ...styles.typeButton,
                    ...(includeInAvailable ? styles.typeButtonActive : {})
                  }}
                  onClick={() => setIncludeInAvailable(true)}
                >
                  Yes
                </button>
                <button
                  style={{
                    ...styles.typeButton,
                    ...(!includeInAvailable ? styles.typeButtonActive : {})
                  }}
                  onClick={() => setIncludeInAvailable(false)}
                >
                  No
                </button>
              </div>
              <p style={styles.subtypeHint}>
                {includeInAvailable
                  ? 'This account will count toward available to spend.'
                  : 'This account will only show in net worth.'}
              </p>
            </div>
          </div>

          <button
            style={{
              ...styles.primaryButton,
              ...(!accountName.trim() || !startingBalance ? styles.buttonDisabled : {})
            }}
            onClick={handleCreateAccount}
          >
            Continue
          </button>
        </div>
      )}

      {step === 3 && (
        <div style={styles.screen}>
          <div style={styles.content}>
            <h2 style={styles.heading}>Add Upcoming Bills</h2>
            <p style={styles.hint}>Optional — you can add these later too.</p>

            <div style={styles.field}>
              <label style={styles.label}>Bill Name</label>
              <input
                style={styles.input}
                placeholder="e.g. Rent"
                value={billName}
                onChange={e => setBillName(e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Amount (₹)</label>
              <input
                style={styles.input}
                placeholder="0"
                type="number"
                inputMode="decimal"
                value={billAmount}
                onChange={e => setBillAmount(e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Due Date</label>
              <input
                style={styles.input}
                type="date"
                value={billDueDate}
                onChange={e => setBillDueDate(e.target.value)}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label}>Recurring</label>
              <div style={styles.typeGrid}>
                {[
                  { label: 'One Time', value: 'one_time' },
                  { label: 'Weekly', value: 'weekly' },
                  { label: 'Monthly', value: 'monthly' },
                ].map(opt => (
                  <button
                    key={opt.value}
                    style={{
                      ...styles.typeButton,
                      ...(billRecurring === opt.value ? styles.typeButtonActive : {})
                    }}
                    onClick={() => setBillRecurring(opt.value)}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div style={styles.buttonRow}>
            <button style={styles.ghostButton} onClick={() => setStep(4)}>
              Skip
            </button>
            <button
              style={{
                ...styles.primaryButton,
                flex: 1,
                ...(!billName.trim() || !billAmount || !billDueDate ? styles.buttonDisabled : {})
              }}
              onClick={handleAddBill}
            >
              Add Bill
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

const styles = {
  container: {
    height: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    flexDirection: 'column',
    overflow: 'hidden',
  },
  screen: {
    flex: 1,
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'space-between',
    padding: '72px 28px 52px',
    overflowY: 'auto',
  },
  content: {
    display: 'flex',
    flexDirection: 'column',
    gap: '28px',
  },
  title: {
    fontSize: '2.4rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.03em',
    lineHeight: 1.1,
  },
  subtitle: {
    fontSize: '1rem',
    color: 'var(--text-secondary)',
    lineHeight: 1.5,
    marginTop: '-12px',
  },
  heading: {
    fontSize: '1.6rem',
    fontWeight: '700',
    color: 'var(--text-primary)',
    letterSpacing: '-0.02em',
  },
  hint: {
    fontSize: '0.85rem',
    color: 'var(--text-secondary)',
    marginTop: '-16px',
    lineHeight: 1.5,
  },
  subtypeHint: {
    fontSize: '0.75rem',
    color: 'var(--text-muted)',
    lineHeight: 1.5,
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
    background: 'var(--surface)',
    border: '1px solid var(--border)',
    borderRadius: '14px',
    padding: '16px 18px',
    fontSize: '1rem',
    color: 'var(--text-primary)',
    outline: 'none',
    width: '100%',
  },
  typeGrid: {
    display: 'flex',
    flexWrap: 'wrap',
    gap: '8px',
  },
  toggleRow: {
    display: 'flex',
    gap: '8px',
  },
  typeButton: {
    padding: '9px 18px',
    borderRadius: '24px',
    border: '1px solid var(--border)',
    background: 'var(--surface)',
    color: 'var(--text-secondary)',
    fontSize: '0.88rem',
    letterSpacing: '0.01em',
  },
  typeButtonActive: {
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    border: '1px solid var(--text-primary)',
  },
  primaryButton: {
    width: '100%',
    padding: '18px',
    borderRadius: '14px',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '1rem',
    fontWeight: '600',
    letterSpacing: '0.01em',
    marginTop: '24px',
  },
  buttonDisabled: {
    opacity: 0.25,
  },
  ghostButton: {
    padding: '18px 24px',
    borderRadius: '14px',
    border: '1px solid var(--border)',
    color: 'var(--text-secondary)',
    fontSize: '1rem',
    background: 'var(--surface)',
  },
  buttonRow: {
    display: 'flex',
    gap: '12px',
    alignItems: 'center',
    marginTop: '24px',
  },
}