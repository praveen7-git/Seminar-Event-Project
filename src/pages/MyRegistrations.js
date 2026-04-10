import { useState } from "react";
import { motion } from "framer-motion";

function MyRegistrations() {

  const [events] = useState([
    {
      id: 1,
      title: "AI Seminar",
      category: "AI",
      date: "10-Apr-2026",
      status: "Registered",
      location: "Chennai",
    },
    {
      id: 2,
      title: "Business Growth",
      category: "Business",
      date: "12-Apr-2026",
      status: "Completed",
      location: "Bangalore",
    },
    {
      id: 3,
      title: "Web Development",
      category: "Tech",
      date: "15-Apr-2026",
      status: "Cancelled",
      location: "Online",
    },
  ]);

  // 🔥 IMAGE BASED ON CATEGORY
  const getImage = (category) => {
    if (category === "AI") {
      return "https://images.unsplash.com/photo-1677442136019-21780ecad995";
    }
    if (category === "Business") {
      return "https://images.unsplash.com/photo-1556761175-b413da4baf72";
    }
    return "https://images.unsplash.com/photo-1461749280684-dccba630e2f6";
  };

  return (
    <div className="space-y-10">

      {/* 🔥 HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          My Registrations 📋
        </h1>
        <p className="text-gray-500 mt-1">
          Manage your seminar bookings
        </p>
      </div>

      {/* 📊 STATS */}
      <div className="grid md:grid-cols-3 gap-6">
        {[
          { label: "Total", value: events.length },
          { label: "Registered", value: events.filter(e => e.status === "Registered").length, color: "text-green-600" },
          { label: "Completed", value: events.filter(e => e.status === "Completed").length, color: "text-blue-600" }
        ].map((item, i) => (
          <div key={i} className="bg-white p-5 rounded-xl shadow-md">
            <p className="text-gray-500 text-sm">{item.label}</p>
            <h2 className={`text-2xl font-bold ${item.color || ""}`}>
              {item.value}
            </h2>
          </div>
        ))}
      </div>

      {/* 🎯 EVENT CARDS */}
      <div className="grid md:grid-cols-2 gap-6">

        {events.map((event) => (
          <motion.div
            key={event.id}
            whileHover={{ y: -6 }}
            className="bg-white rounded-xl shadow-md overflow-hidden"
          >

            {/* 🖼️ IMAGE */}
            <div className="relative h-36">
              <img
                src={getImage(event.category)}
                className="w-full h-full object-cover"
                alt="event"
              />

              {/* CATEGORY BADGE */}
              <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
                {event.category}
              </span>
            </div>

            {/* 📦 CONTENT */}
            <div className="p-5">

              <h2 className="text-lg font-bold text-gray-900">
                {event.title}
              </h2>

              <div className="mt-2 text-sm text-gray-600 space-y-1">
                <p>📅 {event.date}</p>
                <p>📍 {event.location}</p>
              </div>

              {/* 🎯 STATUS */}
              <span
                className={`inline-block mt-3 px-3 py-1 rounded-full text-xs font-medium ${
                  event.status === "Registered"
                    ? "bg-green-100 text-green-600"
                    : event.status === "Completed"
                    ? "bg-blue-100 text-blue-600"
                    : "bg-red-100 text-red-600"
                }`}
              >
                {event.status}
              </span>

              {/* 🔘 ACTIONS */}
              <div className="mt-4 flex gap-3">
                <button className="flex-1 bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                  View
                </button>

                {event.status === "Registered" && (
                  <button className="flex-1 bg-red-500 text-white py-2 rounded-lg hover:bg-red-600">
                    Cancel
                  </button>
                )}
              </div>

            </div>
          </motion.div>
        ))}

      </div>

    </div>
  );
}

export default MyRegistrations;