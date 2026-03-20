import axios from "../utils/axios";
import { useEffect, useState } from "react";
import InfiniteScroll from "react-infinite-scroll-component";
import { useNavigate } from "react-router-dom";
import Loading from "./Loading";
import Topnav from "./partials/Topnav";
import Cards from "./partials/Cards";

const People = () => {
  const navigate = useNavigate();
  const [category] = useState("popular");
  const [person, setperson] = useState([]);
  const [page, setpage] = useState(1);
  const [hasMore, sethasMore] = useState(true);

  document.title = "CineVerse | People";

  const GetPerson = async () => {
    try {
      const { data } = await axios.get(`/person/${category}?page=${page}`);
      if (data.results.length > 0) {
        setperson((prev) => [...prev, ...data.results]);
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
    setperson([]);
    sethasMore(true);
  };

  useEffect(() => {
    refreshHandler();
  }, []);

  useEffect(() => {
    GetPerson();
  }, [page]);

  return person.length ? (
    <div className="min-h-screen px-6 lg:px-10 pt-6 lg:pt-10">
      {/* Header Section */}
      <div className="flex flex-col gap-6 mb-6">
        {/* Row 1: Title */}
        <div className="flex items-center gap-3">
          <button
            onClick={() => navigate(-1)}
            className="flex items-center justify-center w-10 h-10 rounded-full 
               bg-zinc-800 hover:bg-[#6556CD] text-zinc-300 hover:text-white 
               transition duration-300 shadow-md"
          >
            <i className="ri-arrow-left-line text-lg"></i>
          </button>

          <h1 className="text-2xl text-zinc-300 font-semibold">People</h1>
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
        dataLength={person.length}
        next={GetPerson}
        hasMore={hasMore}
        loader={<h1 className="text-center text-zinc-400">Loading...</h1>}
      >
        <Cards data={person} title="person" />
      </InfiniteScroll>
    </div>
  ) : (
    <Loading />
  );
};

export default People;
