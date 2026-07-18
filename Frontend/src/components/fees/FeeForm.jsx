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
import { feeService } from '../../services/fee.service';
import { studentService } from '../../services/student.service';

const FeeForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        amount: 0,
        dueDate: '',
        feeType: '',
        description: '',
        isRecurring: false,
        frequency: 'MONTHLY',
        numberOfMonths: 1,
    });

    useEffect(() => {
        fetchStudents();
        if (isEdit) {
            fetchFee();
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

    const fetchFee = async () => {
        setLoading(true);
        try {
            const data = await feeService.getById(id);
            setFormData(data);
        } catch (error) {
            setError('Failed to load fee details');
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
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        if (formData.amount <= 0) {
            setError('Amount must be greater than 0');
            setSaving(false);
            return;
        }

        try {
            if (isEdit) {
                await feeService.update(id, formData);
            } else {
                await feeService.generate(formData);
            }
            setSuccess(true);
            setTimeout(() => navigate('/fees'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save fee');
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
                <IconButton onClick={() => navigate('/fees')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Fee' : 'Generate Fee'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Fee saved successfully!</Alert>}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Student</InputLabel>
                                <Select
                                    name="studentId"
                                    value={formData.studentId}
                                    onChange={handleChange}
                                    label="Student"
                                    required
                                    disabled={isEdit}
                                >
                                    {students.map((student) => (
                                        <MenuItem key={student.id} value={student.id}>
                                            {student.fullName} ({student.studentId})
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Amount"
                                name="amount"
                                type="number"
                                value={formData.amount}
                                onChange={handleChange}
                                required
                                InputProps={{ startAdornment: '₹' }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Due Date"
                                name="dueDate"
                                type="date"
                                value={formData.dueDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Fee Type</InputLabel>
                                <Select
                                    name="feeType"
                                    value={formData.feeType}
                                    onChange={handleChange}
                                    label="Fee Type"
                                    required
                                >
                                    <MenuItem value="HOSTEL_FEE">Hostel Fee</MenuItem>
                                    <MenuItem value="MESS_FEE">Mess Fee</MenuItem>
                                    <MenuItem value="MAINTENANCE_FEE">Maintenance Fee</MenuItem>
                                    <MenuItem value="LATE_FEE">Late Fee</MenuItem>
                                    <MenuItem value="OTHER">Other</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Description"
                                name="description"
                                multiline
                                rows={2}
                                value={formData.description}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Frequency</InputLabel>
                                <Select
                                    name="frequency"
                                    value={formData.frequency}
                                    onChange={handleChange}
                                    label="Frequency"
                                >
                                    <MenuItem value="MONTHLY">Monthly</MenuItem>
                                    <MenuItem value="QUARTERLY">Quarterly</MenuItem>
                                    <MenuItem value="YEARLY">Yearly</MenuItem>
                                    <MenuItem value="ONE_TIME">One Time</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Number of Months"
                                name="numberOfMonths"
                                type="number"
                                value={formData.numberOfMonths}
                                onChange={handleChange}
                                InputProps={{ inputProps: { min: 1 } }}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Recurring</InputLabel>
                                <Select
                                    name="isRecurring"
                                    value={formData.isRecurring ? 'true' : 'false'}
                                    onChange={(e) => setFormData(prev => ({
                                        ...prev,
                                        isRecurring: e.target.value === 'true'
                                    }))}
                                    label="Recurring"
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
                            {isEdit ? 'Update' : 'Generate'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/fees')}
                        >
                            Cancel
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default FeeForm;