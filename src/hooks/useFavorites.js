import { useContext } from "react";
import { FavoriteContext } from "../context/FavoriteContext";

const useFavorites = () => {
  return useContext(FavoriteContext);
};

export default useFavorites;
