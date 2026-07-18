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
import { ArrowBack, Save, Cancel, QrCode } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { visitorService } from '../../services/visitor.service';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

const VisitorForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { user } = useAuth();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        visitorName: '',
        phoneNumber: '',
        relation: '',
        purpose: '',
        studentId: user?.role === 'STUDENT' ? user.id : '',
        idProof: '',
        idNumber: '',
        vehicleNumber: '',
        expectedCheckOut: '',
    });

    useEffect(() => {
        fetchStudents();
        if (isEdit) {
            fetchVisitor();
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

    const fetchVisitor = async () => {
        setLoading(true);
        try {
            const data = await visitorService.getById(id);
            setFormData(data);
        } catch (error) {
            setError('Failed to load visitor details');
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
            if (isEdit) {
                await visitorService.update(id, formData);
            } else {
                await visitorService.create(formData);
            }
            setSuccess(true);
            setTimeout(() => navigate('/visitors'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save visitor');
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
                <IconButton onClick={() => navigate('/visitors')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Visitor' : 'Register Visitor'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Visitor saved successfully!</Alert>}

                <form onSubmit={handleSubmit}>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Visitor Name"
                                name="visitorName"
                                value={formData.visitorName}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Phone Number"
                                name="phoneNumber"
                                value={formData.phoneNumber}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Relation"
                                name="relation"
                                value={formData.relation}
                                onChange={handleChange}
                                placeholder="e.g., Father, Mother, Friend"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Purpose of Visit"
                                name="purpose"
                                value={formData.purpose}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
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
                            <TextField
                                fullWidth
                                label="ID Proof Type"
                                name="idProof"
                                value={formData.idProof}
                                onChange={handleChange}
                                placeholder="e.g., Aadhar, Passport, Driving License"
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="ID Number"
                                name="idNumber"
                                value={formData.idNumber}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Vehicle Number"
                                name="vehicleNumber"
                                value={formData.vehicleNumber}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Expected Check Out"
                                name="expectedCheckOut"
                                type="datetime-local"
                                value={formData.expectedCheckOut}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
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
                            {isEdit ? 'Update' : 'Register'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/visitors')}
                        >
                            Cancel
                        </Button>
                        {!isEdit && (
                            <Button
                                variant="outlined"
                                startIcon={<QrCode />}
                            >
                                Generate QR
                            </Button>
                        )}
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default VisitorForm;
