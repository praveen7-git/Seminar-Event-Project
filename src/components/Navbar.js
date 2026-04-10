import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const location = useLocation();

  const navItems = [
    { name: "Home", path: "/" },
    { name: "My Events", path: "/my" },
    { name: "Admin", path: "/admin" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white/80 backdrop-blur-lg border-b shadow-sm">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">

        {/* 🔷 LOGO */}
        <h1 className="text-xl font-bold text-indigo-600">
          SeminarHub
        </h1>

        {/* 🔗 LINKS */}
        <div className="flex gap-8">
          {navItems.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`relative text-sm font-medium transition ${
                location.pathname === item.path
                  ? "text-indigo-600"
                  : "text-gray-600 hover:text-indigo-600"
              }`}
            >
              {item.name}

              {/* underline animation */}
              <span
                className={`absolute left-0 -bottom-1 h-[2px] bg-indigo-600 transition-all duration-300 ${
                  location.pathname === item.path
                    ? "w-full"
                    : "w-0"
                }`}
              ></span>
            </Link>
          ))}
        </div>

      </div>
    </nav>
  );
}

export default Navbar;