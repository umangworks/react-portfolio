import React from 'react'
import { NavLink } from 'react-router-dom'

export default function Nav(){
  const active = { backgroundColor: '#2980b9', color: '#fff' }
  return (
    <nav className="site-nav">
      <NavLink to="/" end className="nav-link" style={({isActive})=> isActive?active:null}>Summary</NavLink>
      <NavLink to="/education" className="nav-link" style={({isActive})=> isActive?active:null}>Education</NavLink>
      <NavLink to="/experience" className="nav-link" style={({isActive})=> isActive?active:null}>Experience</NavLink>
      <NavLink to="/skills" className="nav-link" style={({isActive})=> isActive?active:null}>Skills</NavLink>
      <NavLink to="/hobbies" className="nav-link" style={({isActive})=> isActive?active:null}>Hobbies</NavLink>
      <NavLink to="/resume" className="nav-link" style={({isActive})=> isActive?active:null}>Full Resume</NavLink>
    </nav>
  )
}
