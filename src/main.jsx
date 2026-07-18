import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import App from './App.jsx'
import Dynamics from './Dynamics.jsx'
import Posts from './Posts.jsx'
import WebHistory from './posts/WebHistory.jsx'
import './index.css'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<App />} />
        <Route path="/dynamics" element={<Dynamics />} />
        <Route path="/posts" element={<Posts />} />
        <Route path="/posts/web-history" element={<WebHistory />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>,
)
