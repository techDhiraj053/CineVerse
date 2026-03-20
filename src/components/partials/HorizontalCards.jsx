import React from "react";
import { Link } from "react-router-dom";
import noImage from "/Noimage.png";

const HorizontalCards = ({ data, mediaType }) => {
  return (
    <div className="w-full flex overflow-x-auto horizontal-scroll overflow-y-hidden  mb-6 px-4 sm:px-6 gap-4 scroll-smooth snap-x snap-mandatory scroll-px-6 touch-pan-x">
      {data.length > 0 ? (
        data.map((d, i) => (
          <Link
            to={`/${d.media_type ?? mediaType}/details/${d.id}`}
            key={i}
            className="group snap-center min-w-[70%] sm:min-w-[45%] md:min-w-[30%] lg:min-w-[18%] bg-zinc-900 rounded-lg overflow-hidden flex flex-col transform-gpu transition-all duration-300 hover:scale-105 hover:-translate-y-1 hover:shadow-[0_15px_40px_rgba(0,0,0,0.7)]"
          >
            <img
              className="w-full aspect-[16/9] object-cover transition duration-500 group-hover:scale-110"
              src={
                d.backdrop_path || d.poster_path
                  ? `https://image.tmdb.org/t/p/original/${
                      d.backdrop_path || d.poster_path
                    }`
                  : noImage
              }
              alt=""
            />

            <div className="p-3 flex-1 flex flex-col justify-between">
              <h2 className="text-base sm:text-lg font-semibold text-zinc-100 line-clamp-1">
                {d.name || d.original_title || d.original_name}
              </h2>

              <p className="text-xs sm:text-sm text-zinc-300 line-clamp-2">
                {d.overview?.slice(0, 60)}...
                <span className="text-zinc-500">more</span>
              </p>
            </div>
          </Link>
        ))
      ) : (
        <h1 className="text-3xl text-white font-black mt-5 text-center ">
          Nothing To Show
        </h1>
      )}
    </div>
  );
};

export default HorizontalCards;
