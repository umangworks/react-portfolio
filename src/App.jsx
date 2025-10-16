import React from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Nav from './components/Nav'
import Footer from './components/Footer'
import Summary from './pages/Summary'
import Education from './pages/Education'
import Experience from './pages/Experience'
import Skills from './pages/Skills'
import Hobbies from './pages/Hobbies'
import Resume from './pages/Resume'

export default function App(){
  return (
    <div className="app-root">
      <main>
        <Header />
        <Nav />
        <div className="page-content">
          <Routes>
            <Route path="/" element={<Summary />} />
            <Route path="/education" element={<Education />} />
            <Route path="/experience" element={<Experience />} />
            <Route path="/skills" element={<Skills />} />
            <Route path="/hobbies" element={<Hobbies />} />
            <Route path="/resume" element={<Resume />} />
          </Routes>
        </div>
      </main>
      <Footer />
    </div>
  )
}
