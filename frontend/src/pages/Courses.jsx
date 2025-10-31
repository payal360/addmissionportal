import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Courses(){
  const [courses, setCourses] = useState([])

  useEffect(()=>{
    api.get('/api/courses').then(r=>setCourses(r.data)).catch(e=>console.error(e))
  },[])

  return (
    <div className="container">
      <h2>Available Courses</h2>
      <div className="courses-grid">
        {courses.map(c=> (
          <div key={c._id} className="course-card">
            <h3>{c.name} ({c.code})</h3>
            <p>{c.description}</p>
            <p><strong>Fees:</strong> ₹{c.fees}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
