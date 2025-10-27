import { useState } from 'react'
import {BrowserRouter , Routes , Route} from "react-router-dom"
import Layout from './Components/Layout'
import Home from './Pages/Home'
import CreateBook from './Pages/CreateBook'
import ShowBook from './Pages/ShowBook'
import EditBook from './Pages/EditBook'
import DeleteBook from './Pages/DeleteBook'

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout/>}>
          <Route path='/' element={<Home/>}/>
          <Route path='/books/create' element={<CreateBook/>}/>
          <Route path='/books/details/:id' element={<ShowBook/>}/>
          <Route path='/books/edit/:id' element={<EditBook/>}/>
          <Route path='/books/delete/:id' element={<DeleteBook/>}/>
        </Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App
