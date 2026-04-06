import Box from '@mui/material/Box'
import Typography from '@mui/material/Typography'

export const Footer = () => {
  return (
    <Box
      component="footer"
      sx={{
        bgcolor: 'black',
        color: 'white',
        py: 2,
        textAlign: 'center',
       position: '',
        bottom: 0,
        left: 0,
        width: '100%'
      }}
    >
      <Typography variant="body1">
        Sistema de Carrito de Compras - 2026
      </Typography>
      <Typography variant="body2">
        Todos los derechos reservados
      </Typography>
    </Box>
  )
}