import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css' // 👈 ต้องมีบรรทัดนี้! (ถ้าไม่มีให้พิมพ์เพิ่มเข้าไปเลยครับ)

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)