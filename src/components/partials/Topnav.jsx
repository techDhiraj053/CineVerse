import axios from "../../utils/axios";
import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import noimage from "/Noimage.png";

const Topnav = () => {
  const [query, setquery] = useState("");
  const [searches, setsearches] = useState([]);

  const GetSearches = async () => {
    if (!query.trim()) {
      setsearches([]);
      return;
    }

    try {
      const { data } = await axios.get(`/search/multi?query=${query}`);
      setsearches(data.results);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  useEffect(() => {
    GetSearches();
  }, [query]);

  return (
  <div className="relative w-full">

    {/* Search Bar Container */}
    <div className="flex items-center bg-[#27272a] rounded-lg px-4 py-3 shadow-md">

      <i className="text-xl text-zinc-400 ri-search-2-line"></i>

      <label htmlFor="topnav-search" className="sr-only">
        Search
      </label>

      <input
        id="topnav-search"
        name="topnav-search"
        type="text"
        placeholder="Search anything"
        value={query}
        onChange={(e) => setquery(e.target.value)}
        className="flex-1 mx-4 bg-transparent outline-none text-zinc-100 placeholder:text-zinc-400"
      />

      {query.length > 0 && (
        <i
          onClick={() => setquery("")}
          className="text-xl text-zinc-400 hover:text-[#6556CD] ri-close-fill cursor-pointer"
        ></i>
      )}
    </div>

    {/* Search Results */}
    {query.length > 0 && searches.length > 0 && (
      <div className="absolute left-0 top-full w-full mt-2 max-h-[50vh] overflow-auto bg-zinc-200 rounded-lg shadow-lg z-[100]">

        {searches.map((s, i) => (
          <Link
            to={`/${s.media_type}/details/${s.id}`}
            key={i}
            className="hover:text-black text-zinc-600 hover:bg-zinc-300 duration-300 font-semibold p-4 flex items-center w-full border-b border-zinc-300"
          >
            <img
              className="w-14 h-14 object-cover rounded shadow"
              src={
                s.backdrop_path || s.profile_path
                  ? `https://image.tmdb.org/t/p/original/${
                      s.backdrop_path || s.profile_path
                    }`
                  : noimage
              }
              alt=""
            />

            <span className="ml-4">
              {s.name || s.original_title || s.original_name}
            </span>
          </Link>
        ))}

      </div>
    )}
  </div>
);
};

export default Topnav;
