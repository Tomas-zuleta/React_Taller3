import * as React from 'react'
import { useContext } from "react";
import { FavoriteContext } from "../../view/hooks/useContext";
import { CartContext } from "../../view/hooks/useCart";

import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded';
import AddShoppingCartIcon from '@mui/icons-material/AddShoppingCart';
import { Card, CardContent, CardActions, Typography, Box, Button } from '@mui/material'

const articulosIniciales = [
  { id: 1, titulo: "anillo de oro", precio: "1.500.000 COP", imagen: "/public/img/images.webp", stock: 5 },
  { id: 2, titulo: "collar de diamantes", precio: "2.000.000 COP", imagen: "/public/img/collardiamantes.webp", stock: 4 },
  { id: 3, titulo: "collar de mujer", precio: "18.000.000 COP", imagen: "/public/img/cadena-m.webp", stock: 3 },
  { id: 4, titulo: "Anillo diamantes negros", precio: "160.000.000 COP", imagen: "/public/img/black.webp", stock: 2 },
  { id: 5, titulo: "collar oro pendinte", precio: "300.000.000 COP", imagen: "/public/img/yellow.webp", stock: 1 },
]

export const Article = () => {

  const [articulos, setArticulos] = React.useState(articulosIniciales)

  // usar el contexto de favoritos
  const { addFavorite } = useContext(FavoriteContext);
  // contexto de carrito
  const { addToCart } = useContext(CartContext);

  const agregarFavorito = (item) => {

    if (item.stock > 0) {

      // agregar al contexto
      addFavorite(item);

      // disminuir stock
      const nuevosArticulos = articulos.map((art) =>
        art.id === item.id
          ? { ...art, stock: art.stock - 1 }
          : art
      );

      setArticulos(nuevosArticulos);
    }
  }

  const agregarCarrito = (item) => {
    if (item.stock > 0) {
      addToCart(item);

      const nuevosArticulos = articulos.map((art) =>
        art.id === item.id
          ? { ...art, stock: art.stock - 1 }
          : art
      );

      setArticulos(nuevosArticulos);
    }
  }

  return (
    <Box component="main" sx={{
      minHeight: "100vh",
      width: "100%",
      display: "flex",
      flexDirection: "column",
      fontFamily: "'Poppins', sans-serif",
      mt: "120px"
    }}>

      <Box sx={{
        mx: 3, my: 2,
        display: "flex",
        flexWrap: "wrap",
        gap: 2,
        justifyContent: "space-around",
      }}>

        {articulos.map((item) => (
          <Card key={item.id} variant='outlined' sx={{
            minHeight: { xs: 260, sm: 300, md: 340, lg: 380 },
            width: { xs: "100%", sm: "45%", md: "22%", lg: "18%" },
            display: "flex",
            flexDirection: "column",
            borderRadius: "20px",
            boxShadow: "2px 4px 8px rgba(0,0,0,0.3)"
          }}>

            {/* Imagen */}
            <Box sx={{ width: "100%", height: 200, overflow: "hidden" }}>
              <img
                src={item.imagen}
                alt={item.titulo}
                style={{ width: "100%", height: "100%", objectFit: "cover" }}
              />
            </Box>

            <CardContent>

              {/* titulo y stock */}
              <Box sx={{ display: "flex", justifyContent: "space-between", mb: 1 }}>
                <Typography sx={{ fontSize: 14, fontWeight: 600 }}>
                  {item.titulo}
                </Typography>

                <Box sx={{
                  px: 0.7, py: 0.3,
                  borderRadius: "8px",
                  border: "2px solid #007542",
                  display: "flex",
                  alignItems: "center"
                }}>
                  <Typography sx={{ fontSize: 12, color: "#007542" }}>
                    Stock: {item.stock}
                  </Typography>
                </Box>
              </Box>

              <Typography sx={{ color: "#424242", fontSize: "0.85rem" }}>
                En estilo figura
              </Typography>

              <Typography sx={{ fontWeight: 700, mt: 0.5 }}>
                {item.precio}
              </Typography>

              <CardActions sx={{ px: 0, mt: 1 }}>

                <Button
                  variant="contained"
                  sx={buttonStyle}
                  disabled={item.stock === 0}
                  onClick={() => agregarCarrito(item)}
                  aria-label="Comprar producto"
                >
                  <AddShoppingCartIcon sx={{ color: "white", fontSize: "1rem", mr: 0.5 }} />
                  Comprar
                </Button>

                <Button
                  variant="contained"
                  sx={buttonFStyle}
                  disabled={item.stock === 0}
                  onClick={() => agregarFavorito(item)}
                  aria-label="Agregar a favoritos"
                >
                  <BookmarkAddedIcon sx={{ color: "white", fontSize: "1rem", mr: 0.5 }} />
                  Favoritos
                </Button>

              </CardActions>

            </CardContent>

          </Card>
        ))}

      </Box>

    </Box>
  )
}

const buttonStyle = {
  backgroundColor: "#1255a0", // darker blue for better contrast
  color: "white",
  borderRadius: "10px",
  mx: 0.5,
  '&:hover': { backgroundColor: "#0e3d7a" }
}

const buttonFStyle = {
  backgroundColor: "#000000",
  color: "white",
  borderRadius: "10px",
  mx: 0.5,
  '&:hover': { backgroundColor: "#000000" }
}