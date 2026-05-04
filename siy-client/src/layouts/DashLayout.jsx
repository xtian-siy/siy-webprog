// import React, { useState } from "react";
// import { Outlet, Link, useLocation, useNavigate } from "react-router-dom";
// import { styled, createTheme, alpha } from "@mui/material/styles";
// import Box from "@mui/material/Box";
// import MuiDrawer from "@mui/material/Drawer";
// import MuiAppBar from "@mui/material/AppBar";
// import Toolbar from "@mui/material/Toolbar";
// import List from "@mui/material/List";
// import CssBaseline from "@mui/material/CssBaseline";
// import Typography from "@mui/material/Typography";
// import Divider from "@mui/material/Divider";
// import IconButton from "@mui/material/IconButton";
// import MenuIcon from "@mui/icons-material/Menu";
// import SearchIcon from "@mui/icons-material/Search";
// import InputBase from "@mui/material/InputBase";
// import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
// import ChevronRightIcon from "@mui/icons-material/ChevronRight";
// import ListItem from "@mui/material/ListItem";
// import ListItemButton from "@mui/material/ListItemButton";
// import ListItemIcon from "@mui/material/ListItemIcon";
// import ListItemText from "@mui/material/ListItemText";
// import DashboardIcon from "@mui/icons-material/Dashboard";
// import PeopleIcon from "@mui/icons-material/People";
// import AssessmentIcon from "@mui/icons-material/Assessment";
// import Button from "@mui/material/Button";
// import MenuOpenIcon from "@mui/icons-material/MenuOpen";
// import ArticleIcon from "@mui/icons-material/Article";
// import ThemeProvider from '@mui/material';


import { useState } from 'react';
import { Outlet, Link, useLocation, useNavigate } from 'react-router-dom';
import {
    Box, CssBaseline, Toolbar, Typography, IconButton,
    List, ListItem, ListItemButton, ListItemIcon, ListItemText,
    Divider, InputBase, Button,
    ThemeProvider
} from '@mui/material';
import { styled, createTheme, alpha } from "@mui/material/styles";
import MuiAppBar from '@mui/material/AppBar';
import MuiDrawer from '@mui/material/Drawer';
import MenuIcon from '@mui/icons-material/Menu';
import MenuOpenIcon from '@mui/icons-material/MenuOpen';
import ChevronLeftIcon from '@mui/icons-material/ChevronLeft';
import ChevronRightIcon from '@mui/icons-material/ChevronRight';
import SearchIcon from '@mui/icons-material/Search';
import DashboardIcon from '@mui/icons-material/Dashboard';
import AssessmentIcon from '@mui/icons-material/Assessment';
import PeopleIcon from '@mui/icons-material/People';

const f1Theme = createTheme({
    palette: {
        mode: 'dark',
        primary: { main: '#e10600' },
        background: { default: '#0a0a0a', paper: '#111111' },
        text: { primary: '#ffffff', secondary: '#71717a' },
        divider: '#27272a',
    },
    typography: {
        fontFamily: '"Barlow Condensed", "Barlow", sans-serif',
        h4: { fontWeight: 800, letterSpacing: '-0.02em' },
        h5: { fontWeight: 700, letterSpacing: '-0.01em' },
        h6: { fontWeight: 700 },
    },
    shape: { borderRadius: 12 },
    components: {
        MuiAppBar: { styleOverrides: { root: { backgroundImage: 'none' } } },
        MuiDrawer: { styleOverrides: { paper: { backgroundImage: 'none' } } },
        MuiCard: { styleOverrides: { root: { backgroundImage: 'none' } } },
        MuiButton: {
            styleOverrides: {
                outlined: {
                    borderColor: '#3f3f46',
                    color: '#ffffff',
                    '&:hover': { borderColor: '#e10600', color: '#e10600' },
                },
            },
        },
        MuiListItemButton: {
            styleOverrides: {
                root: {
                    borderRadius: 8,
                    margin: '2px 8px',
                    '&.Mui-selected': {
                        backgroundColor: 'rgba(225,6,0,0.15)',
                        borderLeft: '3px solid #e10600',
                        '& .MuiListItemIcon-root': { color: '#e10600' },
                        '& .MuiListItemText-primary': { color: '#e10600', fontWeight: 700 },
                    },
                    '&:hover': { backgroundColor: 'rgba(255,255,255,0.05)' },
                },
            },
        },
    },
});




