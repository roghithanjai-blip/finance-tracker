import { useState } from 'react'
import { useFinance } from '../context/FinanceContext'
import NetWorthCard from '../components/cards/NetWorthCard'
import AvailableCard from '../components/cards/AvailableCard'
import UpcomingCard from '../components/cards/UpcomingCard'
import RecentActivity from '../components/cards/RecentActivity'
import FAB from '../components/ui/FAB'
import SettingsIcon from '../components/ui/SettingsIcon'
import Settings from './Settings'

export default function Home() {
  const { settings } = useFinance()
  const [showSettings, setShowSettings] = useState(false)

  if (showSettings) {
    return <Settings onBack={() => setShowSettings(false)} />
  }

  const displayName = settings.userName ? `${settings.userName}'s` : ''

  return (
    <div style={styles.container}>
      <div style={styles.header}>
        <span style={styles.appName}>
          {displayName && <span style={styles.userName}>{displayName} </span>}
          Finance
        </span>
        <SettingsIcon onPress={() => setShowSettings(true)} />
      </div>

      <div style={styles.scroll}>
        <div style={styles.cards}>
          <NetWorthCard />
          <div style={styles.row}>
            <AvailableCard />
            <UpcomingCard />
          </div>
        </div>

        <RecentActivity />
      </div>

      <FAB />
    </div>
  )
}

const styles = {
  container: {
    height: '100vh',
    background: 'var(--bg)',
    display: 'flex',
    flexDirection: 'column',
    position: 'relative',
    overflow: 'hidden',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '56px 24px 16px',
    flexShrink: 0,
  },
  appName: {
    fontSize: '1rem',
    fontWeight: '600',
    color: 'var(--text-secondary)',
    letterSpacing: '0.05em',
    textTransform: 'uppercase',
  },
  userName: {
    color: 'var(--text-primary)',
  },
  scroll: {
    flex: 1,
    overflowY: 'auto',
    padding: '0 24px 120px',
    display: 'flex',
    flexDirection: 'column',
    gap: '24px',
  },
  cards: {
    display: 'flex',
    flexDirection: 'column',
    gap: '12px',
  },
  row: {
    display: 'flex',
    gap: '12px',
  },
}