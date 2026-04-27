import { useState, useEffect } from 'react'

import axios from 'axios'

import { BrowserRouter, Route, Routes } from "react-router-dom"

import HomePage from './pages/Homepage'
import Chisiamo from './pages/Chisiamo'
import Prodotti from './pages/Prodotti'

import 'bootstrap/dist/css/bootstrap.css'

import DefaultLayout from './layout/DefaultLayout'
import DettaglioProdotti from './pages/DettagliProdotti'



function App() {
  const [prodotti, setprodotti] = useState([])

  function fetchprodotti() {
    axios.get("https://fakestoreapi.com/products")
      .then(res => setprodotti(res.data))
      .catch(error => console.error("errore nel caricamento dei prodotti", error))
  }
  useEffect(() => {
    fetchprodotti();
  }, [])

  return (
    <BrowserRouter>

      <div className='container mt-4'>
        <Routes>
          <Route element={<DefaultLayout />}>
            <Route index element={<HomePage />} />
            <Route path='/chisiamo' element={<Chisiamo />} />
            <Route path='/prodotti' element={<Prodotti prodotti={prodotti} />} />
            <Route path='/prodotti/:id' element={<DettaglioProdotti prodotti={prodotti} />} />
          </Route>
        </Routes>
      </div>


    </BrowserRouter>
  )
}

export default App
