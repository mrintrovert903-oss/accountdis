import React from 'react'
import { BrowserRouter,Routes,Route } from 'react-router-dom'
import Login from './pages/Login'
import WelcomePage from './pages/WelcomePage'
import Register from './pages/Register'
import Profile from './pages/Profile'
import { ToastContainer } from 'react-toastify'
import "react-toastify/dist/ReactToastify.css";
const App = () => {
  return (
    <>
    <ToastContainer position="top-right" autoClose={3000}/>
      <Routes>
        <Route path='/' element={<WelcomePage/>}/>
        <Route path="/login" element={<Login />} />
        <Route path='/register' element={<Register />} />
        <Route path='/profile' element={<Profile/>}/>
      </Routes>
       </>
  )
}

export default App