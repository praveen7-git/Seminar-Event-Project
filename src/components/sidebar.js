import { Link } from "react-router-dom";

function Sidebar() {
  return (
    <div className="w-64 h-screen bg-black text-white fixed flex flex-col">

      {/* 🔝 Title */}
      <div className="p-4 text-xl font-bold border-b border-gray-700">
        SeminarHub
      </div>

      {/* 📋 Menu */}
      <div className="flex flex-col p-4 space-y-4">

        <Link to="/" className="hover:text-gray-300">
          🏠 Home
        </Link>

        <Link to="/create" className="hover:text-gray-300">
          ➕ Create Seminar
        </Link>

        <Link to="/my" className="hover:text-gray-300">
          📋 My Events
        </Link>

        <Link to="/admin" className="hover:text-gray-300">
          📊 Dashboard
        </Link>

      </div>

    </div>
  );
}

export default Sidebar;