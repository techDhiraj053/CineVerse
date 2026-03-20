import axios from "../utils/axios";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import Topnav from "./partials/Topnav";
import Dropdown from "./partials/Dropdown";
import Cards from "./partials/Cards";

const Movie = () => {
  const navigate = useNavigate();
  const [category, setcategory] = useState("now_playing");
  const [movie, setmovie] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  document.title = "CineVerse | Movies " + category.toUpperCase();

  const GetMovie = async () => {
    try {
      const { data } = await axios.get(`/movie/${category}?page=${page}`);
      if (data.results.length > 0) {
        setmovie((prev) => [...prev, ...data.results]);
        setpage((prev) => prev + 1);
      } else {
        sethasMore(false);
      }
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const refreshHandler = () => {
    setpage(1);
    setmovie([]);
    sethasMore(true);
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  useEffect(() => {
    GetMovie();
  }, [page]);

  return movie.length ? (
    <div className="min-h-screen px-6 lg:px-10 pt-6 lg:pt-10">
      {/* Header Section */}
      <div className="flex flex-col gap-6 mb-6">
        {/* Row 1: Title + Dropdown */}
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <button
    onClick={() => navigate(-1)}
    className="flex items-center justify-center w-10 h-10 rounded-full 
               bg-zinc-800 hover:bg-[#6556CD] text-zinc-300 hover:text-white 
               transition duration-300 shadow-md"
  >
    <i className="ri-arrow-left-line text-lg"></i>
  </button>

            <h1 className="text-2xl text-zinc-300 font-semibold">
              Movies
              <small className="ml-2 text-sm text-zinc-500">({category})</small>
            </h1>
          </div>

          <Dropdown
            title="Category"
            options={["popular", "top_rated", "upcoming", "now_playing"]}
            func={(e) => setcategory(e.target.value)}
          />
        </div>

        {/* Row 2: Centered Search */}
        <div className="flex justify-center">
          <div className="w-full max-w-2xl">
            <Topnav />
          </div>
        </div>
      </div>

      {/* Cards Section */}
      <InfiniteScroll
        dataLength={movie.length}
        next={GetMovie}
        hasMore={hasMore}
        loader={<h1 className="text-center text-zinc-400">Loading...</h1>}
      >
        <Cards data={movie} title="movie" />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
};

export default Movie;
