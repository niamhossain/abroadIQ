import { useState } from 'react'
import './App.css'
import Login from './components/Login'

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const handleLogin = (username, password) => {
    if (username == "123@gmail.com" && password == "password") {
      setLoggedIn(true);
    }
    else {
      alert("Invalid Password")
    }
  }
  return (
    <>
      {loggedIn ?
        <h1 className='text-5xl flex justify-center '>Welcome to <span className='text-amber-600 ml-4'>Abroad</span><span className='text-indigo-600'>Checker</span></h1>
        
        :
        <Login handleLogin={handleLogin}></Login>
      }
    </>
  )
}

export default App
