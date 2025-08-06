import React, { useState } from 'react'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header';
import Home from './pages/Home';
import Products from './pages/Products';
import About from './pages/About';
import NotFound from './pages/NotFound';
import Footer from './components/Footer';

const App = () => {


  return (
    <>
      <Router>
        <div className='flex flex-col min-h-screen'>
        <Header/>
        
        <Routes>
          <Route path='/' element={<Home/>} />
          <Route path='/Products' element={<Products/>} />
          <Route path='/About' element={<About/>} />
          <Route path='*' element={<NotFound/>} />
        </Routes>

        <Footer/>
        </div>
      </Router>
    </>
  )
}

export default App
