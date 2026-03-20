import React from "react";
import { Link } from "react-router-dom";

const Header = ({ data }) => {
  return (
    <div
      style={{
        backgroundImage: `
          linear-gradient(to top, rgba(0,0,0,0.9), rgba(0,0,0,0.6), rgba(0,0,0,0.3)),
          url(https://image.tmdb.org/t/p/original/${data.backdrop_path || data.profile_path})
        `,
        backgroundPosition: "center",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      className="w-full min-h-[60vh] sm:min-h-[70vh] flex flex-col justify-end px-4 sm:px-8 lg:px-16 py-6 text-zinc-300"
    >
      <h2 className="w-full sm:w-[80%] lg:w-[60%] text-2xl sm:text-4xl lg:text-6xl font-black leading-tight break-words">
        {data.name || data.original_title || data.original_name}
      </h2>

      <p className="w-full sm:w-[85%] lg:w-[60%] mt-3 mb-3 text-sm sm:text-base lg:text-lg">
        {data.overview?.slice(0, 150)}...
        <Link
          to={`${data.media_type}/details/${data.id}`}
          className="text-blue-400 ml-1"
        >
          more
        </Link>
      </p>

      <p className="text-sm sm:text-base">
        <i className="text-yellow-500 ri-megaphone-fill"></i>{" "}
        {data.release_date || "Stay Tuned.."}
        <i className="ml-4 text-yellow-500 ri-album-fill"></i>{" "}
        {data.media_type?.toUpperCase()}
      </p>

      <Link
        to={`${data.media_type}/details/${data.id}/trailer`}
        className="px-4 sm:px-6 py-2 sm:py-3 rounded-md text-white mt-4 bg-[#6556CD] hover:bg-[#5746c9] transition duration-300 text-sm sm:text-base w-fit"
      >
        Watch Trailer
      </Link>
    </div>
  );
};

export default Header;
