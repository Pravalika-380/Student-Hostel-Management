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
    Alert,
    Tabs,
    Tab,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import {
    ArrowBack,
    Edit,
    Delete,
    Home,
    Bed,
    LocationOn,
    Phone,
    Email,
    CheckCircle,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { hostelService } from '../../services/hostel.service';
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
        } catch (err) {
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
            } catch (err) {
                setError('Failed to delete hostel');
            }
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!hostel) return <Typography>Hostel not found</Typography>;

    const stats = [
        { label: 'Total Rooms', value: hostel.totalRooms ?? 0, icon: <Home /> },
        { label: 'Total Beds', value: hostel.totalBeds ?? 0, icon: <Bed /> },
        { label: 'Available Rooms', value: hostel.availableRooms ?? 0, icon: <CheckCircle color="success" /> },
        { label: 'Available Beds', value: hostel.availableBeds ?? 0, icon: <CheckCircle color="success" /> },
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
                    <Chip label={hostel.isActive ? 'Active' : 'Inactive'} size="small" sx={{ backgroundColor: hostel.isActive ? '#4caf50' : '#f44336', color: '#fff' }} />
                </Box>
                <Box>
                    <Button variant="contained" startIcon={<Edit />} onClick={() => navigate(`/hostels/${id}/edit`)} sx={{ mr: 1 }}>
                        Edit
                    </Button>
                    <Button variant="contained" color="error" startIcon={<Delete />} onClick={handleDelete}>
                        Delete
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>Contact Information</Typography>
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
                        <Typography variant="h6" gutterBottom>Statistics</Typography>
                        <Grid container spacing={2}>
                            {stats.map((stat, index) => (
                                <Grid item xs={6} key={index}>
                                    <Card>
                                        <CardContent sx={{ textAlign: 'center' }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'center', color: 'primary.main' }}>{stat.icon}</Box>
                                            <Typography variant="h6">{stat.value}</Typography>
                                            <Typography variant="caption" color="text.secondary">{stat.label}</Typography>
                                        </CardContent>
                                    </Card>
                                </Grid>
                            ))}
                        </Grid>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 0 }}>
                        <Tabs value={tabValue} onChange={(e, v) => setTabValue(v)} sx={{ borderBottom: 1, borderColor: 'divider' }}>
                            <Tab label="Overview" />
                            <Tab label="Rooms" />
                            <Tab label="Staff" />
                        </Tabs>
                        <Box sx={{ p: 3 }}>
                            <TabPanel value={tabValue} index={0}>
                                <Typography variant="subtitle1" gutterBottom>Description</Typography>
                                <Typography variant="body2" paragraph>{hostel.description || 'No description available'}</Typography>
                                <Typography variant="subtitle1" gutterBottom>Amenities</Typography>
                                <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                    {hostel.amenities?.split(',').map((amenity, index) => (
                                        <Chip key={index} label={amenity.trim()} size="small" />
                                    ))}
                                    {!hostel.amenities && <Typography variant="body2" color="text.secondary">No amenities listed</Typography>}
                                </Box>
                            </TabPanel>
                            <TabPanel value={tabValue} index={1}>
                                {hostel.rooms?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Room Number</TableCell>
                                                    <TableCell>Capacity</TableCell>
                                                    <TableCell>Status</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {hostel.rooms.map((room) => (
                                                    <TableRow key={room.id}>
                                                        <TableCell>{room.roomNumber || room.number}</TableCell>
                                                        <TableCell>{room.capacity}</TableCell>
                                                        <TableCell>{room.status}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No rooms found</Typography>
                                )}
                            </TabPanel>
                            <TabPanel value={tabValue} index={2}>
                                {hostel.staff?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Name</TableCell>
                                                    <TableCell>Designation</TableCell>
                                                    <TableCell>Email</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {hostel.staff.map((staff) => (
                                                    <TableRow key={staff.id}>
                                                        <TableCell>{staff.fullName}</TableCell>
                                                        <TableCell>{staff.designation}</TableCell>
                                                        <TableCell>{staff.email}</TableCell>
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
