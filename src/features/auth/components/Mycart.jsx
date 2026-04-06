import { useContext } from "react";
import { CartContext } from "../../view/hooks/useCart";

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

const Mycart = () => {
  const { cart, removeFromCart } = useContext(CartContext);

  return (
    <Box sx={{ p: 4 }}>
      <Typography variant="h4" sx={{ mb: 4 }}>
        Mi Carrito
      </Typography>

      <Typography variant="subtitle1" sx={{ mb: 2 }}>
        Total de artículos: {cart.reduce((sum, item) => sum + (item.quantity || 1), 0)}
      </Typography>

      {cart.length === 0 && (
        <Typography>No tienes productos en el carrito</Typography>
      )}

      <Grid container spacing={3}>
        {cart.map((item) => (
          <Grid item xs={12} sm={6} md={4} key={item.id}>
            <Card>
              <CardMedia
                component="img"
                height="200"
                image={item.imagen}
                alt={item.titulo}
              />

              <CardContent>
                <Typography variant="h6">{item.titulo}</Typography>

                {item.precio && (
                  <Typography variant="h6" sx={{ mt: 2 }}>
                    {item.precio}
                  </Typography>
                )}

                {item.quantity && (
                  <Typography sx={{ mt: 1 }}>Cantidad: {item.quantity}</Typography>
                )}

                <Button
                  variant="contained"
                  color="error"
                  sx={{ mt: 2 }}
                  onClick={() => removeFromCart(item.id)}
                >
                  <DeleteIcon sx={{ mr: 1 }} />
                  Quitar del carrito
                </Button>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    </Box>
  );
};

export default Mycart;
