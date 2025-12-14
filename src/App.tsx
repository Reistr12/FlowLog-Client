import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import './App.css'

import { Dashboard } from './pages/dashboard/index'
import { Login } from './pages/auth/login'

export function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Router>
  )
}
