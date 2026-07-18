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
import { noticeService } from '../../services/notice.service';
import { hostelService } from '../../services/hostel.service';
import { useAuth } from '../../hooks/useAuth';

const NoticeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [hostels, setHostels] = useState([]);
    const [formData, setFormData] = useState({
        title: '',
        content: '',
        hostelId: '',
        publishedDate: new Date().toISOString().split('T')[0],
        expiryDate: '',
        priority: 'MEDIUM',
        isActive: true,
    });

    useEffect(() => {
        fetchHostels();
        if (isEdit) {
            fetchNotice();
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

    const fetchNotice = async () => {
        setLoading(true);
        try {
            const data = await noticeService.getById(id);
            setFormData(data);
        } catch (error) {
            setError('Failed to load notice');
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

        try {
            const data = {
                ...formData,
                createdBy: user?.id,
            };
            if (isEdit) {
                await noticeService.update(id, data);
            } else {
                await noticeService.create(data);
            }
            setSuccess(true);
            setTimeout(() => navigate('/notices'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save notice');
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
                <IconButton onClick={() => navigate('/notices')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Notice' : 'Post New Notice'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Notice saved successfully!</Alert>}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Title"
                                name="title"
                                value={formData.title}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Content"
                                name="content"
                                multiline
                                rows={6}
                                value={formData.content}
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
                            <FormControl fullWidth>
                                <InputLabel>Priority</InputLabel>
                                <Select
                                    name="priority"
                                    value={formData.priority}
                                    onChange={handleChange}
                                    label="Priority"
                                >
                                    <MenuItem value="HIGH">High</MenuItem>
                                    <MenuItem value="MEDIUM">Medium</MenuItem>
                                    <MenuItem value="LOW">Low</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Published Date"
                                name="publishedDate"
                                type="date"
                                value={formData.publishedDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Expiry Date"
                                name="expiryDate"
                                type="date"
                                value={formData.expiryDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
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
                            {isEdit ? 'Update' : 'Post'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/notices')}
                        >
                            Cancel
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default NoticeForm;