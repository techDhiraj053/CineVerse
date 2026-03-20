import axios from "axios";

const instance = axios.create({
  baseURL: "https://api.themoviedb.org/3/",
});

instance.interceptors.request.use((config) => {
  config.headers.Authorization = `Bearer ${import.meta.env.VITE_TMDB_TOKEN}`;
  config.headers.accept = "application/json";
  return config;
});

export default instance;
