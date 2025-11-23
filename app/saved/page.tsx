"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import Header from "@/components/Header";
import Link from "next/link";

export default function SavedPage() {
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  // Fetch itineraries from Supabase
  async function fetchItineraries() {
    setLoading(true);

    const { data, error } = await supabase
      .from("itineraries")
      .select("*")
      .order("created_at", { ascending: false });

    if (error) {
      console.error(error);
      alert("Error fetching itineraries");
      setLoading(false);
      return;
    }

    setItems(data || []);
    setLoading(false);
  }

  // Delete itinerary by id
  async function deleteItinerary(id: string) {
    const confirmDelete = confirm("Are you sure you want to delete this?");
    if (!confirmDelete) return;

    const { error } = await supabase
      .from("itineraries")
      .delete()
      .eq("id", id);

    if (error) {
      console.error(error);
      alert("Error deleting itinerary");
      return;
    }

    // Refresh list
    fetchItineraries();
  }

  useEffect(() => {
    fetchItineraries();
  }, []);

  return (
    <div>
      <Header title="Saved Itineraries" />

      <main className="max-w-4xl mx-auto p-4">
        <div className="bg-white p-4 rounded shadow">

          <h2 className="text-lg font-semibold mb-4">All Saved Itineraries</h2>

          {loading && <p className="text-sm">Loading...</p>}

          {!loading && items.length === 0 && (
            <p className="text-sm text-gray-500">No itineraries saved yet.</p>
          )}

          <div className="space-y-3">
            {items.map((item) => (
              <div
                key={item.id}
                className="border p-3 rounded flex items-center justify-between"
              >
                {/* Left section */}
                <div>
                  <p className="font-medium">{item.customer_name}</p>
                  <p className="text-xs text-gray-500">
                    {new Date(item.created_at).toLocaleString()}
                  </p>
                </div>

                {/* Right section */}
                <div className="flex gap-3">
                  <Link
                    href={`/edit/${item.id}`}
                    className="text-blue-600 text-sm"
                  >
                    Edit
                  </Link>

                  <button
                    onClick={() => deleteItinerary(item.id)}
                    className="text-red-600 text-sm"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))}
          </div>

        </div>
      </main>
    </div>
  );
}
