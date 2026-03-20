import React from "react";
import { useSelector } from "react-redux";
import { Link, useLocation, useNavigate } from "react-router-dom";
import ReactPlayer from "react-player";
import NotFound from "../Notfound";

const Trailer = () => {
  const navigate = useNavigate();
  const { pathname } = useLocation();
  const category = pathname.includes("movie") ? "movie" : "tv";

  const ytvideo = useSelector((state) => state[category].info.videos);

  return (
    <div className="fixed z-[100] top-0 left-0 w-full h-full flex items-center justify-center  px-4 bg-[rgba(0,0,0,.9)]">
      <button
        onClick={() => navigate(-1)}
        className="absolute top-6 left-6 flex items-center justify-center w-12 h-12 rounded-full 
bg-zinc-800 hover:bg-[#6556CD] text-zinc-300 hover:text-white transition duration-300 shadow-md"
      >
        <i className="ri-arrow-left-line text-xl"></i>
      </button>
      {ytvideo ? (
        <div className="w-[95%] lg:mt-20 md:w-[80%] lg:w-[70%] aspect-video">
          <ReactPlayer
            controls
            src={`https://www.youtube.com/watch?v=${ytvideo.key}`}
            width="100%"
            height="90%"
          />
        </div>
      ) : (
        <NotFound />
      )}
    </div>
  );
};

export default Trailer;
