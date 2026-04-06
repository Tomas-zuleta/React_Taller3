import * as React from 'react'
import { useState, useContext } from 'react';
import { NavLink } from 'react-router-dom'

import MenuIcon from '@mui/icons-material/Menu';
import HomeIcon from '@mui/icons-material/Home';
import NewspaperIcon from '@mui/icons-material/Newspaper';
import LocalOfferIcon from '@mui/icons-material/LocalOffer';
import AccountBoxIcon from '@mui/icons-material/AccountBox';
import LocalMalcon from '@mui/icons-material/LocalMall';
import BookmarkIcon from '@mui/icons-material/Bookmark';
import SearchIcon from '@mui/icons-material/Search';
import ShoppingCartIcon from '@mui/icons-material/ShoppingCart';

import { FavoriteContext } from '../../view/hooks/useContext';
import { CartContext } from '../../view/hooks/useCart';
import { Badge, AppBar, Button, Stack, Typography, Box, Toolbar, IconButton, Drawer, List, ListItem, ListItemIcon, ListItemText, Divider } from '@mui/material'

export const Header = () => {
    const { favorites } = useContext(FavoriteContext);
    const { cart } = useContext(CartContext);
    // total number of items in cart (consider quantity)
    const cartCount = cart.reduce((sum, item) => sum + (item.quantity || 1), 0);

    const [drawerOpen, setDrawerOpen] = useState(false);
    const toggleDrawer = (open) => () => {
        setDrawerOpen(open);
    };

    const navItems = [
        { to: '/', label: 'Inicio', icon: <HomeIcon /> },
        { to: '/articles', label: 'Articulos', icon: <NewspaperIcon /> },
        { to: '/offers', label: 'Productos', icon: <LocalOfferIcon /> },
        { to: '/myaccount', label: 'Mi Cuenta', icon: <AccountBoxIcon /> },
        { to: '/myfavorites', label: 'Mis Favoritos', icon: <Badge badgeContent={favorites.length} color="error"><BookmarkIcon /></Badge> },
        { to: '/mybuys', label: 'Mis Compras', icon: <ShoppingCartIcon /> },
        { to: '/cart', label: 'Carrito', icon: <Badge badgeContent={cartCount} color="error"><LocalMalcon /></Badge> }
    ];

    return (
        <>
            <AppBar position="fixed" sx={{ backgroundColor: '#6e6e6e' }}>
                {/* drawer for small screens */}
                <IconButton
                    edge="start"
                    color="inherit"
                    sx={{ mr: 2, display: { sm: 'none' } }}
                    onClick={toggleDrawer(true)}
                    aria-label="Abrir navegación"
                >
                    <MenuIcon />
                </IconButton>
                <Drawer
                    anchor="left"
                    open={drawerOpen}
                    onClose={toggleDrawer(false)}
                >
                    <Box sx={{ width: 250 }} role="presentation" onClick={toggleDrawer(false)} onKeyDown={toggleDrawer(false)}>
                        <List>
                            {navItems.map((item, idx) => (
                                <ListItem button component={NavLink} to={item.to} key={idx}>
                                    <ListItemIcon>{item.icon}</ListItemIcon>
                                    <ListItemText primary={item.label} />
                                </ListItem>
                            ))}
                        </List>
                        <Divider />
                    </Box>
                </Drawer>

                <Toolbar sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 1 }}>
                    
                    <Box>
                        <Typography variant='h6' sx={{ fontSize: { xs: '1rem', sm: '1.25rem' } }}>
                            Sistema de Carrito de Compras
                        </Typography>
                    </Box>

                    <Box component="form" role="search" sx={{ display: 'flex', alignItems: 'center', gap: 1, width: { xs: '100%', sm: 'auto' }, mt: { xs: 1, sm: 0 } }}>
                        <input
                            type="search"
                            placeholder='Buscar productos...'
                            style={{
                                padding: '6px 10px',
                                borderRadius: '4px',
                                border: 'none',
                                outline: 'none',
                                flex: 1
                            }}
                        />

                        <Button variant="contained" color='primary' startIcon={<SearchIcon />} sx={{ whiteSpace: 'nowrap' }}>
                            Buscar
                        </Button>
                    </Box>

                </Toolbar>

                <Stack direction="row" flexWrap="wrap" sx={{ backgroundColor: '#868686', px: 2, gap: 1, display: { xs: 'none', sm: 'flex' } }}>
                    
                    <Button component={NavLink} to="/" startIcon={<HomeIcon />} aria-label="Inicio" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Inicio</Typography>
                    </Button>

                    <Button component={NavLink} to="/articles" startIcon={<NewspaperIcon />} aria-label="Articulos" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Articulos</Typography>
                    </Button>

                    <Button component={NavLink} to="/offers" startIcon={<LocalOfferIcon />} aria-label="Productos" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Productos</Typography>
                    </Button>

                    <Button component={NavLink} to="/myaccount" startIcon={<AccountBoxIcon />} aria-label="Mi Cuenta" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Mi Cuenta</Typography>
                    </Button>

                    <Button component={NavLink} to="/myfavorites" startIcon={
                        <Badge badgeContent={favorites.length} color="error">
                            <BookmarkIcon />
                        </Badge>
                    } aria-label="Mis Favoritos" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Mis Favoritos</Typography>
                    </Button>

                    <Button component={NavLink} to="/mybuys" startIcon={<ShoppingCartIcon />} aria-label="Mis Compras" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Mis Compras</Typography>
                    </Button>

                    <Button component={NavLink} to="/cart" startIcon={
                        <Badge badgeContent={cartCount} color="error">
                            <LocalMalcon />
                        </Badge>
                    } aria-label="Carrito" sx={{ color: 'black' }}>
                        <Typography sx={{ display: { xs: 'none', sm: 'inline' } }}>Carrito</Typography>
                    </Button>

                </Stack>

            </AppBar>

            {/* 👇 ESTE TOOLBAR CREA EL ESPACIO PARA QUE EL HEADER NO TAPE EL CONTENIDO */}
            <Toolbar />

        </>
    )
}