// pages/Tasks/List.tsx
import React from "react";
import { tasksInitial } from "../../api/mock";

export default function TasksList() {
  return (
    <div>
      <h1 className="text-xl font-semibold mb-4">Tasks</h1>
      <ul className="space-y-2">
        {tasksInitial.map(t => (
          <li key={t.id} className="p-2 bg-white rounded shadow">
            <div className="flex justify-between">
              <div>
                <div className="font-medium">{t.title}</div>
                <div className="text-sm text-gray-600">{t.description}</div>
              </div>
              <div className="text-sm">{t.status}</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
