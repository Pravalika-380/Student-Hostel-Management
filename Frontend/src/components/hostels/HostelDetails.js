import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    Chip,
    Button,
    IconButton,
    Divider,
    CircularProgress,
    Alert,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
} from '@mui/material';
import {
    ArrowBack,
    Edit,
    Delete,
    Home,
    Bed,
    People,
    LocationOn,
    Phone,
    Email,
    CheckCircle,
    Cancel,
    Building,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { hostelService } from '../../services/hostel.service';
import { formatDate, formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const TabPanel = ({ children, value, index }) => (
    <Box hidden={value !== index} sx={{ py: 2 }}>
        {value === index && children}
    </Box>
);

const HostelDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [hostel, setHostel] = useState(null);
    const [tabValue, setTabValue] = useState(0);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchHostel();
    }, [id]);

    const fetchHostel = async () => {
        setLoading(true);
        try {
            const data = await hostelService.getById(id);
            setHostel(data);
        } catch (error) {
            setError('Failed to load hostel details');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this hostel?')) {
            try {
                await hostelService.delete(id);
                navigate('/hostels');
            } catch (error) {
                console.error('Error deleting hostel:', error);
            }
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!hostel) return <Typography>Hostel not found</Typography>;

    const stats = [
        { label: 'Total Rooms', value: hostel.totalRooms, icon: <Home /> },
        { label: 'Total Beds', value: hostel.totalBeds, icon: <Bed /> },
        { label: 'Available Rooms', value: hostel.availableRooms, icon: <CheckCircle color="success" /> },
        { label: 'Available Beds', value: hostel.availableBeds, icon: <CheckCircle color="success" /> },
    ];

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/hostels')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {hostel.name}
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
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/hostels/${id}/edit`)}
                        sx={{ mr: 1 }}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        startIcon={<Delete />}
                        onClick={handleDelete}
                    >
                        Delete
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Contact Information
                        </Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LocationOn color="action" />
                                <Typography variant="body2">{hostel.address}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Phone color="action" />
                                <Typography variant="body2">{hostel.phoneNumber || 'N/A'}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Email color="action" />
                                <Typography variant="body2">{hostel.email || 'N/A'}</Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Typography variant="h6" gutterBottom>
                            Statistics
                        </Typography>
                        <Grid container spacing={2}>
                            {stats.map((stat, index) => (
                                <Grid item xs={6} key={index}>
                                    <Card>
                                        <CardContent sx={{ textAlign: 'center' }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'center', color: 'primary.main' }}>
                                                {stat.icon}
                                            </Box>
                                            <Typography variant="h6">{stat.value}</Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {stat.label}
                                            </Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 0 }}>
                        <Tabs
                            value={tabValue}
                            onChange={(e, v) => setTabValue(v)}
                            sx={{ borderBottom: 1, borderColor: 'divider' }}
                        >
                            <Tab label="Overview" />
                            <Tab label="Blocks" />
                            <Tab label="Rooms" />
                            <Tab label="Staff" />
                        </Tabs>

                        <Box sx={{ p: 3 }}>
                            <TabPanel value={tabValue} index={0}>
                                <Typography variant="subtitle1" gutterBottom>
                                    Description
                                </Typography>
                                <Typography variant="body2" paragraph>
                                    {hostel.description || 'No description available'}
                                </Typography>

                                <Typography variant="subtitle1" gutterBottom>
                                    Amenities
                                </Typography>
                                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                    {hostel.amenities?.split(',').map((amenity, index) => (
                                        <Chip key={index} label={amenity.trim()} size="small" />
                                    ))}
                                    {!hostel.amenities && (
                                        <Typography variant="body2" color="text.secondary">
                                            No amenities listed
                                        </Typography>
                                    )}
                                </Box>

                                <Divider sx={{ my: 2 }} />

                                <Typography variant="subtitle1" gutterBottom>
                                    Rules & Regulations
                                </Typography>
                                <Typography variant="body2" paragraph>
                                    {hostel.rules || 'No rules specified'}
                                </Typography>
                            </TabPanel>

                            <TabPanel value={tabValue} index={1}>
                                {hostel.blocks?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Block Name</TableCell>
                                                    <TableCell>Total Rooms</TableCell>
                                                    <TableCell>Available Rooms</TableCell>
                                                    <TableCell>Total Beds</TableCell>
                                                    <TableCell>Available Beds</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {hostel.blocks.map((block) => (
                                                    <TableRow key={block.id}>
                                                        <TableCell>{block.name}</TableCell>
                                                        <TableCell>{block.totalRooms}</TableCell>
                                                        <TableCell>{block.availableRooms}</TableCell>
                                                        <TableCell>{block.totalBeds}</TableCell>
                                                        <TableCell>{block.availableBeds}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No blocks found</Typography>
                                )}
                            </TabPanel>

                            <TabPanel value={tabValue} index={2}>
                                {hostel.rooms?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Room Number</TableCell>
                                                    <TableCell>Floor</TableCell>
                                                    <TableCell>Block</TableCell>
                                                    <TableCell>Capacity</TableCell>
                                                    <TableCell>Occupied</TableCell>
                                                    <TableCell>Status</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {hostel.rooms.map((room) => (
                                                    <TableRow key={room.id}>
                                                        <TableCell>{room.roomNumber}</TableCell>
                                                        <TableCell>{room.floorNumber}</TableCell>
                                                        <TableCell>{room.blockName}</TableCell>
                                                        <TableCell>{room.capacity}</TableCell>
                                                        <TableCell>{room.occupied}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={room.status}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: room.status === 'AVAILABLE' ? '#4caf50' : '#ff9800',
                                                                    color: '#fff',
                                                                }}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No rooms found</Typography>
                                )}
                            </TabPanel>

                            <TabPanel value={tabValue} index={3}>
                                {hostel.staff?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Name</TableCell>
                                                    <TableCell>Designation</TableCell>
                                                    <TableCell>Email</TableCell>
                                                    <TableCell>Phone</TableCell>
                                                    <TableCell>Status</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {hostel.staff.map((staff) => (
                                                    <TableRow key={staff.id}>
                                                        <TableCell>{staff.fullName}</TableCell>
                                                        <TableCell>{staff.designation}</TableCell>
                                                        <TableCell>{staff.email}</TableCell>
                                                        <TableCell>{staff.phoneNumber}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={staff.isActive ? 'Active' : 'Inactive'}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: staff.isActive ? '#4caf50' : '#f44336',
                                                                    color: '#fff',
                                                                }}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No staff found</Typography>
                                )}
                            </TabPanel>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default HostelDetails;
