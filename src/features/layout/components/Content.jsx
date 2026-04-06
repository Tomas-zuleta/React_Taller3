import * as React from 'react'
import { useContext } from "react"
import { FavoriteContext } from "../../view/hooks/useContext"

import Card from '@mui/material/Card'
import CardActions from '@mui/material/CardActions'
import CardContent from '@mui/material/CardContent'
import CardMedia from '@mui/material/CardMedia'
import Button from '@mui/material/Button'
import Typography from '@mui/material/Typography'
import Grid from '@mui/material/Grid'
import { Box } from '@mui/material'

import BookmarkAddedIcon from '@mui/icons-material/BookmarkAdded'

// 🔥 DATOS CORREGIDOS
const tarjetas = [
  {
    id: 1,
    titulo: "Anillo de oro",
    descripcion: "Hermosa prenda hecha de oro 18k",
    imagen: "/img/oro-rosa.webp" // 
  },
  {
    id: 2,
    titulo: "Collar de diamantes",
    descripcion: "Collar elegante hecho de diamantes de alta calidad",
    imagen: "/img/collardiamantes.webp"
  },
  {
    id: 3,
    titulo: "Collar de mujer",
    descripcion: "Collar elegante hecho de plata 925",
    imagen: "/img/cadena-m.webp"
  }
]

export const Content = () => {

  const { addFavorite } = useContext(FavoriteContext)

  const agregarFavorito = (item) => {
    addFavorite(item)
  }

  return (
    <Box component="main" sx={{ mt: "60px", px: 3, py: 2 }}>

      {/* ===== HERO BANNER ===== */}
      <Box sx={{
        position: 'relative',
        width: '100%',
        height: { xs: 200, sm: 300, md: 400 },
        borderRadius: 2,
        overflow: 'hidden',
        mb: 6,
        backgroundImage: 'url(/img/black.webp)', // 🔥 CORREGIDO
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}>

        <Box sx={{
          position: 'absolute',
          inset: 0,
          background: 'linear-gradient(to right, rgba(0,0,0,0.75) 50%, rgba(0,0,0,0.1) 100%)',
        }} />

        <Box sx={{
          position: 'relative',
          zIndex: 1,
          p: { xs: 2, sm: 3, md: 5 },
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'center',
          maxWidth: 600
        }}>
          <Typography sx={{
            color: 'white',
            fontSize: { xs: '0.6rem', sm: '0.7rem', md: '0.8rem' },
            letterSpacing: '0.2em',
            textTransform: 'uppercase',
            mb: 1,
            fontWeight: 600
          }}>
            Joyería • Tienda Virtual
          </Typography>

          <Typography variant="h3" sx={{
            color: 'white',
            fontWeight: 800,
            lineHeight: 1.2,
            mb: 2,
            fontSize: { xs: '1.5rem', sm: '2rem', md: '2.5rem' }
          }}>
            Las mejores joyas para cada ocasión
          </Typography>

          <Typography sx={{
            color: 'rgba(255,255,255,0.85)',
            fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
            mb: 3
          }}>
            Encuentra anillos, collares y pulseras hechos con oro 18k, plata 925 y diamantes certificados.
          </Typography>

          <Button
            variant="contained"
            color="primary"
            href="https://github.com/Tomas-zuleta/React_Taller3"
            target="_blank"
            rel="noopener noreferrer"
            sx={{ mt: 2 }}
          >
            Ver Repositorio en GitHub
          </Button>
        </Box>

      </Box>

      {/* ===== TARJETAS ===== */}
      <Grid container spacing={2} justifyContent="center">

        {tarjetas.map((item) => (

          <Grid item key={item.id} sx={{ display: 'flex' }}>

            <Card sx={{ maxWidth: 345, height: '100%', display: 'flex', flexDirection: 'column' }}>

              <CardMedia
                sx={{ height: 200 }}
                image={item.imagen} // 🔥 AQUÍ YA FUNCIONA
                title={item.titulo}
              />

              <CardContent sx={{ flexGrow: 1 }}>

                <Typography gutterBottom variant="h5">
                  {item.titulo}
                </Typography>

                <Typography variant="body2" sx={{ color: 'text.secondary' }}>
                  {item.descripcion}
                </Typography>

              </CardContent>

              <CardActions>

                <Button size="small">
                  Ver más
                </Button>

                <Button
                  size="small"
                  variant="contained"
                  onClick={() => agregarFavorito(item)}
                >
                  <BookmarkAddedIcon sx={{ mr: 0.5 }} />
                  Favorito
                </Button>

              </CardActions>

            </Card>

          </Grid>

        ))}

      </Grid>

    </Box>
  )
}