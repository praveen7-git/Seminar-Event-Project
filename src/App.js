import React from "react";
import { BrowserRouter, Routes, Route, useLocation, useNavigate } from "react-router-dom";

import Sidebar from "./components/sidebar";
import Home from "./pages/Home";
import SeminarDetails from "./pages/SeminarDetails";
import CreateSeminar from "./pages/CreateSeminar";
import MyRegistrations from "./pages/MyRegistrations";
import AdminDashboard from "./pages/AdminDashboard";
import ResumeUpload from "./pages/ResumeUpload";



function Layout() {
  const location = useLocation();
  const navigate = useNavigate();

  return (
    <div className="flex bg-gray-100 min-h-screen">

      {/* Sidebar */}
      <Sidebar />

      {/* Main */}
      <div className="flex-1 ml-64 flex flex-col">

        {/* 🔥 CLEAN TOPBAR (NO TITLE) */}
        <div className="h-16 bg-white border-b flex items-center justify-end px-6 gap-4 shadow-sm">

          {/* Back button (only for inner pages) */}
          {location.pathname !== "/" && (
            <button
              onClick={() => navigate(-1)}
              className="mr-auto text-sm text-gray-500 hover:text-black"
            >
              ← Back
            </button>
          )}

          {/* Search only on Home */}
          {location.pathname === "/" && (
            <input
              type="text"
              placeholder="Search seminars..."
              className="border px-3 py-1.5 rounded-md text-sm focus:ring-2 focus:ring-indigo-500"
            />
          )}

          {/* Create button only on Home */}
          {location.pathname === "/" && (
            <button
              onClick={() => navigate("/create")}
              className="bg-indigo-600 text-white px-4 py-2 rounded-md text-sm"
            >
              + Create
            </button>
          )}

          {/* Profile */}
          <div className="w-8 h-8 bg-indigo-600 text-white flex items-center justify-center rounded-full">
            P
          </div>

        </div>

        {/* Pages */}
        <div className="p-6">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/seminar/:id" element={<SeminarDetails />} />
            <Route path="/create" element={<CreateSeminar />} />
            <Route path="/my" element={<MyRegistrations />} />
            <Route path="/admin" element={<AdminDashboard />} />
            <Route path="/resume" element={<ResumeUpload />} />
          </Routes>
        </div>

      </div>
    </div>
  );
}

function App() {
  return (
    <BrowserRouter>
      <Layout />
    </BrowserRouter>
  );
}

export default App;