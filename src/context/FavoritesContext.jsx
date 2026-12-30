import { createContext, useContext, useEffect, useState } from "react";

const FavoritesContext = createContext(null);

const STORAGE_KEY = "cambodiaJourneyFavorites";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState(() => {
    try {
      const savedFavorites = localStorage.getItem(STORAGE_KEY);
      return savedFavorites ? JSON.parse(savedFavorites) : [];
    } catch {
      return [];
    }
  });

  // Save favorites whenever they change
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(favorites));
  }, [favorites]);

  // Add or remove a favorite
  const toggleFavorite = (item) => {
    setFavorites((currentFavorites) => {
      const exists = currentFavorites.some(
        (favorite) =>
          favorite.type === item.type &&
          String(favorite.id) === String(item.id),
      );

      if (exists) {
        return currentFavorites.filter(
          (favorite) =>
            !(
              favorite.type === item.type &&
              String(favorite.id) === String(item.id)
            ),
        );
      }

      return [
        ...currentFavorites,
        {
          id: item.id,
          type: item.type,
          savedAt: new Date().toISOString(),
        },
      ];
    });
  };

  // Check whether an item is saved
  const isFavorite = (id, type) => {
    return favorites.some(
      (favorite) =>
        favorite.type === type && String(favorite.id) === String(id),
    );
  };

  // Remove a favorite
  const removeFavorite = (id, type) => {
    setFavorites((currentFavorites) =>
      currentFavorites.filter(
        (favorite) =>
          !(favorite.type === type && String(favorite.id) === String(id)),
      ),
    );
  };

  const value = {
    favorites,
    toggleFavorite,
    isFavorite,
    removeFavorite,
  };

  return (
    <FavoritesContext.Provider value={value}>
      {children}
    </FavoritesContext.Provider>
  );
}

export function useFavorites() {
  const context = useContext(FavoritesContext);

  if (!context) {
    throw new Error("useFavorites must be used inside FavoritesProvider");
  }

  return context;
}
