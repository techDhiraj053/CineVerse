export { removemovie } from "../reducers/movieSlice";
import axios from "../../utils/axios";
import { loadmovie } from "../reducers/movieSlice";

export const asyncloadmovie = (id) =>  async(dispatch, getstate) => {
  try {
    const detail = await axios.get(`/movie/${id}`);
    const externalid = await axios.get(`/movie/${id}/external_ids`);
    const recommendation = await axios.get(`/movie/${id}/recommendations`);
    const similar = await axios.get(`/movie/${id}/similar`);
    const videos = await axios.get(`/movie/${id}/videos`);
    const translations = await axios.get(`/movie/${id}/translations`);
    const watchproviders = await axios.get(`/movie/${id}/watch/providers`);
    let theultimatedetails = {
        detail:detail.data,
        externalid:externalid.data,
        recommendation:recommendation.data.results,
        similar:similar.data.results,
        translations:translations.data.translations.map((t)=>t.name),
        videos:videos.data.results.find(m=>m.type === "Trailer"),
        watchproviders:watchproviders.data.results.IN,
    }
    dispatch(loadmovie(theultimatedetails))
    
    
  } catch(error) {
    console.log(error);
    
  }
};
