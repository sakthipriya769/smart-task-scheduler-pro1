import React, { useEffect, useState } from 'react'
import api from '../api'
import { useAuth } from '../context/AuthContext'
export default function Profile(){
  const { user, refresh } = useAuth()
  const [form, setForm] = useState({ name:'', email:'', password:'' })
  const [msg, setMsg] = useState('')
  useEffect(()=>{ if(user) setForm({ name: user.name, email: user.email, password: '' }) },[user])
  const submit = async (e)=>{ e.preventDefault(); try{ const { data } = await api.put('/profile', form); setMsg('Profile updated'); if(data.user) refresh(data.user) }catch(e){ setMsg('Update failed') } }
  return (
    <div className="card" style={{maxWidth:600}}>
      <h2>My Profile</h2>
      <form className="grid" onSubmit={submit}>
        <input className="input" name="name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} placeholder="Name" required />
        <input className="input" name="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} placeholder="Email" required />
        <input className="input" name="password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} placeholder="New password (leave blank to keep)" />
        {msg && <div className="badge">{msg}</div>}
        <button className="btn">Update Profile</button>
      </form>
    </div>
  )
}