// ─── Constants ────────────────────────────────────────────────────────────────
const drawerWidth = 240;

const dashboardNavItems = [
    { label: 'Dashboard', title: 'Dashboard', to: '/dashboard', icon: DashboardIcon },
    { label: 'Reports', title: 'Reports', to: '/dashboard/reports', icon: AssessmentIcon },
    { label: 'Users', title: 'Users', to: '/dashboard/users', icon: PeopleIcon },
];

// ─── Styled Components ────────────────────────────────────────────────────────
const openedMixin = (theme) => ({
    width: drawerWidth,
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.enteringScreen,
    }),
    overflowX: 'hidden',
});

const closedMixin = (theme) => ({
    transition: theme.transitions.create('width', {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    overflowX: 'hidden',
    width: `calc(${theme.spacing(7)} + 1px)`,
    [theme.breakpoints.up('sm')]: { width: `calc(${theme.spacing(8)} + 1px)` },
});

const DrawerHeader = styled('div')(({ theme }) => ({
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'flex-end',
    padding: theme.spacing(0, 1),
    ...theme.mixins.toolbar,
}));

const AppBar = styled(MuiAppBar, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    zIndex: theme.zIndex.drawer + 1,
    backgroundColor: '#111111',
    borderBottom: '1px solid #27272a',
    boxShadow: 'none',
    transition: theme.transitions.create(['width', 'margin'], {
        easing: theme.transitions.easing.sharp,
        duration: theme.transitions.duration.leavingScreen,
    }),
    ...(open && {
        marginLeft: drawerWidth,
        width: `calc(100% - ${drawerWidth}px)`,
        transition: theme.transitions.create(['width', 'margin'], {
            easing: theme.transitions.easing.sharp,
            duration: theme.transitions.duration.enteringScreen,
        }),
    }),
}));

const Drawer = styled(MuiDrawer, {
    shouldForwardProp: (prop) => prop !== 'open',
})(({ theme, open }) => ({
    width: drawerWidth,
    flexShrink: 0,
    whiteSpace: 'nowrap',
    boxSizing: 'border-box',
    ...(open && { ...openedMixin(theme), '& .MuiDrawer-paper': openedMixin(theme) }),
    ...(!open && { ...closedMixin(theme), '& .MuiDrawer-paper': closedMixin(theme) }),
}));

const Search = styled('div')(({ theme }) => ({
    position: 'relative',
    borderRadius: 10,
    border: '1px solid #3f3f46',
    backgroundColor: alpha('#ffffff', 0.04),
    '&:hover': { backgroundColor: alpha('#ffffff', 0.08) },
    marginRight: theme.spacing(2),
    marginLeft: theme.spacing(3),
    width: 'auto',
}));

const SearchIconWrapper = styled('div')(({ theme }) => ({
    padding: theme.spacing(0, 2),
    height: '100%',
    position: 'absolute',
    pointerEvents: 'none',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#71717a',
}));

const StyledInputBase = styled(InputBase)(({ theme }) => ({
    color: 'inherit',
    '& .MuiInputBase-input': {
        padding: theme.spacing(1, 1, 1, 0),
        paddingLeft: `calc(1em + ${theme.spacing(4)})`,
        width: '20ch',
        fontSize: 13,
    },
}));

const getPageTitle = (pathname) =>
    dashboardNavItems.find(({ to }) => to === pathname)?.title ?? 'Welcome';

