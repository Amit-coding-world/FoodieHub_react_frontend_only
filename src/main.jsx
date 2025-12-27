import { StrictMode } from 'react'
  import { createRoot } from 'react-dom/client'
  import './index.css'
  import App from './App.jsx'
  import { ClerkProvider } from '@clerk/clerk-react'
import UserContext from './context/UserContext'
import { Provider } from 'react-redux'
import { store } from './redux/store'
  // Import your Publishable Key
  const PUBLISHABLE_KEY = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY

  if (!PUBLISHABLE_KEY) {
    throw new Error('Add your Clerk Publishable Key to the .env file')
  }

  createRoot(document.getElementById('root')).render(
    <StrictMode>
      <ClerkProvider publishableKey={PUBLISHABLE_KEY}>
        <Provider store={store}>
        <UserContext>
        <App />
        </UserContext>
        </Provider>
      </ClerkProvider>
    </StrictMode>,
  )