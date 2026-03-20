import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import Topnav from "./partials/Topnav";
import Dropdown from "./partials/Dropdown";
import axios from "../utils/axios";
import Cards from "./partials/Cards";
import Loading from "../components/Loading";
import InfiniteScroll from "react-infinite-scroll-component";

const Trending = () => {
  const navigate = useNavigate();
  const [category, setcategory] = useState("all");
  const [duration, setduration] = useState("day");
  const [trending, settrending] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);
  document.title = "CineVerse | Trending " + category.toUpperCase();

  const GetTrending = async () => {
    try {
      const { data } = await axios.get(
        `/trending/${category}/${duration}?page=${page}`,
      );
      if (data.results.length > 0) {
        settrending((prevState) => [...prevState, ...data.results]);
        setpage(page + 1);
      } else {
        sethasMore(false);
      }

      // settrending(data.results);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const refreshHandler = async () => {
    if (trending.length === 0) {
      GetTrending();
    } else {
      setpage(1);
      settrending([]);
      GetTrending();
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category, duration]);

  return trending.length ? (
    <div className="w-full min-h-screen">
      <div className="w-full px-8 py-6 flex flex-col gap-6">
        {/* Row 1: Title + Filters */}
        <div className="flex flex-wrap items-center justify-between gap-6">

  {/* Back + Title */}
  <div className="flex items-center gap-3">
    <button
    onClick={() => navigate(-1)}
    className="flex items-center justify-center w-10 h-10 rounded-full 
               bg-zinc-800 hover:bg-[#6556CD] text-zinc-300 hover:text-white 
               transition duration-300 shadow-md"
  >
    <i className="ri-arrow-left-line text-lg"></i>
  </button>
    <h1 className="text-2xl font-semibold text-zinc-300">
      Trending
    </h1>
  </div>

  {/* Filters */}
  <div className="flex items-center gap-6 shrink-0">
    <Dropdown
      title="Category"
      options={["all", "movie", "tv"]}
      func={(e) => setcategory(e.target.value)}
    />
    <Dropdown
      title="Duration"
      options={["day", "week"]}
      func={(e) => setduration(e.target.value)}
    />
  </div>

</div>

        {/* Row 2: Centered Search */}
        <div className="flex justify-center">
          <div className="w-full max-w-xl">
            <Topnav />
          </div>
        </div>
      </div>

      <InfiniteScroll
        dataLength={trending.length}
        next={GetTrending}
        hasMore={hasMore}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={trending} title={category} />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
};

export default Trending;
