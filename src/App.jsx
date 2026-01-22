import React from 'react'
import MainLayout from './Components/MainLayout'
import { BrowserRouter } from 'react-router-dom'

const App = () => {
  return (
    <BrowserRouter>
      <MainLayout/>
    </BrowserRouter>
  )
}

export default App
