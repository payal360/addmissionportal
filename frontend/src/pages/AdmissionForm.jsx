import React, { useEffect, useState } from 'react'
import api from '../api'

export default function AdmissionForm(){
  const [courses, setCourses] = useState([])
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'', course:'', caste:'General' })
  const [files, setFiles] = useState([])
  const [message, setMessage] = useState(null)

  useEffect(()=>{
    api.get('/api/courses').then(r=>setCourses(r.data)).catch(e=>console.error(e))
  },[])

  function handleChange(e){
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))

    // auto-apply scholarship if caste SC
    if(name === 'caste' && value === 'SC'){
      setMessage('SC selected — scholarship will be auto-applied if eligible.')
    } else if(name === 'caste'){
      setMessage(null)
    }
  }

  async function handleSubmit(e){
    e.preventDefault()
    try{
      const data = new FormData()
      Object.entries(form).forEach(([k,v])=> data.append(k, v))
      for(let i=0;i<files.length;i++) data.append('files', files[i])

      const res = await api.post('/api/admissions', data, { headers: { 'Content-Type': 'multipart/form-data' } })
      setMessage(res.data.message || 'Submitted')
      // If scholarship info returned, show short note
      if(res.data.scholarship){
        setMessage(prev => prev + ' | Scholarship: ' + res.data.scholarship.description)
      }
      setForm({ name:'', email:'', phone:'', address:'', course:'', caste:'General' })
      setFiles([])
    }catch(err){
      console.error(err)
      // Prefer server-provided message if available
      const serverMsg = err?.response?.data?.message || err?.response?.data?.error
      if(serverMsg) setMessage(serverMsg)
      else if(err?.response?.status === 409) setMessage('A student with this email already exists')
      else setMessage('Submission failed')
    }
  }

  return (
    <div className="container">
      <h2>Admission Form</h2>
      {message && <div className="message">{message}</div>}
      <form onSubmit={handleSubmit} className="admission-form">
        <div>
          <label>Name</label>
          <input name="name" value={form.name} onChange={handleChange} required />
        </div>
        <div>
          <label>Email</label>
          <input name="email" type="email" value={form.email} onChange={handleChange} required />
        </div>
        <div>
          <label>Phone</label>
          <input name="phone" value={form.phone} onChange={handleChange} />
        </div>
        <div>
          <label>Address</label>
          <input name="address" value={form.address} onChange={handleChange} />
        </div>
        <div>
          <label>Course</label>
          <select name="course" value={form.course} onChange={handleChange} required>
            <option value="">Select a course</option>
            {courses.map(c=> <option key={c._id} value={c.code}>{c.name} ({c.code})</option>)}
          </select>
        </div>
        <div>
          <label>Caste Category</label>
          <select name="caste" value={form.caste} onChange={handleChange}>
            <option value="General">General</option>
            <option value="OBC">OBC</option>
            <option value="SC">SC</option>
            <option value="ST">ST</option>
          </select>
        </div>
        <div>
          <label>Documents (ID/Marksheets)</label>
          <input type="file" multiple onChange={(e)=>setFiles(e.target.files)} />
        </div>

        <button type="submit">Submit Admission</button>
      </form>
    </div>
  )
}
