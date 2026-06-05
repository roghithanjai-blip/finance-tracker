import { useState } from 'react'
import ExpenseForm from '../forms/ExpenseForm'
import IncomeForm from '../forms/IncomeForm'
import TransferForm from '../forms/TransferForm'
import BillForm from '../forms/BillForm'

export default function FAB() {
  const [showMenu, setShowMenu] = useState(false)
  const [activeForm, setActiveForm] = useState(null)

  function openForm(type) {
    setActiveForm(type)
    setShowMenu(false)
  }

  function closeForm() {
    setActiveForm(null)
  }

  return (
    <>
      {showMenu && (
        <div style={styles.overlay} onClick={() => setShowMenu(false)}>
          <div style={styles.menu} onClick={e => e.stopPropagation()}>
            {[
              { label: 'Expense', type: 'expense' },
              { label: 'Income', type: 'income' },
              { label: 'Transfer', type: 'transfer' },
              { label: 'Bill', type: 'bill' },
            ].map(item => (
              <button
                key={item.type}
                style={styles.menuItem}
                onClick={() => openForm(item.type)}
              >
                {item.label}
              </button>
            ))}
          </div>
        </div>
      )}

      <button
        style={{
          ...styles.fab,
          ...(showMenu ? styles.fabActive : {})
        }}
        onClick={() => setShowMenu(prev => !prev)}
      >
        {showMenu ? '✕' : '+'}
      </button>

      {activeForm === 'expense' && <ExpenseForm onClose={closeForm} />}
      {activeForm === 'income' && <IncomeForm onClose={closeForm} />}
      {activeForm === 'transfer' && <TransferForm onClose={closeForm} />}
      {activeForm === 'bill' && <BillForm onClose={closeForm} />}
    </>
  )
}

const styles = {
  fab: {
    position: 'fixed',
    bottom: '36px',
    right: '24px',
    width: '52px',
    height: '52px',
    borderRadius: '50%',
    background: 'var(--text-primary)',
    color: 'var(--bg)',
    fontSize: '1.6rem',
    fontWeight: '300',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 50,
    lineHeight: 1,
  },
  fabActive: {
    background: 'var(--surface-3)',
    color: 'var(--text-secondary)',
    border: '1px solid var(--border)',
  },
  overlay: {
    position: 'fixed',
    inset: 0,
    background: 'rgba(0,0,0,0.75)',
    zIndex: 40,
    display: 'flex',
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  menu: {
    marginBottom: '108px',
    marginRight: '24px',
    display: 'flex',
    flexDirection: 'column',
    gap: '8px',
    alignItems: 'flex-end',
  },
  menuItem: {
    background: 'var(--surface-2)',
    border: '1px solid var(--border)',
    borderRadius: '24px',
    padding: '11px 22px',
    fontSize: '0.9rem',
    color: 'var(--text-primary)',
    fontWeight: '500',
    letterSpacing: '0.02em',
  },
}