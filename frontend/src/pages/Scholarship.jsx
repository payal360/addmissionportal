import React, { useEffect, useState } from 'react'
import api from '../api'

export default function Scholarship(){
  const [list, setList] = useState([])

  useEffect(()=>{
    api.get('/api/scholarships').then(r=>setList(r.data)).catch(e=>console.error(e))
  },[])

  return (
    <div className="container">
      <h2>Scholarships</h2>
      <ul className="scholar-list">
        {list.map(s=> (
          <li key={s._id} className="scholar-item">
            <h3>{s.caste}</h3>
            <p>{s.description}</p>
            <p><strong>Amount:</strong> {s.amountPercent}%</p>
          </li>
        ))}
      </ul>
    </div>
  )
}
