import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Login from './components/Login'
import { Route, Routes } from 'react-router-dom'
import Signup from './components/Signup'
import Registration from './components/Registration'
import Home from './components/Home'

function App() {
  const [count, setCount] = useState(0)

  return (
   <>
   <Routes>
        <Route path='/' element={<Login/>}></Route>
        <Route path='/s' element={<Signup/>}></Route>
        <Route path='/home' element={<Home/>}></Route>
        <Route path='/r' element={<Registration/>}></Route>

      </Routes>
   </>
  )
}

export default App
