import axios from "../utils/axios";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import Topnav from "./partials/Topnav";
import Dropdown from "./partials/Dropdown";
import Cards from "./partials/Cards";

const Tvshows = () => {
  const navigate = useNavigate();
  const [category, setcategory] = useState("airing_today");
  const [tv, settv] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  document.title = "CineVerse | Tv Shows " + category.toUpperCase();

  const GetTv = async () => {
    try {
      const { data } = await axios.get(`/tv/${category}?page=${page}`);
      if (data.results.length > 0) {
        settv((prevState) => [...prevState, ...data.results]);
        setpage(page + 1);
      } else {
        sethasMore(false);
      }

      // settv(data.results);
    } catch (error) {
      console.log("Error:", error);
    }
  };

  const refreshHandler = async () => {
    if (tv.length === 0) {
      GetTv();
    } else {
      setpage(1);
      settv([]);
      GetTv();
    }
  };

  useEffect(() => {
    refreshHandler();
  }, [category]);

  return tv.length ? (
    <div className="min-h-screen px-6 lg:px-10 pt-6 lg:pt-10">
      <div className="flex flex-col gap-6 mb-6">

  {/* Row 1: Title + Category */}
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
        Tv Shows
        <small className="ml-2 text-sm text-zinc-500">
          ({category})
        </small>
      </h1>
    </div>

    <Dropdown
      title="Category"
      options={["on_the_air", "popular", "top_rated", "airing_today"]}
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

      <InfiniteScroll
        dataLength={tv.length}
        next={GetTv}
        hasMore={hasMore}
        loader={<h1>Loading...</h1>}
      >
        <Cards data={tv} title="tv" />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
};

export default Tvshows;
