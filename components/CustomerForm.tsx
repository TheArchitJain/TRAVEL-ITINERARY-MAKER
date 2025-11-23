"use client";

export default function CustomerForm({ details, setDetails }: any) {
  function update(key: string, value: any) {
    setDetails((prev: any) => ({ ...prev, [key]: value }));
  }

  return (
    <div className="bg-white p-4 rounded shadow space-y-3">
      <h3 className="font-semibold">Customer Details</h3>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">

        <input
          className="border p-2 rounded"
          placeholder="Customer Name"
          value={details.customer_name || ""}
          onChange={(e) => update("customer_name", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Number of Persons"
          value={details.num_persons || ""}
          onChange={(e) => update("num_persons", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Hotel Category"
          value={details.hotel_category || ""}
          onChange={(e) => update("hotel_category", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Hotel Name"
          value={details.hotel_name || ""}
          onChange={(e) => update("hotel_name", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Number of Rooms"
          value={details.num_rooms || ""}
          onChange={(e) => update("num_rooms", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Vehicle Type"
          value={details.vehicle_type || ""}
          onChange={(e) => update("vehicle_type", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Cost Before Discount"
          value={details.cost_before_discount || ""}
          onChange={(e) => update("cost_before_discount", e.target.value)}
        />

        <input
          className="border p-2 rounded"
          placeholder="Final Cost"
          value={details.final_cost || ""}
          onChange={(e) => update("final_cost", e.target.value)}
        />

      </div>
    </div>
  );
}
