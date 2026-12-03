import { useState } from 'react'
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom'
import './App.css'
import Login from './components/Login'
import Navbar from './components/Navbar'
import Home from './pages/Home'
import Countries from './pages/Countries'
import Agencies from './pages/Agencies'

function App() {
  const [loggedIn, setLoggedIn] = useState(false)

  const handleLogin = (username, password) => {
    setLoggedIn(username == '123@gmail.com' && password == 'password')
  }

  if (!loggedIn) return <Login handleLogin={handleLogin} />

  return (
    <HashRouter>
      <Navbar handleLogin={handleLogin} />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/countries" element={<Countries />} />
        <Route path="/agencies" element={<Agencies />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </HashRouter>
  )
}

export default App