import { useFinance } from './context/FinanceContext'
import Onboarding from './screens/Onboarding'
import Home from './screens/Home'

function App() {
  const { loading, hasAccounts } = useFinance()

  if (loading) {
    return (
      <div style={{ 
        display: 'flex', 
        alignItems: 'center', 
        justifyContent: 'center', 
        height: '100vh',
        background: '#000',
        color: '#fff',
        fontSize: '1rem',
        letterSpacing: '0.05em'
      }}>
        Loading...
      </div>
    )
  }

  return hasAccounts ? <Home /> : <Onboarding />
}

export default App