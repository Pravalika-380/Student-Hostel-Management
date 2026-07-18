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
    Card,
    CardContent,
    Divider,
    IconButton,
} from '@mui/material';
import { ArrowBack, Save, Cancel } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService } from '../../services/student.service';
import { hostelService } from '../../services/hostel.service';
import { roomService } from '../../services/room.service';
import { useAuth } from '../../hooks/useAuth';
import { GENDER } from '../../utils/constants';

const StudentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const isEdit = Boolean(id);
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [hostels, setHostels] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        fullName: '',
        fatherName: '',
        motherName: '',
        phoneNumber: '',
        emergencyContact: '',
        email: '',
        gender: '',
        dateOfBirth: '',
        permanentAddress: '',
        currentAddress: '',
        course: '',
        semester: '',
        department: '',
        hostelId: '',
        roomId: '',
        bedId: '',
        bloodGroup: '',
        nationality: '',
        religion: '',
        admissionDate: new Date().toISOString().split('T')[0],
    });

    useEffect(() => {
        fetchHostels();
        if (isEdit) {
            fetchStudent();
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

    const fetchStudent = async () => {
        setLoading(true);
        try {
            const data = await studentService.getById(id);
            setFormData(data);
        } catch (error) {
            setError('Failed to load student data');
        } finally {
            setLoading(false);
        }
    };

    const fetchRooms = async (hostelId) => {
        try {
            const data = await roomService.getByHostel(hostelId);
            setRooms(data);
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');

        if (name === 'hostelId') {
            fetchRooms(value);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            if (isEdit) {
                await studentService.update(id, formData);
            } else {
                await studentService.create(formData);
            }
            setSuccess(true);
            setTimeout(() => navigate('/students'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to save student');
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
                <IconButton onClick={() => navigate('/students')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    {isEdit ? 'Edit Student' : 'Add New Student'}
                </Typography>
            </Box>

            <Paper sx={{ p: 3 }}>
                {error && (
                    <Alert severity="error" sx={{ mb: 3 }}>
                        {error}
                    </Alert>
                )}

                {success && (
                    <Alert severity="success" sx={{ mb: 3 }}>
                        Student saved successfully!
                    </Alert>
                )}

                <form onSubmit={handleSubmit}>
                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Personal Information
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Student ID"
                                name="studentId"
                                value={formData.studentId}
                                onChange={handleChange}
                                required
                                disabled={isEdit}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Full Name"
                                name="fullName"
                                value={formData.fullName}
                                onChange={handleChange}
                                required
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Father's Name"
                                name="fatherName"
                                value={formData.fatherName}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Mother's Name"
                                name="motherName"
                                value={formData.motherName}
                                onChange={handleChange}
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
                                label="Emergency Contact"
                                name="emergencyContact"
                                value={formData.emergencyContact}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Email"
                                name="email"
                                type="email"
                                value={formData.email}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Gender</InputLabel>
                                <Select
                                    name="gender"
                                    value={formData.gender}
                                    onChange={handleChange}
                                    label="Gender"
                                >
                                    {Object.values(GENDER).map((gender) => (
                                        <MenuItem key={gender} value={gender}>
                                            {gender.charAt(0) + gender.slice(1).toLowerCase()}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Date of Birth"
                                name="dateOfBirth"
                                type="date"
                                value={formData.dateOfBirth}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Blood Group</InputLabel>
                                <Select
                                    name="bloodGroup"
                                    value={formData.bloodGroup}
                                    onChange={handleChange}
                                    label="Blood Group"
                                >
                                    <MenuItem value="">None</MenuItem>
                                    <MenuItem value="A+">A+</MenuItem>
                                    <MenuItem value="A-">A-</MenuItem>
                                    <MenuItem value="B+">B+</MenuItem>
                                    <MenuItem value="B-">B-</MenuItem>
                                    <MenuItem value="AB+">AB+</MenuItem>
                                    <MenuItem value="AB-">AB-</MenuItem>
                                    <MenuItem value="O+">O+</MenuItem>
                                    <MenuItem value="O-">O-</MenuItem>
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Permanent Address"
                                name="permanentAddress"
                                multiline
                                rows={2}
                                value={formData.permanentAddress}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Current Address"
                                name="currentAddress"
                                multiline
                                rows={2}
                                value={formData.currentAddress}
                                onChange={handleChange}
                            />
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Academic Information
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Course"
                                name="course"
                                value={formData.course}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Semester"
                                name="semester"
                                value={formData.semester}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Department"
                                name="department"
                                value={formData.department}
                                onChange={handleChange}
                            />
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Admission Date"
                                name="admissionDate"
                                type="date"
                                value={formData.admissionDate}
                                onChange={handleChange}
                                InputLabelProps={{ shrink: true }}
                            />
                        </Grid>
                    </Grid>

                    <Divider sx={{ my: 3 }} />

                    <Typography variant="h6" sx={{ mb: 2 }}>
                        Room Assignment
                    </Typography>
                    <Grid container spacing={3}>
                        <Grid item xs={12} sm={6}>
                            <FormControl fullWidth>
                                <InputLabel>Hostel</InputLabel>
                                <Select
                                    name="hostelId"
                                    value={formData.hostelId}
                                    onChange={handleChange}
                                    label="Hostel"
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
                                <InputLabel>Room</InputLabel>
                                <Select
                                    name="roomId"
                                    value={formData.roomId}
                                    onChange={handleChange}
                                    label="Room"
                                >
                                    <MenuItem value="">Select Room</MenuItem>
                                    {rooms.map((room) => (
                                        <MenuItem key={room.id} value={room.id}>
                                            Room {room.roomNumber} - Capacity: {room.capacity}
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={6}>
                            <TextField
                                fullWidth
                                label="Bed Number"
                                name="bedId"
                                value={formData.bedId}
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
                            {isEdit ? 'Update' : 'Save'}
                        </Button>
                        <Button
                            variant="outlined"
                            startIcon={<Cancel />}
                            onClick={() => navigate('/students')}
                        >
                            Cancel
                        </Button>
                    </Box>
                </form>
            </Paper>
        </Box>
    );
};

export default StudentForm;