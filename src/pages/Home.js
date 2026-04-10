import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import seminars from "../data/seminars";
import SeminarCard from "../components/SeminarCard";
import { motion } from "framer-motion";
import axios from "axios";
import mammoth from "mammoth";

function Home() {
  const navigate = useNavigate();
  const [featured, setFeatured] = useState(null);

  // 🤖 AI STATES
  const [text, setText] = useState("");
  const [result, setResult] = useState("");
  const [loading, setLoading] = useState(false);
  const [fileName, setFileName] = useState("");

  useEffect(() => {
    setFeatured(seminars[0]);
  }, []);

  // 📄 FILE HANDLER
  const handleFile = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setFileName(file.name);

    // TXT
    if (file.type === "text/plain") {
      const reader = new FileReader();
      reader.onload = () => setText(reader.result);
      reader.readAsText(file);
    }

    // DOCX
    else if (
      file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ) {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      setText(result.value);
    }

    // PDF
    else if (file.type === "application/pdf") {
      alert("PDF extraction handled in backend");
    } else {
      alert("Unsupported file type");
    }
  };

  // 🤖 CHECK FUNCTION
  const checkResume = async () => {
    if (!text.trim()) {
      alert("Please enter text or upload a file");
      return;
    }

    try {
      setLoading(true);

      const res = await axios.post("http://localhost:8080/api/process", {
        resumeText: text,
      });

      setResult(res.data.result);
    } catch (err) {
      alert("Backend not connected");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-12">

      {/* 🔥 HERO */}
      <div className="relative h-[350px] rounded-xl overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1515168833906-d2a3b82b302a"
          className="w-full h-full object-cover"
          alt="hero"
        />

        <div className="absolute inset-0 bg-black/60 flex flex-col justify-center px-10 text-white">
          <h1 className="text-4xl font-bold">
            Explore Top Seminars 🎤
          </h1>

          <div className="mt-5 flex gap-4">
            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/")}
              className="bg-indigo-600 px-6 py-2 rounded-lg"
            >
              Explore
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.05 }}
              onClick={() => navigate("/create")}
              className="border px-6 py-2 rounded-lg"
            >
              Create Event
            </motion.button>
          </div>
        </div>
      </div>

      {/* 🔥 FEATURED */}
      {featured && (
        <div className="max-w-6xl mx-auto -mt-10 px-6">
          <div className="bg-white rounded-xl shadow-md p-6 flex items-center justify-between">
            <div>
              <p className="text-sm text-gray-500 mb-1">
                Featured Seminar
              </p>

              <h3 className="text-lg font-bold text-gray-900">
                {featured.title}
              </h3>

              <p className="text-sm text-gray-500 mt-1">
                📅 {new Date(featured.date).toDateString()}
              </p>
            </div>

            <button
              onClick={() => navigate(`/seminar/${featured.id}`)}
              className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
            >
              Register
            </button>
          </div>
        </div>
      )}

      {/* 🤖 AI RESUME CHECKER */}
      <div className="max-w-5xl mx-auto px-6">
        <div className="bg-white shadow-lg rounded-xl p-6 border">

          <h2 className="text-xl font-bold text-gray-800 mb-3">
            🤖 AI Checker
          </h2>

          <p className="text-sm text-gray-500 mb-3">
            Paste resume OR upload a file
          </p>

          {/* TEXT INPUT */}
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Example: Java, Spring Boot, 2 years experience..."
            className="w-full h-28 border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-indigo-400"
          />

          {/* CUSTOM FILE BUTTON */}
          <div className="mt-3">
            <label className="cursor-pointer inline-block bg-gray-100 border px-4 py-2 rounded-lg hover:bg-gray-200">
              📄 Choose Resume
              <input
                type="file"
                onChange={handleFile}
                className="hidden"
              />
            </label>

            {/* FILE NAME */}
            {fileName && (
              <p className="text-sm text-gray-500 mt-2">
                Selected: {fileName}
              </p>
            )}
          </div>

          {/* BUTTON */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            onClick={checkResume}
            className="mt-4 bg-indigo-600 text-white px-6 py-2 rounded-lg"
          >
            {loading ? "Checking..." : "Check Result"}
          </motion.button>

          {/* RESULT */}
          {result && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className={`mt-4 text-lg font-semibold ${
                result === "SELECTED"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              Result: {result}
            </motion.div>
          )}

        </div>
      </div>

      {/* 📅 SEMINARS */}
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-semibold mb-6 text-gray-800">
          All Seminars
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {seminars.map((s) => (
            <SeminarCard key={s.id} seminar={s} />
          ))}
        </div>
      </div>

      {/* 🚀 CTA */}
      <div className="max-w-5xl mx-auto px-6 pb-10">
        <div className="bg-indigo-600 text-white p-8 rounded-xl text-center">
          <h2 className="text-2xl font-bold">
            Ready to host your own seminar?
          </h2>

          <button
            onClick={() => navigate("/create")}
            className="mt-4 bg-white text-indigo-600 px-6 py-2 rounded-lg"
          >
            Get Started
          </button>
        </div>
      </div>

    </div>
  );
}

export default Home;