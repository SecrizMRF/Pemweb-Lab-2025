import React from 'react'
import {BrowserRouter as Router, Routes, Route} from 'react-router-dom'
import About from './pages/About'
import Product from './pages/Product'
import Home from './pages/Home'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'

const App = () => {
  return (
    <>
      <Router>
        <Navbar/>
        <Routes>
          <Route path='/about' element={<About/>}></Route>
          <Route path='/product' element={<Product/>}></Route>
          <Route path='/' element={<Home/>}></Route>
          <Route path='*' element={<NotFound/>}></Route>
        </Routes>
      </Router>
    </>
  )
}

export default App