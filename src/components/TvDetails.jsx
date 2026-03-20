import React, { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import { asyncloadtv, removetv } from "../store/actions/tvActions";
import {
  Link,
  Outlet,
  useLocation,
  useNavigate,
  useParams,
} from "react-router-dom";
import Loading from "./Loading";
import HorizontalCards from "./partials/HorizontalCards";

const TvDetails = () => {
  const { pathname } = useLocation();
  const navigate = useNavigate();
  const { id } = useParams();
  const { info } = useSelector((state) => state.tv);
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(asyncloadtv(id));
    return () => {
      dispatch(removetv());
    };
  }, [id]);
  return info ? (
    <div
      style={{
        background: `linear-gradient(rgba(0,0,0,.2), rgba(0,0,0,.5), rgba(0,0,0,.8)), url(https://image.tmdb.org/t/p/original/${info.detail.backdrop_path})`,
        backgroundPosition: "top",
        backgroundSize: "cover",
        backgroundRepeat: "no-repeat",
      }}
      className="relative w-full min-h-screen px-6 lg:px-10 py-6"
    >
      {/* Part-1 navigation */}
      <nav className="h-[10vh] w-full text-zinc-200 flex items-center gap-10 text-xl ">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center justify-center w-10 h-10 rounded-full 
             bg-zinc-800 hover:bg-[#6556CD] text-zinc-300 hover:text-white 
             transition duration-300 shadow-md"
        >
          <i className="ri-arrow-left-line text-lg"></i>
        </button>
        <a target="_blank" href={info.detail.homepage}>
          <i className="hover:text-[#6556CD] ri-external-link-fill"></i>
        </a>

        <a
          target="_blank"
          href={`https://www.wikidata.org/wiki/${info.externalid.wikidata_id}`}
        >
          <i className="hover:text-[#6556CD] ri-earth-fill"></i>
        </a>
        <a
          className="hover:text-[#6556CD]"
          target="_blank"
          href={`https://www.imdb.com/title/${info.externalid.imdb_id}/`}
        >
          imdb
        </a>
      </nav>

      {/* Part 2 Poster and details */}
      <div className="w-full flex flex-col md:flex-row gap-6">
        <img
          className="w-full md:w-[280px] h-auto object-cover rounded-lg shadow-lg"
          src={`https://image.tmdb.org/t/p/original/${
            info.detail.poster_path || info.detail.backdrop_path
          }`}
          alt=""
        />

        <div className="content md:ml-6 text-white">
          <h1 className="text-2xl md:text-5xl font-black">
            {info.detail.name ||
              info.detail.title ||
              info.detail.original_title ||
              info.detail.original_name}
            <small className="text-2xl font-bold text-zinc-200 ml-1">
              ({info.detail.first_air_date.split("-")[0]})
            </small>
          </h1>
          <div className="mt-3 mb-5 flex flex-wrap items-center gap-3 ">
            <span className=" rounded-full text-zinc-100 w-[7vh] h-[7vh] flex justify-center items-center bg-yellow-500 text-xl font-semibold ">
              {(info.detail.vote_average * 10).toFixed()}
              <sup>%</sup>
            </span>
            <h1 className="font-semibold text-2xl w-[60px] leading-6">
              User Score
            </h1>
            <h1>{info.detail.first_air_date}</h1>
            <h1>{info.detail.genres.map((g) => g.name).join(", ")}</h1>
            <h1>{info.detail.runtime}min</h1>
          </div>

          <h1 className="text-xl font-semibold italic text-zinc-100">
            {info.detail.tagline}
          </h1>

          <h1 className="text-2xl mb-2 ">Overview</h1>
          <p>{info.detail.overview}</p>
          <h1 className="text-2xl mb-2 mt-2 ">Movie Translated</h1>
          <p className="mb-10">{info.translations.join(", ")}</p>

          <Link
            className=" p-4 bg-[#6556CD] rounded-lg"
            to={`${pathname}/trailer`}
          >
            <i className="text-xl mr-1 ri-play-fill"></i>
            Play Trailer
          </Link>
        </div>
      </div>

      {/* Part 3 Available on Platform */}

      <div className="w-full md:w-[80%] flex flex-col gap-y-5 mt-12">
        {info.watchproviders && info.watchproviders.flatrate && (
          <div className="flex gap-x-10 items-center text-white ">
            <h1>Available on Platform</h1>
            {info.watchproviders.flatrate.map((w, i) => (
              <img
                title={w.provider_name}
                className="w-[5vh] h-[5vh] object-cover rounded-md "
                key={i}
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt=""
              />
            ))}
          </div>
        )}

        {info.watchproviders && info.watchproviders.rent && (
          <div className="flex gap-x-10 items-center text-white ">
            <h1>Available on Rent</h1>
            {info.watchproviders.rent.map((w, i) => (
              <img
                title={w.provider_name}
                className="w-[5vh] h-[5vh] object-cover rounded-md "
                key={i}
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt=""
              />
            ))}
          </div>
        )}

        {info.watchproviders && info.watchproviders.buy && (
          <div className="flex gap-x-10 items-center text-white ">
            <h1>Available to Buy</h1>
            {info.watchproviders.buy.map((w, i) => (
              <img
                title={w.provider_name}
                className="w-[5vh] h-[5vh] object-cover rounded-md "
                key={i}
                src={`https://image.tmdb.org/t/p/original/${w.logo_path}`}
                alt=""
              />
            ))}
          </div>
        )}
      </div>
      {/* Part 4 Seasons */}

      <hr className="mt-6 border-none h-[1px] bg-zinc-500" />
      <h1 className="text-3xl font-bold text-white mt-4 mb-2 ">Seasons</h1>

      <div className="w-full flex overflow-x-auto mb-3 py-3 gap-6 scroll-smooth">
        {info.detail.seasons.length > 0 ? (
          info.detail.seasons
            .filter((s) => s.poster_path)
            .map((s, i) => (
              <div key={i} className="min-w-[140px] flex-shrink-0 ">
                <img
                  className="w-full h-[200px] object-cover rounded-md shadow-lg"
                  src={`https://image.tmdb.org/t/p/original/${s.poster_path}`}
                  alt=""
                />

                <h1 className="text-sm text-zinc-200 mt-2 font-semibold line-clamp-2">
                  {s.name}
                </h1>
              </div>
            ))
        ) : (
          <h1 className="text-3xl text-white font-black mt-5 text-center ">
            Nothing To Show
          </h1>
        )}
      </div>

      {/* Part 5 Recommendations and similar stuff */}

      <hr className="mt-6 border-none h-[1px] bg-zinc-500" />
      <h1 className="text-3xl font-bold text-white mt-4 mb-2 ">
        Recommendations & Similar Stuff
      </h1>

      <HorizontalCards
        data={
          info.recommendations?.length > 0 ? info.recommendations : info.similar
        }
        mediaType="tv"
      />
      <Outlet />
    </div>
  ) : (
    <Loading />
  );
};

export default TvDetails;
