import React from 'react'
import { Link } from 'react-router-dom'

export default function NavBar(){
  return (
    <nav className="nav">
      <div className="nav-left">
        <Link to="/" className="brand">Sharma College</Link>
      </div>
      <ul className="nav-right">
        <li><Link to="/courses">Courses</Link></li>
        <li><Link to="/scholarship">Scholarship</Link></li>
    <li><Link to="/admission">Admission</Link></li>
        <li><Link to="/contact">Contact</Link></li>
      </ul>
    </nav>
  )
}
