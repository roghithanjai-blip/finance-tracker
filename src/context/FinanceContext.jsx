import { createContext, useContext, useEffect, useState } from 'react'
import { STORES, generateId, getAll, save } from '../db/index'

const FinanceContext = createContext(null)

const DEFAULT_CATEGORIES = [
  'Food', 'Transport', 'Shopping', 'Bills',
  'Health', 'Education', 'Entertainment', 'Investment', 'Other'
]

const DEFAULT_SOURCES = [
  'Mom', 'Gift', 'Refund', 'Other'
]

export function FinanceProvider({ children }) {
  const [accounts, setAccounts] = useState([])
  const [categories, setCategories] = useState([])
  const [sources, setSources] = useState([])
  const [transactions, setTransactions] = useState([])
  const [bills, setBills] = useState([])
  const [editHistory, setEditHistory] = useState([])
  const [settings, setSettings] = useState({ userName: '', privacyMode: false })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    initApp()
  }, [])

  async function initApp() {
    await seedDefaults()
    await loadAll()
    setLoading(false)
  }

  async function seedDefaults() {
    const existingCategories = await getAll(STORES.categories)
    if (existingCategories.length === 0) {
      for (const name of DEFAULT_CATEGORIES) {
        await save(STORES.categories, { id: generateId(), name, archived: false })
      }
    }
    const existingSources = await getAll(STORES.sources)
    if (existingSources.length === 0) {
      for (const name of DEFAULT_SOURCES) {
        await save(STORES.sources, { id: generateId(), name, archived: false })
      }
    }
  }

  async function loadAll() {
    const [a, c, s, t, b, e, st] = await Promise.all([
      getAll(STORES.accounts),
      getAll(STORES.categories),
      getAll(STORES.sources),
      getAll(STORES.transactions),
      getAll(STORES.bills),
      getAll(STORES.editHistory),
      getAll(STORES.settings),
    ])
    setAccounts(a)
    setCategories(c)
    setSources(s)
    setTransactions(t)
    setBills(b)
    setEditHistory(e)

    const userNameSetting = st.find(s => s.key === 'userName')
    const privacyModeSetting = st.find(s => s.key === 'privacyMode')
    setSettings({
      userName: userNameSetting?.value || '',
      privacyMode: privacyModeSetting?.value || false,
    })
  }

  // ─── Settings ────────────────────────────────────────────

  async function setUserName(name) {
    await save(STORES.settings, { key: 'userName', value: name })
    setSettings(prev => ({ ...prev, userName: name }))
  }

  async function togglePrivacyMode() {
    const newVal = !settings.privacyMode
    await save(STORES.settings, { key: 'privacyMode', value: newVal })
    setSettings(prev => ({ ...prev, privacyMode: newVal }))
  }

  async function clearAllData() {
    const stores = [
      STORES.accounts, STORES.categories, STORES.sources,
      STORES.transactions, STORES.bills, STORES.editHistory, STORES.settings
    ]
    for (const store of stores) {
      const items = await getAll(store)
      for (const item of items) {
        const { remove } = await import('../db/index')
        await remove(store, item.id || item.key)
      }
    }
    setAccounts([])
    setCategories([])
    setSources([])
    setTransactions([])
    setBills([])
    setEditHistory([])
    setSettings({ userName: '', privacyMode: false })
  }

  // ─── Accounts ───────────────────────────────────────────

  async function addAccount(name, type, balance, options = {}) {
    const account = {
      id: generateId(),
      name,
      type,
      balance: parseFloat(balance),
      createdAt: new Date().toISOString(),
      archived: false,
      minBalance: parseFloat(options.minBalance) || 0,
      subType: options.subType || null,
    }
    await save(STORES.accounts, account)
    setAccounts(prev => [...prev, account])
    return account
  }

  async function updateAccountBalance(accountId, newBalance) {
    const account = accounts.find(a => a.id === accountId)
    if (!account) return
    const updated = { ...account, balance: newBalance }
    await save(STORES.accounts, updated)
    setAccounts(prev => prev.map(a => a.id === accountId ? updated : a))
  }

  async function archiveAccount(accountId) {
    const account = accounts.find(a => a.id === accountId)
    if (!account) return
    const updated = { ...account, archived: true }
    await save(STORES.accounts, updated)
    setAccounts(prev => prev.map(a => a.id === accountId ? updated : a))
  }

  async function restoreAccount(accountId) {
    const account = accounts.find(a => a.id === accountId)
    if (!account) return
    const updated = { ...account, archived: false }
    await save(STORES.accounts, updated)
    setAccounts(prev => prev.map(a => a.id === accountId ? updated : a))
  }

  // ─── Categories ─────────────────────────────────────────

  async function addCategory(name) {
    const category = { id: generateId(), name, archived: false }
    await save(STORES.categories, category)
    setCategories(prev => [...prev, category])
  }

  async function archiveCategory(id) {
    const category = categories.find(c => c.id === id)
    if (!category) return
    const updated = { ...category, archived: true }
    await save(STORES.categories, updated)
    setCategories(prev => prev.map(c => c.id === id ? updated : c))
  }

  async function restoreCategory(id) {
    const category = categories.find(c => c.id === id)
    if (!category) return
    const updated = { ...category, archived: false }
    await save(STORES.categories, updated)
    setCategories(prev => prev.map(c => c.id === id ? updated : c))
  }

  // ─── Sources ────────────────────────────────────────────

  async function addSource(name) {
    const source = { id: generateId(), name, archived: false }
    await save(STORES.sources, source)
    setSources(prev => [...prev, source])
  }

  async function archiveSource(id) {
    const source = sources.find(s => s.id === id)
    if (!source) return
    const updated = { ...source, archived: true }
    await save(STORES.sources, updated)
    setSources(prev => prev.map(s => s.id === id ? updated : s))
  }

  async function restoreSource(id) {
    const source = sources.find(s => s.id === id)
    if (!source) return
    const updated = { ...source, archived: false }
    await save(STORES.sources, updated)
    setSources(prev => prev.map(s => s.id === id ? updated : s))
  }

  // ─── Transactions ────────────────────────────────────────

  async function addTransaction(data) {
    const now = new Date().toISOString()
    const transaction = {
      id: generateId(),
      ...data,
      createdAt: now,
      updatedAt: now,
    }
    await save(STORES.transactions, transaction)

    if (data.type === 'expense' || data.type === 'bill_payment') {
      await updateAccountBalance(data.accountId,
        accounts.find(a => a.id === data.accountId).balance - data.amount)
    } else if (data.type === 'income') {
      await updateAccountBalance(data.accountId,
        accounts.find(a => a.id === data.accountId).balance + data.amount)
    } else if (data.type === 'transfer') {
      await updateAccountBalance(data.accountId,
        accounts.find(a => a.id === data.accountId).balance - data.amount)
      await updateAccountBalance(data.toAccountId,
        accounts.find(a => a.id === data.toAccountId).balance + data.amount)
    }

    setTransactions(prev => [...prev, transaction])
    return transaction
  }

  async function updateTransaction(transactionId, newAmount) {
    const transaction = transactions.find(t => t.id === transactionId)
    if (!transaction) return

    const history = {
      id: generateId(),
      transactionId,
      oldAmount: transaction.amount,
      newAmount,
      editedAt: new Date().toISOString(),
    }
    await save(STORES.editHistory, history)
    setEditHistory(prev => [...prev, history])

    const diff = newAmount - transaction.amount

    if (transaction.type === 'expense' || transaction.type === 'bill_payment') {
      await updateAccountBalance(transaction.accountId,
        accounts.find(a => a.id === transaction.accountId).balance - diff)
    } else if (transaction.type === 'income') {
      await updateAccountBalance(transaction.accountId,
        accounts.find(a => a.id === transaction.accountId).balance + diff)
    }

    const updated = { ...transaction, amount: newAmount, updatedAt: new Date().toISOString() }
    await save(STORES.transactions, updated)
    setTransactions(prev => prev.map(t => t.id === transactionId ? updated : t))
  }

  // ─── Bills ───────────────────────────────────────────────

  async function addBill(data) {
    const bill = { id: generateId(), ...data, active: true }
    await save(STORES.bills, bill)
    setBills(prev => [...prev, bill])
    return bill
  }

  async function payBill(billId, accountId) {
    const bill = bills.find(b => b.id === billId)
    if (!bill) return

    await addTransaction({
      type: 'bill_payment',
      amount: bill.amount,
      accountId,
      categoryId: null,
      sourceId: null,
      note: `Bill: ${bill.name}`,
      toAccountId: null,
    })

    if (bill.recurringType === 'one_time') {
      const updated = { ...bill, active: false }
      await save(STORES.bills, updated)
      setBills(prev => prev.map(b => b.id === billId ? updated : b))
    } else {
      const due = new Date(bill.dueDate)
      if (bill.recurringType === 'weekly') due.setDate(due.getDate() + 7)
      if (bill.recurringType === 'monthly') due.setMonth(due.getMonth() + 1)
      const updated = { ...bill, dueDate: due.toISOString() }
      await save(STORES.bills, updated)
      setBills(prev => prev.map(b => b.id === billId ? updated : b))
    }
  }

  // ─── Export ──────────────────────────────────────────────

  function exportData() {
    const data = {
      exportedAt: new Date().toISOString(),
      accounts,
      categories,
      sources,
      transactions,
      bills,
      editHistory,
      settings,
    }
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const a = document.createElement('a')
    a.href = url
    a.download = `finance-backup-${new Date().toISOString().slice(0, 10)}.json`
    a.click()
    URL.revokeObjectURL(url)
  }

  // ─── Derived values ──────────────────────────────────────

  const netWorth = accounts
    .filter(a => !a.archived)
    .reduce((sum, a) => sum + a.balance, 0)

  const available = accounts
    .filter(a => !a.archived)
    .filter(a => a.type !== 'Stash')
    .filter(a => !(a.type === 'Bank Account' && a.subType === 'savings'))
    .reduce((sum, a) => sum + Math.max(0, a.balance - (a.minBalance || 0)), 0)
    - bills.filter(b => b.active).reduce((sum, b) => sum + b.amount, 0)

  const upcomingTotal = bills
    .filter(b => b.active)
    .reduce((sum, b) => sum + b.amount, 0)

  const hasAccounts = accounts.filter(a => !a.archived).length > 0

  return (
    <FinanceContext.Provider value={{
      accounts, categories, sources, transactions, bills, editHistory,
      settings, loading, hasAccounts,
      netWorth, upcomingTotal, available,
      addAccount, updateAccountBalance, archiveAccount, restoreAccount,
      addCategory, archiveCategory, restoreCategory,
      addSource, archiveSource, restoreSource,
      addTransaction, updateTransaction,
      addBill, payBill,
      setUserName, togglePrivacyMode, clearAllData, exportData,
    }}>
      {children}
    </FinanceContext.Provider>
  )
}

export function useFinance() {
  const context = useContext(FinanceContext)
  if (!context) throw new Error('useFinance must be used within FinanceProvider')
  return context
}