import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './styles/index.css'        // ✅ แก้จาก './index.css'
import App from "./App.jsx";   // ✅ ชี้ไปที่ App.tsx (ใช้ router)

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)