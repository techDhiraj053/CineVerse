import React from "react";
import { Link } from "react-router-dom";
import noImage from "/Noimage.png";

const Cards = ({ data, title }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6 px-2 sm:px-4 lg:px-6">
      {data.map((c, i) => (
        <Link
          to={`/${c.media_type || title}/details/${c.id}`}
          className="relative group transform transition duration-300 hover:scale-105"
          key={i}
        >
          <img
            className="w-full h-[40vh] object-cover shadow-[0_10px_30px_rgba(0,0,0,0.6)] rounded-md"
            src={
              c.poster_path || c.backdrop_path || c.profile_path
                ? `https://image.tmdb.org/t/p/original/${
                    c.poster_path || c.backdrop_path || c.profile_path
                  }`
                : noImage
            }
            alt=""
          />

          <div className="absolute bottom-0 left-0 w-full p-3 rounded-b-md bg-gradient-to-t from-black via-black/60 to-transparent">
            <h1 className="text-sm sm:text-base text-zinc-100 font-semibold line-clamp-2">
              {c.name || c.title || c.original_title || c.original_name}
            </h1>
          </div>

          {c.vote_average && (
            <div className="absolute top-3 right-3 rounded-full text-zinc-100 w-11 h-11 flex justify-center items-center bg-yellow-500 text-sm font-semibold shadow-md">
              {(c.vote_average * 10).toFixed()}%
            </div>
          )}
        </Link>
      ))}
    </div>
  );
};

export default Cards;
