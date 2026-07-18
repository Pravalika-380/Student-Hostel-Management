import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    IconButton,
    TextField,
    InputAdornment,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material';
import {
    Add,
    Search,
    Edit,
    Delete,
    Visibility,
    MoreVert,
    Home,
    Bed,
    People,
    FilterList,
    Refresh,
} from '@mui/icons-material';
import { hostelService } from '../../services/hostel.service';
import { useNavigate } from 'react-router-dom';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const HostelList = () => {
    const [hostels, setHostels] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedHostel, setSelectedHostel] = useState(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchHostels();
    }, []);

    const fetchHostels = async () => {
        setLoading(true);
        try {
            const data = await hostelService.getAll();
            setHostels(data);
        } catch (error) {
            console.error('Error fetching hostels:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            const data = await hostelService.getAll({ search });
            setHostels(data);
        } catch (error) {
            console.error('Error searching hostels:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await hostelService.delete(selectedHostel.id);
            setDeleteDialogOpen(false);
            fetchHostels();
        } catch (error) {
            console.error('Error deleting hostel:', error);
        }
    };

    const handleMenuOpen = (event, hostel) => {
        setAnchorEl(event.currentTarget);
        setSelectedHostel(hostel);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedHostel(null);
    };

    const handleView = () => {
        navigate(`/hostels/${selectedHostel.id}`);
        handleMenuClose();
    };

    const handleEdit = () => {
        navigate(`/hostels/${selectedHostel.id}/edit`);
        handleMenuClose();
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Hostels
                </Typography>
                <Button
                    variant="contained"
                    startIcon={<Add />}
                    onClick={() => navigate('/hostels/new')}
                >
                    Add Hostel
                </Button>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search hostels..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <Button onClick={handleSearch} size="small">
                                        Search
                                    </Button>
                                </InputAdornment>
                            ),
                        }}
                    />
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={fetchHostels}
                    >
                        Refresh
                    </Button>
                </Box>
            </Paper>

            <Grid container spacing={3}>
                {hostels.map((hostel) => (
                    <Grid item xs={12} sm={6} md={4} key={hostel.id}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                            {hostel.name}
                                        </Typography>
                                        <Typography variant="body2" color="text.secondary">
                                            {hostel.address}
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        size="small"
                                        onClick={(e) => handleMenuOpen(e, hostel)}
                                    >
                                        <MoreVert />
                                    </IconButton>
                                </Box>

                                <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                    <Chip
                                        icon={<Home />}
                                        label={`${hostel.totalRooms} Rooms`}
                                        size="small"
                                    />
                                    <Chip
                                        icon={<Bed />}
                                        label={`${hostel.totalBeds} Beds`}
                                        size="small"
                                    />
                                    <Chip
                                        icon={<People />}
                                        label={`${hostel.availableRooms} Available`}
                                        size="small"
                                        color="success"
                                    />
                                </Box>

                                <Box sx={{ mt: 2, display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography variant="body2" color="text.secondary">
                                        Type: {hostel.hostelType}
                                    </Typography>
                                    <Chip
                                        label={hostel.isActive ? 'Active' : 'Inactive'}
                                        size="small"
                                        sx={{
                                            backgroundColor: hostel.isActive ? '#4caf50' : '#f44336',
                                            color: '#fff',
                                        }}
                                    />
                                </Box>
                            </CardContent>

                            <CardActions sx={{ p: 2, pt: 0 }}>
                                <Button
                                    size="small"
                                    onClick={() => navigate(`/hostels/${hostel.id}`)}
                                    startIcon={<Visibility />}
                                >
                                    View Details
                                </Button>
                                <Button
                                    size="small"
                                    onClick={() => navigate(`/hostels/${hostel.id}/edit`)}
                                    startIcon={<Edit />}
                                >
                                    Edit
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={handleView}>
                    <ListItemIcon>
                        <Visibility fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>View Details</ListItemText>
                </MenuItem>
                <MenuItem onClick={handleEdit}>
                    <ListItemIcon>
                        <Edit fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Edit</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => {
                    setDeleteDialogOpen(true);
                    handleMenuClose();
                }}>
                    <ListItemIcon>
                        <Delete fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
                </MenuItem>
            </Menu>

            <Dialog
                open={deleteDialogOpen}
                onClose={() => setDeleteDialogOpen(false)}
            >
                <DialogTitle>Delete Hostel</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this hostel? This will also remove all associated rooms, blocks, and students.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleDelete}
                        color="error"
                        variant="contained"
                    >
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default HostelList;
