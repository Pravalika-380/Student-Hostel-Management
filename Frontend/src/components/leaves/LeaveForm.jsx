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
import { ArrowBack, Save, Cancel, Event } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { leaveService } from '../../services/leave.service';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';
import { LEAVE_TYPE } from '../../utils/constants';
import { formatDate } from '../../utils/helpers';

const LeaveForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const { user } = useAuth();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        studentId: user?.role === 'STUDENT' ? user.id : '',
        leaveType: '',
        fromDate: '',
        toDate: '',
        reason: '',
        address: '',
        contactNumber: '',
    });

    useEffect(() => {
        fetchStudents();
        if (isEdit) {
            fetchLeave();
        }
    }, [id]);

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll();
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const fetchLeave = async () => {
        setLoading(true);
        try {
            const data = await leaveService.getById(id);
            setFormData(data);
        } catch (error) {
            setError('Failed to load leave request');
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

        if (new Date(formData.fromDate) > new Date(formData.toDate)) {
            setError('From date cannot be after to date');
            setSaving(false);
            return;
        }

        try {
            if (isEdit) {
                await leaveService.update(id, formData);
            } else {
                await leaveService.create(formData);
            }
            setSuccess(true);
            setTimeout(() => navigate('/leaves'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save leave request');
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
                <IconButton onClick={() => navigate('/leaves')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Leave Request' : 'New Leave Request'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Leave request saved successfully!</Alert>}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        {user?.role !== 'STUDENT' && (
                            <Grid item xs={12} sm={6}>
                                <FormControl fullWidth>
                                    <InputLabel>Student</InputLabel>
                                    <Select
                                        name="studentId"
                                        value={formData.studentId}
                                        onChange={handleChange}
                                        label="Student"
                                        required
                                    >
                                        {students.map((student) => (
                                            <MenuItem key={student.id} value={student.id}>
                                                {student.fullName} ({student.studentId})
                                            </MenuItem>
                                        ))}
                                    </Select>
                                </FormControl>
                            </Grid>
                        )}
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Leave Type</InputLabel>
                                <Select
                                    name="leaveType"
                                    value={formData.leaveType}
                                    onChange={handleChange}
                                    label="Leave Type"
                                    required
                                >
                                    <MenuItem value="CASUAL">Casual</MenuItem>
                                    <MenuItem value="SICK">Sick</MenuItem>
                                    <MenuItem value="EMERGENCY">Emergency</MenuItem>
                                    <MenuItem value="WEEKEND">Weekend</MenuItem>
                                    <MenuItem value="OTHER">Other</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="From Date"
                                name="fromDate"
                                type="date"
                                value={formData.fromDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="To Date"
                                name="toDate"
                                type="date"
                                value={formData.toDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                                required
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Reason"
                                name="reason"
                                multiline
                                rows={3}
                                value={formData.reason}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Address During Leave"
                                name="address"
                                value={formData.address}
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
                    </Grid>

                    <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                        <Button
                            type="submit"
                            variant="contained"
                            disabled={saving}
                            startIcon={saving ? <CircularProgress size={20} /> : <Save />}
                        >
                            {isEdit ? 'Update' : 'Submit'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/leaves')}
                        >
                            Cancel
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default LeaveForm;
