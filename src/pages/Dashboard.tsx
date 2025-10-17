// pages/Dashboard.tsx
import React from "react";
import { membersInitial, tasksInitial } from "../api/mock";

export default function Dashboard() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
      <div className="p-4 bg-white rounded shadow">
        <h2 className="font-semibold">Team overview</h2>
        <p>Members: {membersInitial.length}</p>
      </div>

      <div className="p-4 bg-white rounded shadow">
        <h2 className="font-semibold">Tasks overview</h2>
        <p>Tasks: {tasksInitial.length}</p>
      </div>
    </div>
  );
}
