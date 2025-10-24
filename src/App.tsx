import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Landingpages from './pages/Landingpages'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdPopup from './components/popup/AdPopup'
import Footer from './components/Footer/Footer'

const App = () => {
  return (
    <>
      <BrowserRouter>
       <Navbar/>
       <AdPopup/>
       <Routes>
        <Route path="/" element={<Landingpages/>}/>
       </Routes>
      <Footer/>
      </BrowserRouter>
      
    </>
  )
}

export default App

