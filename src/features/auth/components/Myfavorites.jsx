import { useContext } from "react";
import { FavoriteContext } from "../../view/hooks/useContext";

import {
  Box,
  Typography,
  Grid,
  Card,
  CardContent,
  CardMedia,
  Button
} from "@mui/material";

import DeleteIcon from "@mui/icons-material/Delete";

export const Myfavorites = () => {

  const { favorites, removeFavorite } = useContext(FavoriteContext);

  return (
    <Box sx={{ p: 4 }}>

      <Typography variant="h4" sx={{ mb: 4 }}>
        Mis Favoritos
      </Typography>

      <Typography variant="subtitle1" sx={{ mb: 2 }}>
        Total de favoritos: {favorites.length}
      </Typography>

      {favorites.length === 0 && (
        <Typography>No tienes productos favoritos</Typography>
      )}

      <Grid container spacing={3}>

        {favorites.map((item) => (

          <Grid item xs={12} sm={6} md={4} key={item.id}>

            <Card>

              <CardMedia
                component="img"
                height="200"
                image={item.imagen}
                alt={item.titulo}
              />

              <CardContent>

                <Typography variant="h6">
                  {item.titulo}
                </Typography>

                <Typography sx={{ mt: 1 }}>
                  {item.descripcion}
                </Typography>

                {item.precio && (
                  <Typography variant="h6" sx={{ mt: 2 }}>
                    {item.precio}
                  </Typography>
                )}

                <Button
                  variant="contained"
                  color="error"
                  sx={{ mt: 2 }}
                  onClick={() => removeFavorite(item.id)}
                >
                  <DeleteIcon sx={{ mr: 1 }} />
                  Quitar favorito
                </Button>

              </CardContent>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>
  );
};