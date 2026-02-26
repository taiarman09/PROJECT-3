import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Nav from './component/Nav'
import { Routes, Route } from "react-router-dom";
import Product from "./component/Product";
import Home from './component/Home'
import AddProduct from './component/AddProduct'
import Login from './component/Login'


function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div className='bg-gradient-to-br from-gray-100 via-white to-gray-200'>
        <Nav />
        <Routes>
          <Route path="/Product" element={<Product />} />
          <Route path='/' element={<Home />} />
          <Route path='/AddProduct' element={<AddProduct />} />
          <Route path='/Login' element={<Login />} />
        </Routes>
      </div>
    </>
  )
}

export default App
