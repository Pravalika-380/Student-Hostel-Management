import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Tooltip,
    Avatar,
    InputAdornment,
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    Visibility,
    Search,
    Download,
    Print,
    Bed,
    Refresh,
} from '@mui/icons-material';
import { roomService } from '../../services/room.service';
import { hostelService } from '../../services/hostel.service';
import { useNavigate } from 'react-router-dom';
import { getStatusColor, getStatusLabel } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const RoomList = () => {
    const [rooms, setRooms] = useState([]);
    const [loading, setLoading] = useState(true);
    const [hostels, setHostels] = useState([]);
    const [filters, setFilters] = useState({
        search: '',
        hostelId: '',
        status: '',
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedRoom, setSelectedRoom] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRooms();
        fetchHostels();
    }, [filters]);

    const fetchRooms = async () => {
        setLoading(true);
        try {
            const data = await roomService.getAll(filters);
            setRooms(data);
        } catch (error) {
            console.error('Error fetching rooms:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchHostels = async () => {
        try {
            const data = await hostelService.getAll();
            setHostels(data);
        } catch (error) {
            console.error('Error fetching hostels:', error);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await roomService.delete(selectedRoom.id);
            setDeleteDialogOpen(false);
            fetchRooms();
        } catch (error) {
            console.error('Error deleting room:', error);
        }
    };

    const handleExport = async () => {
        try {
            const data = await roomService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'rooms.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting rooms:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Rooms
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/rooms/new')}
                        sx={{ mr: 1 }}
                    >
                        Add Room
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Download />}
                        onClick={handleExport}
                        sx={{ mr: 1 }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={fetchRooms}
                    >
                        Refresh
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Search"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Hostel</InputLabel>
                            <Select
                                value={filters.hostelId}
                                onChange={(e) => handleFilterChange('hostelId', e.target.value)}
                                label="Hostel"
                            >
                                <MenuItem value="">All</MenuItem>
                                {hostels.map((hostel) => (
                                    <MenuItem key={hostel.id} value={hostel.id}>
                                        {hostel.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Status</InputLabel>
                            <Select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                                label="Status"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="AVAILABLE">Available</MenuItem>
                                <MenuItem value="OCCUPIED">Occupied</MenuItem>
                                <MenuItem value="MAINTENANCE">Maintenance</MenuItem>
                                <MenuItem value="RESERVED">Reserved</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Room</TableCell>
                            <TableCell>Hostel</TableCell>
                            <TableCell>Block</TableCell>
                            <TableCell>Floor</TableCell>
                            <TableCell>Capacity</TableCell>
                            <TableCell>Occupied</TableCell>
                            <TableCell>Rent</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rooms.map((room) => (
                            <TableRow key={room.id} hover>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Avatar sx={{ bgcolor: 'primary.main', width: 32, height: 32 }}>
                                            <Bed sx={{ fontSize: 18 }} />
                                        </Avatar>
                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                            {room.roomNumber}
                                        </Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>{room.hostelName}</TableCell>
                                <TableCell>{room.blockName || '-'}</TableCell>
                                <TableCell>{room.floorNumber || '-'}</TableCell>
                                <TableCell>{room.capacity}</TableCell>
                                <TableCell>{room.occupied}</TableCell>
                                <TableCell>₹{room.rentPerBed}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={getStatusLabel(room.status)}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(room.status),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <Tooltip title="View">
                                        <IconButton
                                            size="small"
                                            onClick={() => navigate(`/rooms/${room.id}`)}
                                        >
                                            <Visibility />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit">
                                        <IconButton
                                            size="small"
                                            onClick={() => navigate(`/rooms/${room.id}/edit`)}
                                        >
                                            <Edit />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => {
                                                setSelectedRoom(room);
                                                setDeleteDialogOpen(true);
                                            }}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Room</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete room {selectedRoom?.roomNumber}? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default RoomList;
