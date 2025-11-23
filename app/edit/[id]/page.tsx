"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Header from "@/components/Header";
import CustomerForm from "@/components/CustomerForm";
import DayEditor from "@/components/DayEditor";
import ItineraryPreview from "@/components/ItineraryPreview";
import { supabase } from "@/lib/supabaseClient";

export default function EditItineraryPage() {
    const { id } = useParams();
    const [details, setDetails] = useState<any>({});
    const [days, setDays] = useState<any[]>([]);
    const [loading, setLoading] = useState(true);

    // Fetch data
    useEffect(() => {
        async function fetchData() {
            const { data, error } = await supabase
                .from("itineraries")
                .select("*")
                .eq("id", id)
                .single();

            if (error) {
                console.error(error);
                alert("Failed to load itinerary");
                return;
            }

            setDetails(data.details || {});
            setDays(data.itinerary || []);
            setLoading(false);
        }

        fetchData();
    }, [id]);

    // Update itinerary
    async function updateItinerary() {
        const payload = {
            customer_name: details.customer_name || "Unknown",
            details,
            itinerary: days,
            cost_total: Number(details.final_cost || 0),
        };

        const { error } = await supabase
            .from("itineraries")
            .update(payload)
            .eq("id", id);

        if (error) {
            console.error(error);
            alert("Error updating itinerary");
            return;
        }

        alert("Itinerary updated successfully!");
    }

    // Save new copy
    async function saveAsNew() {
        const payload = {
            customer_name: details.customer_name || "Unknown",
            details,
            itinerary: days,
            cost_total: Number(details.final_cost || 0),
        };

        const { error } = await supabase.from("itineraries").insert(payload);

        if (error) {
            console.error(error);
            alert("Failed to save new itinerary");
            return;
        }

        alert("Saved as new itinerary!");
    }

    async function downloadPDF() {
        const element = document.getElementById("itinerary-preview");

        if (!element) {
            alert("Preview not ready");
            return;
        }

        const html2pdf = (await import("html2pdf.js")).default;

        const opt: any = {   // ⭐ FIX: TypeScript stops complaining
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
            <Header title="Edit Itinerary" />

            <main className="max-w-5xl mx-auto p-4 space-y-4">
                {loading ? (
                    <p className="text-center py-10">Loading...</p>
                ) : (
                    <>
                        <CustomerForm details={details} setDetails={setDetails} />

                        <DayEditor days={days} setDays={setDays} />

                        <div className="flex gap-3">
                            <button
                                onClick={updateItinerary}
                                className="bg-yellow-600 text-white px-4 py-2 rounded"
                            >
                                Update Existing
                            </button>

                            <button
                                onClick={saveAsNew}
                                className="bg-green-600 text-white px-4 py-2 rounded"
                            >
                                Save as New
                            </button>

                            <button
                                onClick={downloadPDF}
                                className="bg-blue-600 text-white px-4 py-2 rounded"
                            >
                                Download PDF
                            </button>
                        </div>

                        <div className="mt-8 border rounded p-4 shadow bg-white">
                            <h2 className="font-semibold mb-2">PDF Preview</h2>
                            <ItineraryPreview details={details} days={days} />
                        </div>
                    </>
                )}
            </main>
        </div>
    );
}
