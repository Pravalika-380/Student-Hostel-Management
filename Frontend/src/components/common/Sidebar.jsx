import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import {
    Box,
    List,
    ListItem,
    ListItemButton,
    ListItemIcon,
    ListItemText,
    Divider,
    Typography,
    Avatar,
} from '@mui/material';
import {
    Dashboard,
    People,
    Home,
    Bed,
    CalendarToday,
    AttachMoney,
    ReportProblem,
    EventBusy,
    Person,
    TrendingUp,
    Build,
    Inventory,
    Event,
    Announcement,
    Settings,
    Assessment,
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';

const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/dashboard', roles: ['ADMIN', 'WARDEN', 'STUDENT'] },
    { text: 'Students', icon: <People />, path: '/students', roles: ['ADMIN', 'WARDEN', 'STAFF'] },
    { text: 'Hostels', icon: <Home />, path: '/hostels', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Rooms', icon: <Bed />, path: '/rooms', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Attendance', icon: <CalendarToday />, path: '/attendance', roles: ['ADMIN', 'WARDEN', 'STAFF'] },
    { text: 'Fees', icon: <AttachMoney />, path: '/fees', roles: ['ADMIN', 'WARDEN', 'STUDENT'] },
    { text: 'Complaints', icon: <ReportProblem />, path: '/complaints', roles: ['ADMIN', 'WARDEN', 'STUDENT'] },
    { text: 'Leaves', icon: <EventBusy />, path: '/leaves', roles: ['ADMIN', 'WARDEN', 'STUDENT'] },
    { text: 'Visitors', icon: <Person />, path: '/visitors', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Maintenance', icon: <Build />, path: '/maintenance', roles: ['ADMIN', 'WARDEN', 'STAFF'] },
    { text: 'Inventory', icon: <Inventory />, path: '/inventory', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Events', icon: <Event />, path: '/events', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Notices', icon: <Announcement />, path: '/notices', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Reports', icon: <Assessment />, path: '/reports', roles: ['ADMIN', 'WARDEN'] },
    { text: 'Settings', icon: <Settings />, path: '/settings', roles: ['ADMIN'] },
];

const Sidebar = () => {
    const navigate = useNavigate();
    const location = useLocation();
    const { user } = useAuth();

    const hasAccess = (itemRoles) => {
        if (!user || !user.roles) return false;
        return itemRoles.some(role => user.roles.includes(role));
    };

    return (
        <Box sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
            {/* Logo */}
            <Box sx={{ p: 3, display: 'flex', alignItems: 'center', gap: 1 }}>
                <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                    <Home />
                </Avatar>
                <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                    HostelMS
                </Typography>
            </Box>

            <Divider />

            {/* Menu Items */}
            <List sx={{ flex: 1, overflowY: 'auto' }}>
                {menuItems.map((item, index) => {
                    if (!hasAccess(item.roles)) return null;

                    const isActive = location.pathname === item.path ||
                        (item.path !== '/dashboard' && location.pathname.startsWith(item.path));

                    return (
                        <ListItem key={`${item.path}-${index}`} disablePadding>
                            <ListItemButton
                                selected={isActive}
                                onClick={() => navigate(item.path)}
                                sx={{
                                    borderRadius: 2,
                                    mx: 1,
                                    mb: 0.5,
                                    '&.Mui-selected': {
                                        backgroundColor: 'primary.main',
                                        color: '#fff',
                                        '&:hover': {
                                            backgroundColor: 'primary.dark',
                                        },
                                        '& .MuiListItemIcon-root': {
                                            color: '#fff',
                                        },
                                    },
                                }}
                            >
                                <ListItemIcon sx={{ color: isActive ? '#fff' : 'inherit' }}>
                                    {item.icon}
                                </ListItemIcon>
                                <ListItemText primary={item.text} />
                            </ListItemButton>
                        </ListItem>
                    );
                })}
            </List>

            <Divider />

            {/* User Info */}
            <Box sx={{ p: 2 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <Box onClick={() => navigate('/profile')} sx={{ cursor: 'pointer', display: 'flex', alignItems: 'center', gap: 2 }}>
                        <Avatar sx={{ bgcolor: 'primary.main', width: 40, height: 40 }}>
                            {user?.firstName?.charAt(0) || 'U'}
                        </Avatar>
                        <Box>
                            <Typography variant="body2" sx={{ fontWeight: 600 }}>
                                {user?.firstName} {user?.lastName}
                            </Typography>
                            <Typography variant="caption" color="text.secondary">
                                {user?.roles?.join(', ')}
                            </Typography>
                        </Box>
                    </Box>
                </Box>
            </Box>
        </Box>
    );
};

export default Sidebar;
