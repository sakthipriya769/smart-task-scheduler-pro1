import React, { useEffect, useMemo, useState } from "react";
import api from "../api";
import TaskCard from "../components/TaskCard";
import dayjs from "dayjs";
import "../styles/styles.css";

export default function Dashboard() {
  const [tasks, setTasks] = useState([]);
  const [tab, setTab] = useState("all");
  const [q, setQ] = useState("");

  const load = async () => {
    const { data } = await api.get("/tasks");
    setTasks(data);
  };

  useEffect(() => {
    load();
  }, []);

  const filtered = useMemo(() => {
    const now = dayjs();
    let t = tasks;
    if (tab === "today")
      t = tasks.filter((x) => x.dueDate && dayjs(x.dueDate).isSame(now, "day"));
    if (tab === "pending") t = tasks.filter((x) => x.status === "pending");
    if (tab === "completed") t = tasks.filter((x) => x.status === "completed");
    if (tab === "overdue")
      t = tasks.filter(
        (x) =>
          x.dueDate && dayjs(x.dueDate).isBefore(now, "day") && x.status !== "completed"
      );
    if (q)
      t = t.filter((x) =>
        (x.title + " " + (x.description || "")).toLowerCase().includes(q.toLowerCase())
      );
    return t;
  }, [tasks, tab, q]);

  const kpi = {
    total: tasks.length,
    pending: tasks.filter((x) => x.status === "pending").length,
    completed: tasks.filter((x) => x.status === "completed").length,
    overdue: tasks.filter(
      (x) =>
        x.dueDate &&
        dayjs(x.dueDate).isBefore(dayjs(), "day") &&
        x.status !== "completed"
    ).length,
  };

  return (
    <div className="app-container dashboard-bg">
      <div className="app-card">
        <h2>Dashboard</h2>
        <div className="grid grid-2">
          <div className="kpi">
            <strong>Total</strong>
            <span className="badge">{kpi.total}</span>
          </div>
          <div className="kpi">
            <strong>Pending</strong>
            <span className="badge">{kpi.pending}</span>
          </div>
          <div className="kpi">
            <strong>Completed</strong>
            <span className="badge">{kpi.completed}</span>
          </div>
          <div className="kpi">
            <strong>Overdue</strong>
            <span className="badge red">{kpi.overdue}</span>
          </div>
        </div>

        <input
          className="input"
          placeholder="Search tasks..."
          value={q}
          onChange={(e) => setQ(e.target.value)}
        />

        <div className="tabbar">
          {["all", "today", "pending", "completed", "overdue"].map((x) => (
            <button
              key={x}
              className={"tab " + (tab === x ? "active" : "")}
              onClick={() => setTab(x)}
            >
              {x[0].toUpperCase() + x.slice(1)}
            </button>
          ))}
        </div>

        <div className="list">
          {filtered.map((t) => (
            <TaskCard
              key={t._id}
              task={t}
              onEdit={async () => {
                const title = prompt("New title", t.title);
                if (!title) return;
                const res = await api.put("/tasks/" + t._id, { ...t, title });
                setTasks(tasks.map((x) => (x._id === t._id ? res.data : x)));
              }}
              onDelete={async () => {
                if (!confirm("Delete task?")) return;
                await api.delete("/tasks/" + t._id);
                setTasks(tasks.filter((x) => x._id !== t._id));
              }}
            />
          ))}
          {filtered.length === 0 && <div className="no-tasks">No tasks</div>}
        </div>
      </div>
    </div>
  );
}