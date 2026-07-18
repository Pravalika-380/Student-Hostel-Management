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
    Chip,
} from '@mui/material';
import { ArrowBack, Save, Cancel, Bed } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { roomService } from '../../services/room.service';
import { hostelService } from '../../services/hostel.service';
import { ROOM_STATUS } from '../../utils/constants';

const blockService = {
    async getByHostel(hostelId) {
        if (!hostelId) return [];
        const data = await hostelService.getBlocks(hostelId);
        return Array.isArray(data) ? data : [];
    },
};

const RoomForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [hostels, setHostels] = useState([]);
    const [blocks, setBlocks] = useState([]);
    const [formData, setFormData] = useState({
        roomNumber: '',
        capacity: 1,
        rentPerBed: 0,
        blockId: '',
        hostelId: '',
        floorNumber: '',
        amenities: '',
        hasAttachedBathroom: false,
        hasBalcony: false,
        isAirConditioned: false,
        roomType: 'STANDARD',
        roomSize: '',
    });

    useEffect(() => {
        fetchHostels();
        if (isEdit) {
            fetchRoom();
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

    const fetchBlocks = async (hostelId) => {
        try {
            const data = await blockService.getByHostel(hostelId);
            setBlocks(data);
        } catch (error) {
            console.error('Error fetching blocks:', error);
        }
    };

    const fetchRoom = async () => {
        setLoading(true);
        try {
            const data = await roomService.getById(id);
            setFormData(data);
            if (data.hostelId) {
                fetchBlocks(data.hostelId);
            }
        } catch (error) {
            setError('Failed to load room data');
        } finally {
            setLoading(false);
        }
    };

    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: type === 'checkbox' ? checked : value,
        }));
        setError('');

        if (name === 'hostelId') {
            fetchBlocks(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            if (isEdit) {
                await roomService.update(id, formData);
            } else {
                await roomService.create(formData);
            }
            setSuccess(true);
            setTimeout(() => navigate('/rooms'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save room');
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
                <IconButton onClick={() => navigate('/rooms')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Room' : 'Add New Room'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Room saved successfully!</Alert>}

                <form onSubmit={handleSubmit}>
                    <Typography variant="h6" sx={{ mb: 2 }}>Room Information</Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Room Number"
                                name="roomNumber"
                                value={formData.roomNumber}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Hostel</InputLabel>
                                <Select
                                    name="hostelId"
                                    value={formData.hostelId}
                                    onChange={handleChange}
                                    label="Hostel"
                                    required
                                >
                                    <MenuItem value="">Select Hostel</MenuItem>
                                    {hostels.map((hostel) => (
                                        <MenuItem key={hostel.id} value={hostel.id}>
                                            {hostel.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Block</InputLabel>
                                <Select
                                    name="blockId"
                                    value={formData.blockId}
                                    onChange={handleChange}
                                    label="Block"
                                >
                                    <MenuItem value="">Select Block</MenuItem>
                                    {blocks.map((block) => (
                                        <MenuItem key={block.id} value={block.id}>
                                            {block.name}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Floor Number"
                                name="floorNumber"
                                type="number"
                                value={formData.floorNumber}
                                onChange={handleChange}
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
                                required
                                InputProps={{ inputProps: { min: 1 } }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Rent per Bed"
                                name="rentPerBed"
                                type="number"
                                value={formData.rentPerBed}
                                onChange={handleChange}
                                InputProps={{ startAdornment: '₹' }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Room Type</InputLabel>
                                <Select
                                    name="roomType"
                                    value={formData.roomType}
                                    onChange={handleChange}
                                    label="Room Type"
                                >
                                    <MenuItem value="STANDARD">Standard</MenuItem>
                                    <MenuItem value="DELUXE">Deluxe</MenuItem>
                                    <MenuItem value="PREMIUM">Premium</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Room Size (sq ft)"
                                name="roomSize"
                                type="number"
                                value={formData.roomSize}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Amenities"
                                name="amenities"
                                multiline
                                rows={2}
                                value={formData.amenities}
                                onChange={handleChange}
                                placeholder="Separate amenities with commas"
                            />
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" sx={{ mb: 2 }}>Features</Typography>
                    <Grid container spacing={2}>
                        <Grid item xs={12} sm={4}>
                            <FormControl fullWidth>
                                <InputLabel>Attached Bathroom</InputLabel>
                                <Select
                                    name="hasAttachedBathroom"
                                    value={formData.hasAttachedBathroom ? 'true' : 'false'}
                                    onChange={(e) => setFormData(prev => ({
                                        ...prev,
                                        hasAttachedBathroom: e.target.value === 'true'
                                    }))}
                                    label="Attached Bathroom"
                                >
                                    <MenuItem value="false">No</MenuItem>
                                    <MenuItem value="true">Yes</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <FormControl fullWidth>
                                <InputLabel>Balcony</InputLabel>
                                <Select
                                    name="hasBalcony"
                                    value={formData.hasBalcony ? 'true' : 'false'}
                                    onChange={(e) => setFormData(prev => ({
                                        ...prev,
                                        hasBalcony: e.target.value === 'true'
                                    }))}
                                    label="Balcony"
                                >
                                    <MenuItem value="false">No</MenuItem>
                                    <MenuItem value="true">Yes</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <FormControl fullWidth>
                                <InputLabel>Air Conditioned</InputLabel>
                                <Select
                                    name="isAirConditioned"
                                    value={formData.isAirConditioned ? 'true' : 'false'}
                                    onChange={(e) => setFormData(prev => ({
                                        ...prev,
                                        isAirConditioned: e.target.value === 'true'
                                    }))}
                                    label="Air Conditioned"
                                >
                                    <MenuItem value="false">No</MenuItem>
                                    <MenuItem value="true">Yes</MenuItem>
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
                            {isEdit ? 'Update' : 'Save'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/rooms')}
                        >
                            Cancel
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default RoomForm;