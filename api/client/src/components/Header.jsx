import { FaSearch, FaBars, FaTimes } from "react-icons/fa";
import { Link, useNavigate, useLocation } from "react-router-dom";
import { useSelector } from "react-redux";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

export default function Header() {
  const { currentUser } = useSelector((state) => state.user);
  const [searchTerm, setSearchTerm] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();

  const handleSubmit = (e) => {
    e.preventDefault();
    const urlParams = new URLSearchParams(window.location.search);
    urlParams.set("searchTerm", searchTerm);
    const searchQuery = urlParams.toString();
    navigate(`/search?${searchQuery}`);
    setMenuOpen(false);
  };

  useEffect(() => {
    const urlParams = new URLSearchParams(location.search);
    const searchTermFromUrl = urlParams.get("searchTerm");
    if (searchTermFromUrl) setSearchTerm(searchTermFromUrl);
  }, [location.search]);

  return (
    <motion.header
      className="fixed top-0 left-0 w-full z-50 bg-blue-500/20 backdrop-blur-xl border-b border-blue-300/30 shadow-md shadow-blue-300/20"
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.6 }}
    >
      <div className="flex justify-between items-center max-w-7xl mx-auto px-4 py-5 md:px-8 flex-wrap gap-4">
        {/* ===== LOGO ===== */}
        <Link to="/" className="flex items-center gap-3 group">
          <motion.div
            className="h-20 w-20 sm:h-24 sm:w-24 rounded-full flex items-center justify-center transition-transform duration-500 group-hover:scale-110"
            whileHover={{ scale: 1.1 }}
          >
            <img
              src="/logo2.png"
              alt="NoorEstate Logo"
              className="h-18 w-18 sm:h-20 sm:w-20 object-contain rounded-full"
            />
          </motion.div>
          <h1 className="font-extrabold text-2xl sm:text-3xl md:text-4xl tracking-tight text-slate-900 drop-shadow-md">
            Noor<span className="text-blue-700">Estate</span>
          </h1>
        </Link>

        {/* ===== DESKTOP SEARCH BAR ===== */}
        <form
          onSubmit={handleSubmit}
          className="hidden sm:flex bg-blue-500/20 border border-blue-300/40 px-5 py-3 rounded-full items-center backdrop-blur-xl shadow-md hover:shadow-lg transition-all duration-300 flex-1 max-w-lg mx-4"
        >
          <input
            type="text"
            placeholder="Search properties..."
            className="bg-transparent focus:outline-none w-full text-base sm:text-lg text-slate-900 placeholder-slate-400"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
          />
          <button
            type="submit"
            className="ml-3 text-slate-900 hover:text-blue-800 transition-colors text-xl"
          >
            <FaSearch />
          </button>
        </form>

        {/* ===== NAV LINKS & PROFILE ===== */}
        <div className="flex items-center gap-4 sm:gap-8">
          {/* Hamburger for mobile */}
          <button
            className="sm:hidden text-slate-900 text-2xl"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

          {/* Desktop Links */}
          <ul className="hidden sm:flex items-center gap-5 sm:gap-8">
            <Link to="/">
              <li className="relative group text-slate-900 text-lg sm:text-xl font-semibold cursor-pointer">
                Home
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-700 group-hover:w-full transition-all duration-300"></span>
              </li>
            </Link>
            <Link to="/about">
              <li className="relative group text-slate-900 text-lg sm:text-xl font-semibold cursor-pointer">
                About
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-700 group-hover:w-full transition-all duration-300"></span>
              </li>
            </Link>
            <Link to="/search">
              <li className="relative group text-slate-900 text-lg sm:text-xl font-semibold cursor-pointer">
                Properties
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-700 group-hover:w-full transition-all duration-300"></span>
              </li>
            </Link>
            <Link to="/inspiration">
              <li className="relative group text-slate-900 text-lg sm:text-xl font-semibold cursor-pointer">
                Inspiration
                <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-700 group-hover:w-full transition-all duration-300"></span>
              </li>
            </Link>
            <Link to="/profile">
              {currentUser ? (
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  className="rounded-full h-10 w-10 object-cover border-2 border-blue-700 shadow-md hover:shadow-lg transition-all duration-300"
                  src={currentUser.avatar}
                  alt="profile"
                />
              ) : (
                <li className="relative group text-slate-900 text-lg sm:text-xl font-semibold cursor-pointer">
                  Sign in
                  <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-blue-700 group-hover:w-full transition-all duration-300"></span>
                </li>
              )}
            </Link>
          </ul>
        </div>
      </div>

      {/* ===== MOBILE MENU ===== */}
      {menuOpen && (
        <div className="sm:hidden bg-blue-500/20 backdrop-blur-xl border-t border-blue-300/40 px-4 pb-4">
          <form
            onSubmit={handleSubmit}
            className="flex items-center mb-4 bg-blue-500/20 border border-blue-300/40 px-4 py-2 rounded-full shadow-md"
          >
            <input
              type="text"
              placeholder="Search properties..."
              className="bg-transparent focus:outline-none w-full text-base text-slate-900 placeholder-slate-400"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
            <button type="submit" className="ml-2 text-slate-900 text-xl">
              <FaSearch />
            </button>
          </form>
          <ul className="flex flex-col gap-4">
            <Link to="/" onClick={() => setMenuOpen(false)}>
              <li className="text-slate-900 text-lg font-semibold">Home</li>
            </Link>
            <Link to="/about" onClick={() => setMenuOpen(false)}>
              <li className="text-slate-900 text-lg font-semibold">About</li>
            </Link>
            <Link to="/search" onClick={() => setMenuOpen(false)}>
              <li className="text-slate-900 text-lg font-semibold">Properties</li>
            </Link>
            <Link to="/inspiration" onClick={() => setMenuOpen(false)}>
              <li className="text-slate-900 text-lg font-semibold">Inspiration</li>
            </Link>
            <Link to="/profile" onClick={() => setMenuOpen(false)}>
              {currentUser ? (
                <li className="flex items-center gap-2">
                  <img
                    className="rounded-full h-10 w-10 object-cover border-2 border-blue-700"
                    src={currentUser.avatar}
                    alt="profile"
                  />
                  <span className="text-slate-900 font-semibold">Profile</span>
                </li>
              ) : (
                <li className="text-slate-900 text-lg font-semibold">Sign in</li>
              )}
            </Link>
          </ul>
        </div>
      )}
    </motion.header>
  );
}
