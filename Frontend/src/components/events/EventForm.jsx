import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    CircularProgress,
    Divider,
    IconButton,
} from '@mui/material';
import { ArrowBack, Save, Cancel } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { eventService } from '../../services/event.service';
import { hostelService } from '../../services/hostel.service';

const EventForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [hostels, setHostels] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        description: '',
        eventDate: '',
        endDate: '',
        location: '',
        hostelId: '',
        capacity: '',
        eventType: '',
        contactPerson: '',
        contactNumber: '',
        isActive: true,
    });

    useEffect(() => {
        fetchHostels();
        if (isEdit) {
            fetchEvent();
        }
    }, [id]);

    const fetchHostels = async () => {
        try {
            const data = await hostelService.getAll();
            setHostels(data);
        } catch (error) {
            console.error('Error fetching hostels:', error);
        }
    };

    const fetchEvent = async () => {
        setLoading(true);
        try {
            const data = await eventService.getById(id);
            setFormData(data);
        } catch (error) {
            setError('Failed to load event');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        if (new Date(formData.eventDate) < new Date()) {
            setError('Event date must be in the future');
            setSaving(false);
            return;
        }

        try {
            if (isEdit) {
                await eventService.update(id, formData);
            } else {
                await eventService.create(formData);
            }
            setSuccess(true);
            setTimeout(() => navigate('/events'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save event');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <IconButton onClick={() => navigate('/events')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Event' : 'Create New Event'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Event saved successfully!</Alert>}

                <form onSubmit={handleSubmit}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Event Details</Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Event Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                name="description"
                                multiline
                                rows={3}
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Event Date & Time"
                                name="eventDate"
                                type="datetime-local"
                                value={formData.eventDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="End Date & Time"
                                name="endDate"
                                type="datetime-local"
                                value={formData.endDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Location"
                                name="location"
                                value={formData.location}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Capacity"
                                name="capacity"
                                type="number"
                                value={formData.capacity}
                                onChange={handleChange}
                                InputProps={{ inputProps: { min: 1 } }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Event Type</InputLabel>
                                <Select
                                    name="eventType"
                                    value={formData.eventType}
                                    onChange={handleChange}
                                    label="Event Type"
                                >
                                    <MenuItem value="SEMINAR">Seminar</MenuItem>
                                    <MenuItem value="WORKSHOP">Workshop</MenuItem>
                                    <MenuItem value="SPORTS">Sports</MenuItem>
                                    <MenuItem value="CULTURAL">Cultural</MenuItem>
                                    <MenuItem value="MEETING">Meeting</MenuItem>
                                    <MenuItem value="OTHER">Other</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Hostel</InputLabel>
                                <Select
                                    name="hostelId"
                                    value={formData.hostelId}
                                    onChange={handleChange}
                                    label="Hostel"
                                >
                                    <MenuItem value="">All Hostels</MenuItem>
                                    {hostels.map((hostel) => (
                                        <MenuItem key={hostel.id} value={hostel.id}>
                                            {hostel.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Contact Person"
                                name="contactPerson"
                                value={formData.contactPerson}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Contact Number"
                                name="contactNumber"
                                value={formData.contactNumber}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Status</InputLabel>
                                <Select
                                    name="isActive"
                                    value={formData.isActive ? 'true' : 'false'}
                                    onChange={(e) => setFormData(prev => ({
                                        ...prev,
                                        isActive: e.target.value === 'true'
                                    }))}
                                    label="Status"
                                >
                                    <MenuItem value="true">Active</MenuItem>
                                    <MenuItem value="false">Inactive</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                    </Grid>

                    <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={saving}
                            startIcon={saving ? <CircularProgress size={20} /> : <Save />}
                        >
                            {isEdit ? 'Update' : 'Create'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/events')}
                        >
                            Cancel
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default EventForm;
