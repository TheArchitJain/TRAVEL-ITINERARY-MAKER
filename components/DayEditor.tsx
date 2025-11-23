"use client";

import { useState } from "react";

export default function DayEditor({
  days,
  setDays,
}: {
  days: any[];
  setDays: Function;
}) {
  const [title, setTitle] = useState("");
  const [desc, setDesc] = useState("");

  function addDay() {
    if (!title.trim()) return;

    const newDay = {
      id: Date.now().toString(),
      title,
      desc,
    };

    setDays((prev: any) => [...prev, newDay]);

    // Clear fields
    setTitle("");
    setDesc("");
  }

  function updateDay(id: string, field: string, value: string) {
    setDays((prev: any[]) =>
      prev.map((d) => (d.id === id ? { ...d, [field]: value } : d))
    );
  }

  function deleteDay(id: string) {
    setDays((prev: any[]) => prev.filter((d) => d.id !== id));
  }

  return (
    <div className="bg-white rounded p-4 shadow space-y-3">
      <h3 className="font-semibold">Day-wise Itinerary</h3>

      {/* Add new day section */}
      <div className="flex flex-col md:flex-row gap-2">
        <input
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="Day Title e.g. 23 Nov – Mathura Sightseeing"
          className="border p-2 rounded flex-1"
        />
        <button
          onClick={addDay}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          Add New Day
        </button>
      </div>

      <textarea
        value={desc}
        onChange={(e) => setDesc(e.target.value)}
        placeholder="Short description…"
        className="border p-2 rounded w-full"
      />

      {/* List of added days */}
      <div className="space-y-3">
        {days.map((d) => (
          <div key={d.id} className="border p-3 rounded">
            <div className="flex items-start justify-between gap-3">
              <input
                value={d.title}
                onChange={(e) => updateDay(d.id, "title", e.target.value)}
                className="font-medium border-b p-1 flex-1"
              />

              <button
                onClick={() => deleteDay(d.id)}
                className="text-red-600 text-sm"
              >
                Delete
              </button>
            </div>

            <textarea
              value={d.desc}
              onChange={(e) => updateDay(d.id, "desc", e.target.value)}
              className="border p-2 rounded w-full mt-2"
              placeholder="Description…"
            />
          </div>
        ))}
      </div>
    </div>
  );
}
