import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import { MotionConfig } from 'framer-motion'
import './index.css'
import App from './App.jsx'
import AppProviders from './context/AppProviders.jsx'

// BrowserRouter gives the app real URLs (/cart, /product/12) using the
// browser's History API. AppProviders makes cart, wishlist, user and
// toast state available to every component.
createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <AppProviders>
        {/* reducedMotion="user": if the visitor's OS asks for less motion,
            Framer skips movement (transforms) and keeps simple fades. */}
        <MotionConfig reducedMotion="user">
          <App />
        </MotionConfig>
      </AppProviders>
    </BrowserRouter>
  </StrictMode>
)
