import React from 'react'
import Register_page from '../Pages/Register_page'
import Login_page from '../Pages/Login_page'
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import toast, { Toaster } from 'react-hot-toast';
import Home from '../Pages/Home';

// react-router vs react-router-dom
// react-hot-toast vs react-toastify

const App = () => {
  return (
    
    <BrowserRouter>
    <Toaster  position = 'top-center' />
    <Routes>

        <Route path='/' element = {<Home />} />
      <Route path = '/register' element = {<Register_page />} />
      <Route path='/login' element = {<Login_page />} />

    </Routes>
    </BrowserRouter>
    

  )
}

export default App
