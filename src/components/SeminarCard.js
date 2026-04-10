import { Link } from "react-router-dom";
import { motion } from "framer-motion";

function SeminarCard({ seminar }) {
  const available = seminar.capacity - seminar.registeredCount;

  // 🔥 AUTO IMAGE LOGIC
  const getImage = () => {
    if (seminar.image) return seminar.image;

    if (seminar.category === "AI") {
      return "https://images.unsplash.com/photo-1677442136019-21780ecad995";
    }
    if (seminar.category === "Business") {
      return "https://images.unsplash.com/photo-1556761175-b413da4baf72";
    }

    return "https://images.unsplash.com/photo-1515168833906-d2a3b82b302a";
  };

  return (
    <motion.div
      whileHover={{ y: -6 }}
      className="bg-white rounded-xl shadow-md overflow-hidden border"
    >
      {/* IMAGE */}
      <div className="relative">
        <img
          src={getImage()}
          className="h-40 w-full object-cover"
          alt="seminar"
        />

        {/* CATEGORY BADGE */}
        <span className="absolute top-3 left-3 bg-indigo-600 text-white text-xs px-3 py-1 rounded-full">
          {seminar.category}
        </span>
      </div>

      {/* CONTENT */}
      <div className="p-5">

        <h2 className="font-semibold text-lg text-gray-900">
          {seminar.title}
        </h2>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {seminar.description}
        </p>

        <div className="mt-3 text-sm text-gray-600 space-y-1">
          <p>📅 {seminar.date}</p>
          <p>🎤 {seminar.speakerName}</p>
        </div>

        {/* SEATS */}
        <p className={`mt-2 font-medium ${available > 0 ? "text-green-600" : "text-red-600"}`}>
          {available > 0 ? `${available} seats left` : "Full"}
        </p>

        {/* BUTTON */}
        <Link to={`/seminar/${seminar.id}`}>
          <button className="mt-4 w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition">
            View Details
          </button>
        </Link>

      </div>
    </motion.div>
  );
}

export default SeminarCard;