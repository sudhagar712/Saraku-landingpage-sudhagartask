import React from 'react'
import Navbar from './components/Navbar/Navbar'
import Landingpages from './pages/Landingpages'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import AdPopup from './components/popup/AdPopup'
import Footer from './components/Footer/Footer'
import TaskPages from './pages/TaskPages'

const App = () => {
  return (
    <>
      <BrowserRouter>
       <Navbar/>
       <AdPopup/>
       <Routes>
        <Route path="/" element={<Landingpages/>}/>
        <Route path="/task" element={<TaskPages/>}/>

       </Routes>
      <Footer/>
      </BrowserRouter>
      
    </>
  )
}

export default App

