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
    Avatar,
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
    CalendarToday,
    LocationOn,
    People,
    Person,
    Email,
    Phone,
    Event as EventIcon,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { eventService } from '../../services/event.service';
import { formatDate, formatDateTime } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const EventDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [event, setEvent] = useState(null);
    const [error, setError] = useState('');
    const [registrations, setRegistrations] = useState([]);

    useEffect(() => {
        fetchEvent();
        fetchRegistrations();
    }, [id]);

    const fetchEvent = async () => {
        setLoading(true);
        try {
            const data = await eventService.getById(id);
            setEvent(data);
        } catch (error) {
            setError('Failed to load event details');
        } finally {
            setLoading(false);
        }
    };

    const fetchRegistrations = async () => {
        try {
            const data = await eventService.getRegistrations(id);
            setRegistrations(data);
        } catch (error) {
            console.error('Error fetching registrations:', error);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this event?')) {
            try {
                await eventService.delete(id);
                navigate('/events');
            } catch (error) {
                setError('Failed to delete event');
            }
        }
    };

    const handleRegister = async () => {
        try {
            await eventService.register({ eventId: id });
            fetchRegistrations();
        } catch (error) {
            setError('Failed to register for event');
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!event) return <Typography>Event not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/events')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {event.title}
                    </Typography>
                    <Chip
                        label={new Date(event.eventDate) > new Date() ? 'Upcoming' : 'Past'}
                        size="small"
                        sx={{
                            backgroundColor: new Date(event.eventDate) > new Date() ? '#4caf50' : '#9e9e9e',
                            color: '#fff',
                        }}
                    />
                </Box>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/events/${id}/edit`)}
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
                                <EventIcon sx={{ fontSize: 40 }} />
                            </Avatar>
                            <Typography variant="h5" sx={{ mt: 2 }}>{event.title}</Typography>
                            <Typography color="text.secondary">{event.eventType || 'General'}</Typography>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <CalendarToday color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Date & Time</Typography>
                                    <Typography>{formatDateTime(event.eventDate)}</Typography>
                                </Box>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <LocationOn color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Location</Typography>
                                    <Typography>{event.location}</Typography>
                                </Box>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <People color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Capacity</Typography>
                                    <Typography>{event.capacity || 'Unlimited'} spots</Typography>
                                </Box>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Person color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Organized By</Typography>
                                    <Typography>{event.organizedByName || 'Admin'}</Typography>
                                </Box>
                            </Box>
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box>
                            <Typography variant="subtitle2" gutterBottom>Status</Typography>
                            <Box sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                <Chip
                                    label={event.isActive ? 'Active' : 'Inactive'}
                                    sx={{
                                        backgroundColor: event.isActive ? '#4caf50' : '#f44336',
                                        color: '#fff',
                                    }}
                                />
                                {event.capacity && event.capacity - registrations.length > 0 ? (
                                    <Chip
                                        label={`${event.capacity - registrations.length} spots available`}
                                        sx={{ backgroundColor: '#2196f3', color: '#fff' }}
                                    />
                                ) : event.capacity && event.capacity - registrations.length === 0 ? (
                                    <Chip label="Fully Booked" sx={{ backgroundColor: '#ff9800', color: '#fff' }} />
                                ) : null}
                            </Box>
                        </Box>

                        {event.capacity && event.capacity - registrations.length > 0 && (
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handleRegister}
                                sx={{ mt: 2 }}
                            >
                                Register for Event
                            </Button>
                        )}
                    </Paper>
                </Grid>

                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 0 }}>
                        <Box sx={{ p: 3 }}>
                            <Typography variant="h6" gutterBottom>Description</Typography>
                            <Typography variant="body2" paragraph>
                                {event.description || 'No description available'}
                            </Typography>

                            <Divider sx={{ my: 3 }} />

                            <Typography variant="h6" gutterBottom>
                                Registrations ({registrations.length})
                            </Typography>
                            {registrations.length === 0 ? (
                                <Typography color="text.secondary" sx={{ py: 2 }}>
                                    No registrations yet
                                </Typography>
                            ) : (
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Student</TableCell>
                                                <TableCell>Student ID</TableCell>
                                                <TableCell>Registered On</TableCell>
                                                <TableCell>Status</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {registrations.map((registration) => (
                                                <TableRow key={registration.id}>
                                                    <TableCell>{registration.studentName}</TableCell>
                                                    <TableCell>{registration.studentId}</TableCell>
                                                    <TableCell>{formatDate(registration.createdAt)}</TableCell>
                                                    <TableCell>
                                                        <Chip
                                                            label={registration.status}
                                                            size="small"
                                                            sx={{
                                                                backgroundColor: registration.status === 'CONFIRMED' ? '#4caf50' : '#ff9800',
                                                                color: '#fff',
                                                            }}
                                                        />
                                                    </TableCell>
                                                </TableRow>
                                            ))}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            )}
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default EventDetails;
