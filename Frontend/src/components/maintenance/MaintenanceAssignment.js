import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    TextField,
    Button,
    Alert,
    CircularProgress,
    Card,
    CardContent,
    Chip,
    Divider,
    Avatar,
} from '@mui/material';
import {
    ArrowBack,
    Assignment,
    Cancel,
    Person,
    CheckCircle,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { maintenanceService } from '../../services/maintenance.service';
import { staffService } from '../../services/staff.service';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const MaintenanceAssignment = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [request, setRequest] = useState(null);
    const [staff, setStaff] = useState([]);
    const [formData, setFormData] = useState({
        staffId: '',
        remarks: '',
    });

    useEffect(() => {
        fetchData();
    }, [id]);

    const fetchData = async () => {
        setLoading(true);
        try {
            const [requestData, staffData] = await Promise.all([
                maintenanceService.getById(id),
                staffService.getAll({ isActive: true }),
            ]);
            setRequest(requestData);
            setStaff(staffData);
        } catch (error) {
            setError('Failed to load data');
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

        if (!formData.staffId) {
            setError('Please select a staff member');
            setSaving(false);
            return;
        }

        try {
            await maintenanceService.assign(id, {
                staffId: formData.staffId,
                remarks: formData.remarks,
            });
            setSuccess(true);
            setTimeout(() => navigate('/maintenance'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to assign request');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!request) return <Typography>Request not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <IconButton onClick={() => navigate(`/maintenance/${id}`)}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Assign Maintenance Request
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={7}>
                    <Paper sx={{ p: 3 }}>
                        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                        {success && <Alert severity="success" sx={{ mb: 3 }}>Assigned successfully!</Alert>}

                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <FormControl fullWidth>
                                        <InputLabel>Assign To</InputLabel>
                                        <Select
                                            name="staffId"
                                            value={formData.staffId}
                                            onChange={handleChange}
                                            label="Assign To"
                                            required
                                        >
                                            {staff.map((member) => (
                                                <MenuItem key={member.id} value={member.id}>
                                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                        <Avatar sx={{ width: 24, height: 24 }}>
                                                            {member.fullName?.charAt(0)}
                                                        </Avatar>
                                                        {member.fullName} - {member.designation}
                                                    </Box>
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Remarks"
                                        name="remarks"
                                        multiline
                                        rows={3}
                                        value={formData.remarks}
                                        onChange={handleChange}
                                        placeholder="Additional instructions for the assigned staff"
                                    />
                                </Grid>
                            </Grid>

                            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={saving}
                                    startIcon={saving ? <CircularProgress size={20} /> : <Assignment />}
                                >
                                    Assign Request
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Cancel />}
                                    onClick={() => navigate('/maintenance')}
                                >
                                    Cancel
                                </Button>
                            </Box>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={5}>
                    <Card>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Request Details
                            </Typography>
                            <Divider sx={{ mb: 2 }} />

                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Box>
                                    <Typography color="text.secondary" variant="caption">
                                        Title
                                    </Typography>
                                    <Typography fontWeight={500}>{request.title}</Typography>
                                </Box>

                                <Box>
                                    <Typography color="text.secondary" variant="caption">
                                        Description
                                    </Typography>
                                    <Typography variant="body2">{request.description}</Typography>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Box>
                                        <Typography color="text.secondary" variant="caption">
                                            Room
                                        </Typography>
                                        <Typography fontWeight={500}>{request.roomNumber}</Typography>
                                    </Box>
                                    <Box>
                                        <Typography color="text.secondary" variant="caption">
                                            Priority
                                        </Typography>
                                        <Chip
                                            label={request.priority}
                                            size="small"
                                            sx={{
                                                backgroundColor: request.priority === 'URGENT' ? '#d32f2f' :
                                                    request.priority === 'HIGH' ? '#f44336' :
                                                        request.priority === 'MEDIUM' ? '#ff9800' : '#4caf50',
                                                color: '#fff',
                                            }}
                                        />
                                    </Box>
                                </Box>

                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Box>
                                        <Typography color="text.secondary" variant="caption">
                                            Reported By
                                        </Typography>
                                        <Typography fontWeight={500}>{request.reportedByName}</Typography>
                                    </Box>
                                    <Box>
                                        <Typography color="text.secondary" variant="caption">
                                            Date
                                        </Typography>
                                        <Typography fontWeight={500}>{formatDate(request.createdAt)}</Typography>
                                    </Box>
                                </Box>

                                <Box>
                                    <Typography color="text.secondary" variant="caption">
                                        Current Status
                                    </Typography>
                                    <Chip
                                        label={request.status}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(request.status),
                                            color: '#fff',
                                        }}
                                    />
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        </Box>
    );
};

export default MaintenanceAssignment;
