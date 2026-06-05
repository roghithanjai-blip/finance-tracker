export default function NumericKeypad({ value, onChange }) {
  function press(key) {
    if (key === 'del') {
      onChange(value.slice(0, -1) || '0')
      return
    }
    if (key === '.' && value.includes('.')) return
    if (value === '0' && key !== '.') {
      onChange(key)
      return
    }
    const parts = value.split('.')
    if (parts[1] && parts[1].length >= 2) return
    onChange(value + key)
  }

  const keys = [
    ['1', '2', '3'],
    ['4', '5', '6'],
    ['7', '8', '9'],
    ['.', '0', 'del'],
  ]

  return (
    <div style={styles.keypad}>
      {keys.map((row, i) => (
        <div key={i} style={styles.row}>
          {row.map(key => (
            <button
              key={key}
              style={styles.key}
              onClick={() => press(key)}
            >
              {key === 'del' ? '⌫' : key}
            </button>
          ))}
        </div>
      ))}
    </div>
  )
}

const styles = {
  keypad: {
    display: 'flex',
    flexDirection: 'column',
    gap: '6px',
  },
  row: {
    display: 'flex',
    gap: '6px',
  },
  key: {
    flex: 1,
    padding: '17px 0',
    borderRadius: '12px',
    background: 'var(--surface-2)',
    color: 'var(--text-primary)',
    fontSize: '1.15rem',
    fontWeight: '400',
    border: '1px solid var(--border)',
    letterSpacing: '0.01em',
  },
}