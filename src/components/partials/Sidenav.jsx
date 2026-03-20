import React from "react";
import { Link } from "react-router-dom";

const Sidenav = ({ menuOpen, setMenuOpen }) => {
  return (
    <div
      className={`
        fixed top-0 left-0 z-50 h-full w-[75%] sm:w-[60%]
        bg-[#1F1E24] border-r border-zinc-800
        transform transition-transform duration-300
        ${menuOpen ? "translate-x-0" : "-translate-x-full"}
        lg:fixed lg:translate-x-0 lg:w-[18%]
      `}
    >
      {/* Mobile Header */}
      <div className="flex justify-between items-center p-4 lg:hidden">
        {/* Clickable Logo */}
        <Link
          to="/"
          onClick={() => setMenuOpen(false)}
          className="text-xl text-white font-bold hover:text-[#6556CD] transition duration-300"
        >
          <i className="text-[#6556CD] ri-tv-fill mr-2"></i>
          CineVerse
        </Link>

        <button
          onClick={() => setMenuOpen(false)}
          className="text-white text-xl"
        >
          ✕
        </button>
      </div>

      {/* Desktop Logo */}
      <div className="hidden lg:block p-4">
        <Link
          to="/"
          className="text-2xl text-white font-bold hover:text-[#6556CD] transition duration-300"
        >
          <i className="text-[#6556CD] ri-tv-fill mr-2"></i>
          CineVerse
        </Link>
      </div>

      <nav className="flex flex-col text-zinc-400 text-xl gap-6 p-4">
        <h1 className="text-white font-semibold text-xl mt-4 mb-3">
          New Feeds
        </h1>

        <Link
          to="/trending"
          className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-4"
        >
          <i className="ri-fire-fill mr-2"></i> Trending
        </Link>

        <Link
          to="/popular"
          className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-4"
        >
          <i className="ri-bard-fill mr-2"></i> Popular
        </Link>

        <Link
          to="/movie"
          className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-4"
        >
          <i className="ri-movie-2-fill mr-2"></i> Movies
        </Link>

        <Link
          to="/tv"
          className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-4"
        >
          <i className="ri-tv-2-fill mr-2"></i> Tv Shows
        </Link>

        <Link
          to="/person"
          className="hover:bg-[#6556CD] hover:text-white rounded-lg duration-300 p-4"
        >
          <i className="ri-team-fill mr-2"></i> People
        </Link>
      </nav>
    </div>
  );
};

export default Sidenav;
