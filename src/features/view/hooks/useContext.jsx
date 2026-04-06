import React, { createContext, useContext, useState } from "react";
import { Container, Paper, Typography, Button } from "@mui/material";

// Crear contexto
export const FavoriteContext = createContext();

// Componente que consume el contexto
const FavoriteContent = () => {

  const { favorites, addFavorite, removeFavorite } = useContext(FavoriteContext);

  const product = {
    id: 1,
    name: "Producto de prueba"
  };

  return (
    <Paper
      elevation={4}
      sx={{
        mt: 4,
        p: 3,
        textAlign: "center",
        borderRadius: 2,
      }}
    >
      <Typography variant="h5" gutterBottom>
        Favoritos
      </Typography>

      <Typography variant="h6">
        Cantidad de favoritos: {favorites.length}
      </Typography>

      <Button
        variant="contained"
        sx={{ mt: 2, mr: 2 }}
        onClick={() => addFavorite(product)}
      >
        Agregar a favoritos
      </Button>

      <Button
        variant="outlined"
        sx={{ mt: 2 }}
        onClick={() => removeFavorite(product.id)}
      >
        Eliminar favorito
      </Button>

    </Paper>
  );
};

// Provider
export const UseContextSimple = ({ children }) => {

  const [favorites, setFavorites] = useState([]);

  const addFavorite = (product) => {

    const exist = favorites.find(item => item.id === product.id);

    if (!exist) {
      setFavorites([...favorites, product]);
    }
  };

  const removeFavorite = (id) => {
    setFavorites(favorites.filter(item => item.id !== id));
  };

  return (
    <FavoriteContext.Provider value={{
      favorites,
      addFavorite,
      removeFavorite
    }}>
      {children}
    </FavoriteContext.Provider>
  );
};