// ─── Component ────────────────────────────────────────────────────────────────
const DashLayout = () => {
    const [open, setOpen] = useState(false);
    const location = useLocation();
    const navigate = useNavigate();
    const pageTitle = getPageTitle(location.pathname);

    return (
        <ThemeProvider theme={f1Theme}>
            <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh' }}>
                <CssBaseline />

                {/* ── App Bar ── */}
                <AppBar position="fixed" open={open}>
                    <Toolbar>
                        <IconButton
                            color="inherit"
                            edge="start"
                            onClick={open ? () => setOpen(false) : () => setOpen(true)}
                            sx={{ marginRight: 3 }}
                        >
                            {open ? <MenuOpenIcon /> : <MenuIcon />}
                        </IconButton>

                        {/* F1 wordmark */}
                        <Typography
                            variant="h6"
                            noWrap
                            sx={{ fontWeight: 900, letterSpacing: '-0.03em', mr: 3 }}
                        >
                            F<span style={{ color: '#e10600' }}>1</span>
                        </Typography>

                        <Typography
                            variant="body2"
                            noWrap
                            sx={{
                                flexGrow: 1,
                                fontSize: 11,
                                fontWeight: 700,
                                letterSpacing: '0.18em',
                                textTransform: 'uppercase',
                                color: '#71717a',
                            }}
                        >
                            {pageTitle}
                        </Typography>

                        <Search>
                            <SearchIconWrapper><SearchIcon fontSize="small" /></SearchIconWrapper>
                            <StyledInputBase placeholder="Search…" inputProps={{ 'aria-label': 'search' }} />
                        </Search>

                        <Button
                            variant="outlined"
                            size="small"
                            onClick={() => navigate('/')}
                            sx={{ borderRadius: 2, fontSize: 11, letterSpacing: '0.1em', textTransform: 'uppercase' }}
                        >
                            Logout
                        </Button>
                    </Toolbar>
                </AppBar>

                {/* ── Drawer ── */}
                <Drawer
                    variant="permanent"
                    open={open}
                    PaperProps={{ sx: { bgcolor: '#111111', borderRight: '1px solid #27272a' } }}
                >
                    <DrawerHeader>
                        {open && (
                            <Typography
                                variant="caption"
                                sx={{
                                    flex: 1,
                                    pl: 1,
                                    fontSize: 10,
                                    fontWeight: 700,
                                    letterSpacing: '0.2em',
                                    textTransform: 'uppercase',
                                    color: '#52525b',
                                }}
                            >
                                Navigation
                            </Typography>
                        )}
                        <IconButton onClick={() => setOpen(false)} size="small">
                            <ChevronLeftIcon fontSize="small" />
                        </IconButton>
                    </DrawerHeader>

                    <Divider sx={{ borderColor: '#27272a' }} />

                    <List sx={{ pt: 1 }}>
                        {dashboardNavItems.map(({ label, to, icon: Icon }) => (
                            <ListItem key={to} disablePadding sx={{ display: 'block' }}>
                                <ListItemButton
                                    component={Link}
                                    to={to}
                                    selected={location.pathname === to}
                                    sx={{
                                        minHeight: 44,
                                        px: 2,
                                        justifyContent: open ? 'initial' : 'center',
                                    }}
                                >
                                    <ListItemIcon
                                        sx={{
                                            minWidth: 0,
                                            mr: open ? 2 : 'auto',
                                            justifyContent: 'center',
                                            color: location.pathname === to ? '#e10600' : '#71717a',
                                        }}
                                    >
                                        {Icon && <Icon fontSize="small" />}
                                    </ListItemIcon>
                                    <ListItemText
                                        primary={label}
                                        primaryTypographyProps={{
                                            fontSize: 13,
                                            fontWeight: 600,
                                            letterSpacing: '0.05em',
                                        }}
                                        sx={{ opacity: open ? 1 : 0 }}
                                    />
                                </ListItemButton>
                            </ListItem>
                        ))}
                    </List>
                </Drawer>

                {/* ── Main Content ── */}
                <Box
                    component="main"
                    sx={{
                        flexGrow: 1,
                        p: 4,
                        bgcolor: '#0a0a0a',
                        minHeight: '100vh',
                    }}
                >
                    <DrawerHeader />
                    <Outlet />
                </Box>
            </Box>
        </ThemeProvider>
    );
};

export default DashLayout;