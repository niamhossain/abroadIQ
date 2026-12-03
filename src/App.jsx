import { useState } from 'react'
import './App.css'
import Login from './components/Login'
import Navbar from './components/Navbar';
import HeroBanner from './components/HeroBanner';
import QuickChecklist from './components/QuickChecklist';
import Study from './components/Study';
import Work from './components/Work';

function App() {
  const [loggedIn, setLoggedIn] = useState(false);
  const [select, setSelect] = useState('Study');
  const handleSelect = (data) => {
    setSelect(data);
  }

  const handleLogin = (username, password) => {
    if (username == "123@gmail.com" && password == "password") {
      setLoggedIn(true);
    }
    else {
      setLoggedIn(false);
    }
  }
  return (
    <>
      {loggedIn ?
        <>
          <Navbar handleLogin={handleLogin}></Navbar>
          <HeroBanner></HeroBanner>
          <QuickChecklist handleSelect={handleSelect} select={select}></QuickChecklist>
          {select == "Study" ? <Study></Study> : <Work></Work>}
        </>
        :
        <Login handleLogin={handleLogin}></Login>
      }
    </>
  )
}

export default App
