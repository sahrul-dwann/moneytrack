
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import QueryProvider from './providers/QueryProvider'
import App from './App'
import './index.css'
import { MoneyTrackProvider } from './providers/MoneyTrackProvider'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <QueryProvider>
      <MoneyTrackProvider>
        <App />
      </MoneyTrackProvider>
    </QueryProvider>
  </StrictMode>,
)
