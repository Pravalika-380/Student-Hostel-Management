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
    Avatar,
    LinearProgress,
} from '@mui/material';
import {
    ArrowBack,
    Edit,
    Delete,
    Bed,
    People,
    AttachMoney,
    CheckCircle,
    Cancel,
    LocationOn,
    Home,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { roomService } from '../../services/room.service';
import { formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const TabPanel = ({ children, value, index }) => (
    <Box hidden={value !== index} sx={{ py: 2 }}>
        {value === index && children}
    </Box>
);

const RoomDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [room, setRoom] = useState(null);
    const [tabValue, setTabValue] = useState(0);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchRoom();
    }, [id]);

    const fetchRoom = async () => {
        setLoading(true);
        try {
            const data = await roomService.getById(id);
            setRoom(data);
        } catch (error) {
            setError('Failed to load room details');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this room?')) {
            try {
                await roomService.delete(id);
                navigate('/rooms');
            } catch (error) {
                console.error('Error deleting room:', error);
            }
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!room) return <Typography>Room not found</Typography>;

    const occupancyRate = room.capacity > 0 ? (room.occupied / room.capacity) * 100 : 0;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/rooms')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        Room {room.roomNumber}
                    </Typography>
                    <Chip
                        label={room.status}
                        size="small"
                        sx={{
                            backgroundColor: room.status === 'AVAILABLE' ? '#4caf50' :
                                room.status === 'OCCUPIED' ? '#ff9800' : '#f44336',
                            color: '#fff',
                        }}
                    />
                </Box>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/rooms/${id}/edit`)}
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
                        <Box sx={{ textAlign: 'center', mb: 3 }}>
                            <Avatar sx={{ width: 80, height: 80, mx: 'auto', bgcolor: 'primary.main' }}>
                                <Bed sx={{ fontSize: 40 }} />
                            </Avatar>
                            <Typography variant="h4" sx={{ mt: 2 }}>Room {room.roomNumber}</Typography>
                            <Typography color="text.secondary">{room.hostelName}</Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Block:</Typography>
                                <Typography fontWeight={500}>{room.blockName || 'N/A'}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Floor:</Typography>
                                <Typography fontWeight={500}>{room.floorNumber || 'N/A'}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Capacity:</Typography>
                                <Typography fontWeight={500}>{room.capacity}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Occupied:</Typography>
                                <Typography fontWeight={500}>{room.occupied}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                <Typography color="text.secondary">Rent:</Typography>
                                <Typography fontWeight={500}>{formatCurrency(room.rentPerBed)}</Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box>
                            <Typography variant="subtitle2" gutterBottom>
                                Occupancy Rate
                            </Typography>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{ flexGrow: 1 }}>
                                    <LinearProgress
                                        variant="determinate"
                                        value={occupancyRate}
                                        sx={{
                                            height: 10,
                                            borderRadius: 5,
                                            backgroundColor: '#e0e0e0',
                                            '& .MuiLinearProgress-bar': {
                                                backgroundColor: occupancyRate > 80 ? '#f44336' :
                                                    occupancyRate > 60 ? '#ff9800' : '#4caf50',
                                            },
                                        }}
                                    />
                                </Box>
                                <Typography variant="body2" sx={{ fontWeight: 500, minWidth: 50 }}>
                                    {occupancyRate.toFixed(0)}%
                                </Typography>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box>
                            <Typography variant="subtitle2" gutterBottom>
                                Amenities
                            </Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                {room.amenities?.split(',').map((amenity, index) => (
                                    <Chip key={index} label={amenity.trim()} size="small" />
                                ))}
                                {!room.amenities && (
                                    <Typography variant="body2" color="text.secondary">
                                        No amenities listed
                                    </Typography>
                                )}
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 0 }}>
                        <Tabs
                            value={tabValue}
                            onChange={(e, v) => setTabValue(v)}
                            sx={{ borderBottom: 1, borderColor: 'divider' }}
                        >
                            <Tab label="Beds" />
                            <Tab label="Students" />
                            <Tab label="Maintenance" />
                        </Tabs>

                        <Box sx={{ p: 3 }}>
                            <TabPanel value={tabValue} index={0}>
                                {room.beds?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Bed Number</TableCell>
                                                    <TableCell>Status</TableCell>
                                                    <TableCell>Student</TableCell>
                                                    <TableCell>Student ID</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {room.beds.map((bed) => (
                                                    <TableRow key={bed.id}>
                                                        <TableCell>{bed.bedNumber}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={bed.status}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: bed.status === 'AVAILABLE' ? '#4caf50' : '#ff9800',
                                                                    color: '#fff',
                                                                }}
                                                            />
                                                        </TableCell>
                                                        <TableCell>{bed.studentName || '-'}</TableCell>
                                                        <TableCell>{bed.studentId || '-'}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No beds found</Typography>
                                )}
                            </TabPanel>

                            <TabPanel value={tabValue} index={1}>
                                {room.students?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Student Name</TableCell>
                                                    <TableCell>Student ID</TableCell>
                                                    <TableCell>Course</TableCell>
                                                    <TableCell>Semester</TableCell>
                                                    <TableCell>Bed</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {room.students.map((student) => (
                                                    <TableRow key={student.id}>
                                                        <TableCell>{student.fullName}</TableCell>
                                                        <TableCell>{student.studentId}</TableCell>
                                                        <TableCell>{student.course}</TableCell>
                                                        <TableCell>{student.semester}</TableCell>
                                                        <TableCell>{student.bedNumber || '-'}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No students assigned</Typography>
                                )}
                            </TabPanel>

                            <TabPanel value={tabValue} index={2}>
                                {room.maintenance?.length > 0 ? (
                                    <TableContainer>
                                        <Table>
                                            <TableHead>
                                                <TableRow>
                                                    <TableCell>Title</TableCell>
                                                    <TableCell>Status</TableCell>
                                                    <TableCell>Assigned To</TableCell>
                                                    <TableCell>Created</TableCell>
                                                </TableRow>
                                            </TableHead>
                                            <TableBody>
                                                {room.maintenance.map((request) => (
                                                    <TableRow key={request.id}>
                                                        <TableCell>{request.title}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={request.status}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: request.status === 'COMPLETED' ? '#4caf50' :
                                                                        request.status === 'IN_PROGRESS' ? '#2196f3' : '#ff9800',
                                                                    color: '#fff',
                                                                }}
                                                            />
                                                        </TableCell>
                                                        <TableCell>{request.assignedTo || '-'}</TableCell>
                                                        <TableCell>{new Date(request.createdAt).toLocaleDateString()}</TableCell>
                                                    </TableRow>
                                                ))}
                                            </TableBody>
                                        </Table>
                                    </TableContainer>
                                ) : (
                                    <Typography color="text.secondary">No maintenance requests</Typography>
                                )}
                            </TabPanel>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default RoomDetails;
