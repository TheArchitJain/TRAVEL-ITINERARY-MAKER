"use client";

import { useState } from "react";
import Header from "@/components/Header";
import CustomerForm from "@/components/CustomerForm";
import DayEditor from "@/components/DayEditor";
import ItineraryPreview from "@/components/ItineraryPreview";
import { supabase } from "@/lib/supabaseClient";

export default function CreatePage() {
  const [details, setDetails] = useState<any>({});
  const [days, setDays] = useState<any[]>([]);
  const [saving, setSaving] = useState(false);

  // ------- SAVE ITINERARY TO SUPABASE -------
  async function saveItinerary() {
    try {
      setSaving(true);

      const payload = {
        customer_name: details.customer_name || "Unknown",
        details,
        itinerary: days,
        cost_total: Number(details.final_cost || 0),
      };

      const { error } = await supabase.from("itineraries").insert(payload);

      if (error) {
        console.error(error);
        alert("Error saving itinerary!");
        return;
      }

      alert("Itinerary saved successfully!");
    } catch (err: any) {
      console.error(err);
      alert("Save failed: " + err.message);
    } finally {
      setSaving(false);
    }
  }

  // ------- DOWNLOAD PDF -------
  async function downloadPDF() {
    const element = document.getElementById("itinerary-preview");

    if (!element) {
      alert("Preview not found");
      return;
    }

    // Load html2pdf only in the browser
    const html2pdf = (await import("html2pdf.js")).default;

    const opt: any = {
      margin: 10,
      filename: `${(details.customer_name || "Itinerary").replace(/\s+/g, "_")}.pdf`,
      image: { type: "jpeg", quality: 0.98 },
      html2canvas: { scale: 2, useCORS: true },
      jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
    };

    html2pdf().set(opt).from(element).save();
  }

  return (
    <div>
      {/* Header */}
      <Header title="Create New Itinerary" />

      <main className="max-w-5xl mx-auto p-4 space-y-4">
        {/* Customer Form */}
        <CustomerForm details={details} setDetails={setDetails} />

        {/* Day Editor */}
        <DayEditor days={days} setDays={setDays} />

        {/* Buttons */}
        <div className="flex gap-3">
          <button
            onClick={saveItinerary}
            disabled={saving}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            {saving ? "Saving..." : "Save Itinerary"}
          </button>

          <button
            onClick={downloadPDF}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Download PDF
          </button>
        </div>

        {/* Preview Section */}
        <div className="mt-8">


          <div className="border rounded p-4 shadow bg-white">
            {/* <h2 className="font-semibold text-lg mb-2">PDF Preview</h2> */}
            <ItineraryPreview details={details} days={days} />
          </div>
        </div>
      </main>
    </div>
  );
}
