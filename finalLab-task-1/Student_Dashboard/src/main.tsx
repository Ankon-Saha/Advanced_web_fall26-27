import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import './App.css'
import ThemeProvider from "./context/ThemeProvider"
import StudentProvider from "./context/StudentProvider"


createRoot(document.getElementById('root')!).render(
  <ThemeProvider>
    <StudentProvider>
      <App />
    </StudentProvider>
  </ThemeProvider>
)
