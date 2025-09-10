import React from 'react'
import dayjs from 'dayjs'
export default function TaskCard({ task, onEdit, onDelete }){
  const due = task.dueDate ? dayjs(task.dueDate).format('MMM D, YYYY') : 'No due date'
  return (
    <div className="card">
      <div className="row justify-between">
        <div>
          <strong>{task.title}</strong>
          <div style={{opacity:.8, marginTop:6}}>{task.description || '—'}</div>
          <div className="row" style={{marginTop:8}}>
            <span className={"badge " + task.priority}>{task.priority}</span>
            <span className="badge">{due}</span>
            <span className="badge">{task.status}</span>
          </div>
        </div>
        <div className="row">
          <button className="btn btn-outline" onClick={onEdit}>Edit</button>
          <button className="btn" onClick={onDelete}>Delete</button>
        </div>
      </div>
    </div>
  )
}
