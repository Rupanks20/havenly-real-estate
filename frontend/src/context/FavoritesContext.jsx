import React, { createContext, useContext, useEffect, useState, useCallback } from "react";
import api from "../api/axios.js";
import { useAuth } from "./AuthContext.jsx";

const FavoritesContext = createContext(null);

export const FavoritesProvider = ({ children }) => {
  const { user } = useAuth();
  const [favorites, setFavorites] = useState([]);

  const refresh = useCallback(async () => {
    if (!user) {
      setFavorites([]);
      return;
    }
    try {
      const { data } = await api.get("/favorites");
      setFavorites(data);
    } catch {
      setFavorites([]);
    }
  }, [user]);

  useEffect(() => {
    refresh();
  }, [refresh]);

  const isFavorite = (propertyId) =>
    favorites.some((f) => f.property && f.property._id === propertyId);

  const toggleFavorite = async (propertyId) => {
    if (!user) return { success: false, message: "Please log in first" };
    try {
      if (isFavorite(propertyId)) {
        await api.delete(`/favorites/${propertyId}`);
      } else {
        await api.post(`/favorites/${propertyId}`);
      }
      await refresh();
      return { success: true };
    } catch (err) {
      return { success: false, message: err.response?.data?.message || "Failed" };
    }
  };

  return (
    <FavoritesContext.Provider value={{ favorites, isFavorite, toggleFavorite, refresh }}>
      {children}
    </FavoritesContext.Provider>
  );
};

export const useFavorites = () => useContext(FavoritesContext);
