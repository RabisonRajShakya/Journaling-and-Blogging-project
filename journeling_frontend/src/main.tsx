// import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { BrowserRouter } from 'react-router-dom';
import { ThoughtProvider } from './Context/ThoughtContext.tsx';
import { ThemeProvider } from './Context/ThemeContext.tsx';
// import { ThemeProvider } from './Context/ThemeContext.tsx';

// import { GoogleOAuthProvider } from '@react-oauth/google';

createRoot(document.getElementById('root')!).render(
  // <StrictMode>
  // <GoogleOAuthProvider clientId="518069322772-prg3op8jcaigtitotll5nl6tlgq381ns.apps.googleusercontent.com">

  <BrowserRouter>
    <ThemeProvider>
      <ThoughtProvider>
        <App />
      </ThoughtProvider>
    </ThemeProvider>
  </BrowserRouter>

  // </GoogleOAuthProvider>
  // </StrictMode>,
)
