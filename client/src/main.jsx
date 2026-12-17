import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { BrowserRouter } from 'react-router'
import { AuthProvider } from './Contexts/AuthProvider.jsx'
import { GroupProvider } from './Contexts/GroupProvider.jsx'
import { ThemeProvider } from './Contexts/ThemeProvider.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AuthProvider>
        <GroupProvider>
          <ThemeProvider>
            <App />
          </ThemeProvider>
        </GroupProvider>
      </AuthProvider>
    </BrowserRouter>
  </StrictMode>,
)
