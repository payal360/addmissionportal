import React from 'react'

export default function Contact(){
  return (
    <div className="container">
      <h2>Contact Us</h2>
      <p>Sharma College<br/>123 College Road<br/>City, State - 123456</p>
      <p>Phone: +91 98765 43210</p>

      <h3>Enquiry</h3>
      <form onSubmit={(e)=>{ e.preventDefault(); alert('Enquiry submitted (demo)') }}>
        <div>
          <label>Name</label>
          <input name="name" required />
        </div>
        <div>
          <label>Email</label>
          <input name="email" type="email" required />
        </div>
        <div>
          <label>Message</label>
          <textarea name="message" required />
        </div>
        <button type="submit">Send</button>
      </form>
    </div>
  )
}
