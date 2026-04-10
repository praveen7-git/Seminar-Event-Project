import { useState } from "react";
import { motion } from "framer-motion";

function CreateSeminar() {
  const [data, setData] = useState({
    title: "",
    description: "",
    category: "",
    speakerName: "",
    guestName: "",
    date: "",
    startTime: "",
    endTime: "",
    venue: "",
    location: "",
    capacity: "",
    price: "",
    organizer: "",
    contactEmail: "",
  });

  const handleChange = (e) => {
    setData({ ...data, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Seminar Created:", data);
    alert("Seminar Created Successfully ✅");
  };

  return (
    <div className="max-w-4xl mx-auto">

      {/* 🎯 Heading */}
      <h1 className="text-3xl font-bold mb-6 text-center">
        Create New Seminar 🎓
      </h1>

      {/* 📄 Form */}
      <motion.form
        onSubmit={handleSubmit}
        className="bg-white p-6 rounded-2xl shadow space-y-6"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
      >

        {/* 🏷️ Basic Info */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Basic Information</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" name="title" placeholder="Seminar Title" onChange={handleChange} required />
            <input className="input" name="category" placeholder="Category (Tech/Business)" onChange={handleChange} />
          </div>
          <textarea className="input mt-4" name="description" placeholder="Description" onChange={handleChange}></textarea>
        </div>

        {/* 👤 Speaker */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Speaker Details</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" name="speakerName" placeholder="Main Speaker" onChange={handleChange} />
            <input className="input" name="guestName" placeholder="Guest (optional)" onChange={handleChange} />
          </div>
        </div>

        {/* 🕒 Timing */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Schedule</h2>
          <div className="grid md:grid-cols-3 gap-4">
            <input type="date" className="input" name="date" onChange={handleChange} />
            <input type="time" className="input" name="startTime" onChange={handleChange} />
            <input type="time" className="input" name="endTime" onChange={handleChange} />
          </div>
        </div>

        {/* 📍 Location */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Location</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" name="venue" placeholder="Venue Name" onChange={handleChange} />
            <input className="input" name="location" placeholder="Address / City" onChange={handleChange} />
          </div>
        </div>

        {/* 👥 Capacity */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Capacity & Pricing</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input type="number" className="input" name="capacity" placeholder="Max Seats" onChange={handleChange} />
            <input type="number" className="input" name="price" placeholder="Price (0 for free)" onChange={handleChange} />
          </div>
        </div>

        {/* 📞 Organizer */}
        <div>
          <h2 className="text-xl font-semibold mb-3">Organizer Info</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <input className="input" name="organizer" placeholder="Organizer Name" onChange={handleChange} />
            <input type="email" className="input" name="contactEmail" placeholder="Contact Email" onChange={handleChange} />
          </div>
        </div>

        {/* 🚀 Submit */}
        <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 rounded-xl text-lg font-semibold hover:scale-105 transition">
          Create Seminar
        </button>

      </motion.form>
    </div>
  );
}

export default CreateSeminar;