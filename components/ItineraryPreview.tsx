"use client";

export default function ItineraryPreview({
  details,
  days,
}: {
  details: any;
  days: any[];
}) {
  return (
    <div
      id="itinerary-preview"
      className="bg-white p-6 rounded pdf-page shadow max-w-full"
    >
      {/* Main Heading */}
      <div className="text-center mb-6">
        <h1 className="text-3xl font-bold uppercase tracking-wide text-gray-800">
          Itinerary Preview
        </h1>
        <div className="w-24 h-1 bg-blue-600 mx-auto mt-2 rounded-full"></div>
      </div>

      {/* Cover Image + Title */}
      <div className="mb-6 text-center">
        <img
          src="/mathura-cover.jpg"
          alt="cover"
          className="mx-auto w-full max-w-xl object-cover rounded"
        />
        <h2 className="text-2xl font-bold mt-3">
          Mathura - Vrindavan Travel Itinerary
        </h2>
      </div>

      {/* Customer Details */}
      <section className="mb-4">
        <h3 className="font-semibold text-lg">Customer Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mt-2 text-sm">
          <p>
            <strong>Name:</strong> {details.customer_name || "-"}
          </p>
          <p>
            <strong>Persons:</strong> {details.num_persons || "-"}
          </p>
          <p>
            <strong>Hotel:</strong>{" "}
            {details.hotel_name || "-"} ({details.hotel_category || "-"})
          </p>
          <p>
            <strong>Rooms:</strong> {details.num_rooms || "-"}
          </p>
          <p>
            <strong>Vehicle:</strong> {details.vehicle_type || "-"}
          </p>
          <p>
            <strong>Final Cost:</strong> ₹{details.final_cost || "0"}
          </p>
        </div>
      </section>

      {/* Day-wise Itinerary */}
      <section>
        <h3 className="font-semibold text-lg">Day-wise Itinerary</h3>
        <div className="mt-3 space-y-4">
          {days.length === 0 && (
            <p className="text-sm text-gray-500">No days added.</p>
          )}

          {days.map((day, i) => (
            <div key={day.id} className="border p-3 rounded">
              <h4 className="font-semibold text-md">
                {day.title || `Day ${i + 1}`}
              </h4>
              <p className="mt-1 text-sm">{day.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="mt-10 text-center">
        <img
          src="/mathura-footer.jpg"
          alt="footer"
          className="mx-auto w-full max-w-xl object-cover rounded"
        />
        <p className="text-xs mt-2 text-gray-600">For more information, visit our website.</p>

      </footer>
    </div>
  );
}
