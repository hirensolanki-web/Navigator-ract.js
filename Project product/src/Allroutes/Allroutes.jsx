import React from 'react'
import Home from '../Componet/Home'
import {Product} from '../Componet/Product'
import Addproducts from '../Componet/Addproducts'
import { Routes,Route } from 'react-router-dom'

const Allroutes = () => {
  return (
    <div>
  <Routes>
    <Route path="/home" element={<Home/>}></Route>
    <Route path="/product" element={<Product/>}></Route>
    <Route path="/addproduct" element={<Addproducts/>}></Route>
  </Routes>

    </div>
  )
}

export default Allroutes