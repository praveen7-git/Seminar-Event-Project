import { motion } from "framer-motion";

function AdminDashboard() {

  // 🔹 Dummy realistic data
  const stats = [
    { label: "Seminars", value: 12, color: "bg-indigo-100 text-indigo-600", icon: "🎤" },
    { label: "Users", value: 340, color: "bg-green-100 text-green-600", icon: "👥" },
    { label: "Registrations", value: 890, color: "bg-blue-100 text-blue-600", icon: "📋" },
    { label: "Revenue", value: "₹45,000", color: "bg-yellow-100 text-yellow-600", icon: "💰" },
  ];

  const activities = [
    "User registered for AI Seminar",
    "New seminar 'Business Growth' created",
    "Web Development seminar updated",
    "Seminar closed (Full seats)"
  ];

  const seminars = [
    { title: "AI Seminar", date: "10-Apr-2026", seats: 100, status: "Active" },
    { title: "Business Growth", date: "12-Apr-2026", seats: 80, status: "Active" },
    { title: "Web Development", date: "15-Apr-2026", seats: 50, status: "Closed" },
  ];

  return (
    <div className="space-y-10">

      {/* 🔥 HEADER */}
      <div>
        <h1 className="text-3xl font-bold text-gray-900">
          Admin Dashboard 📊
        </h1>
        <p className="text-gray-500 mt-1">
          Overview of platform performance
        </p>
      </div>

      {/* 📊 STATS */}
      <div className="grid md:grid-cols-4 gap-6">
        {stats.map((item, i) => (
          <motion.div
            key={i}
            whileHover={{ y: -5 }}
            className="bg-white p-6 rounded-xl shadow-md flex items-center gap-4"
          >
            <div className={`w-12 h-12 flex items-center justify-center rounded-lg text-xl ${item.color}`}>
              {item.icon}
            </div>

            <div>
              <p className="text-gray-500 text-sm">{item.label}</p>
              <h2 className="text-xl font-bold">{item.value}</h2>
            </div>
          </motion.div>
        ))}
      </div>

      {/* 📈 MAIN GRID */}
      <div className="grid md:grid-cols-2 gap-6">

        {/* 🔔 RECENT ACTIVITY */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            Recent Activity
          </h2>

          <ul className="space-y-4">
            {activities.map((act, i) => (
              <li key={i} className="flex items-start gap-3 text-sm text-gray-600">
                <span className="text-indigo-600">●</span>
                {act}
              </li>
            ))}
          </ul>
        </div>

        {/* 💰 QUICK INSIGHT */}
        <div className="bg-white p-6 rounded-xl shadow-md">
          <h2 className="text-lg font-semibold mb-4">
            Insights
          </h2>

          <div className="space-y-3 text-sm text-gray-600">
            <p>📈 Registrations increased by 20% this week</p>
            <p>🔥 Most popular: AI Seminar</p>
            <p>💡 Average seats filled: 75%</p>
            <p>💰 Revenue trending upward</p>
          </div>
        </div>

      </div>

      {/* 📄 SEMINAR TABLE */}
      <div className="bg-white p-6 rounded-xl shadow-md">
        <h2 className="text-lg font-semibold mb-4">
          Manage Seminars
        </h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">

            <thead>
              <tr className="text-gray-500 border-b">
                <th className="py-2">Title</th>
                <th>Date</th>
                <th>Seats</th>
                <th>Status</th>
              </tr>
            </thead>

            <tbody>
              {seminars.map((s, i) => (
                <tr key={i} className="border-b hover:bg-gray-50">
                  <td className="py-3 font-medium">{s.title}</td>
                  <td>{s.date}</td>
                  <td>{s.seats}</td>
                  <td>
                    <span className={`px-2 py-1 rounded-full text-xs ${
                      s.status === "Active"
                        ? "bg-green-100 text-green-600"
                        : "bg-red-100 text-red-600"
                    }`}>
                      {s.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>

          </table>
        </div>
      </div>

    </div>
  );
}

export default AdminDashboard;