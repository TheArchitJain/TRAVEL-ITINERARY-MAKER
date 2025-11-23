"use client";

import Link from "next/link";

export default function Navbar({ onSave, onDownload, saving }: any) {
  return (
    <nav className="w-full bg-white shadow-sm border-b sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        
        {/* LOGO / TITLE */}
        <h1 className="text-xl font-semibold text-gray-800">
          🗺️ Itinerary Maker
        </h1>

        {/* BUTTONS */}
        <div className="flex items-center gap-3">
          {/* Create Button */}
          <Link
            href="/create"
            className="px-4 py-2 rounded-lg border text-gray-700 font-medium
                       hover:bg-gray-100 transition"
          >
            Create
          </Link>

          {/* Save Button */}
          <button
            onClick={onSave}
            disabled={saving}
            className="px-5 py-2 rounded-lg bg-green-600 text-white font-medium
                      shadow hover:bg-green-700 transition disabled:opacity-50"
          >
            {saving ? "Saving..." : "Save"}
          </button>

          {/* Download Button */}
          <button
            onClick={onDownload}
            className="px-5 py-2 rounded-lg bg-blue-600 text-white font-medium
                      shadow hover:bg-blue-700 transition"
          >
            Download
          </button>
        </div>
      </div>
    </nav>
  );
}
