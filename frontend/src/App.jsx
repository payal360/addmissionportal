import React from 'react'
import { Routes, Route } from 'react-router-dom'
import NavBar from './components/NavBar'
import Home from './pages/Home'
import Courses from './pages/Courses'
import Scholarship from './pages/Scholarship'
import AdmissionForm from './pages/AdmissionForm'
import Contact from './pages/Contact'

export default function App(){
  return (
    <div className="app">
      <NavBar />
      <main>
        <Routes>
          <Route path="/" element={<Home/>} />
          <Route path="/courses" element={<Courses/>} />
          <Route path="/scholarship" element={<Scholarship/>} />
          <Route path="/admission" element={<AdmissionForm/>} />
          <Route path="/contact" element={<Contact/>} />
        </Routes>
      </main>
    </div>
  )
}
