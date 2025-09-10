import React, { useEffect, useState } from 'react'
import dayjs from 'dayjs'
import CalendarView from '../components/CalendarView'
import api from '../api'
export default function Calendar(){
  const [tasks, setTasks] = useState([])
  const [month, setMonth] = useState(dayjs())
  useEffect(()=>{ api.get('/tasks').then(r=>setTasks(r.data)) }, [])
  return (
    <div className="grid" style={{gap:20}}>
      <div className="row justify-between">
        <button className="btn btn-outline" onClick={()=>setMonth(month.subtract(1,'month'))}>Prev</button>
        <h2>{month.format('MMMM YYYY')}</h2>
        <button className="btn btn-outline" onClick={()=>setMonth(month.add(1,'month'))}>Next</button>
      </div>
      <CalendarView month={month} tasks={tasks} />
    </div>
  )
}
