import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router-dom'

import App from './App.jsx'
import Item from './Item.jsx'
import Saludo from './Saludo.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path='/' element={<Saludo />}>
          <Route path='pendientes' element={<App />} />
          <Route path='comprados' element={<Item />} />
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
