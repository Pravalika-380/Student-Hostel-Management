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
    Stepper,
    Step,
    StepLabel,
} from '@mui/material';
import {
    Assignment,
    Check,
    Cancel,
    Bed,
    Person,
} from '@mui/icons-material';
import { roomService } from '../../services/room.service';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';

const RoomAllocation = () => {
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [students, setStudents] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [activeStep, setActiveStep] = useState(0);
    const [formData, setFormData] = useState({
        studentId: '',
        roomId: '',
        bedId: '',
        allocationDate: new Date().toISOString().split('T')[0],
        remarks: '',
    });
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [selectedRoom, setSelectedRoom] = useState(null);

    const steps = ['Select Student', 'Select Room', 'Confirm Allocation'];

    useEffect(() => {
        fetchStudents();
        fetchRooms();
    }, []);

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll({ isActive: true, hasNoRoom: true });
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const fetchRooms = async () => {
        try {
            const data = await roomService.getAvailable();
            setRooms(data);
        } catch (error) {
            console.error('Error fetching rooms:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
        setSuccess(false);

        if (name === 'studentId') {
            const student = students.find(s => s.id === Number(value));
            setSelectedStudent(student);
        }

        if (name === 'roomId') {
            const room = rooms.find(r => r.id === Number(value));
            setSelectedRoom(room);
        }
    };

    const handleNext = () => {
        if (activeStep === 0 && !formData.studentId) {
            setError('Please select a student');
            return;
        }
        if (activeStep === 1 && !formData.roomId) {
            setError('Please select a room');
            return;
        }
        setError('');
        setActiveStep(prev => prev + 1);
    };

    const handleBack = () => {
        setActiveStep(prev => prev - 1);
    };

    const handleSubmit = async () => {
        setSaving(true);
        setError('');

        try {
            await roomService.allocate(formData);
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                setFormData({
                    studentId: '',
                    roomId: '',
                    bedId: '',
                    allocationDate: new Date().toISOString().split('T')[0],
                    remarks: '',
                });
                setSelectedStudent(null);
                setSelectedRoom(null);
                setActiveStep(0);
                fetchStudents();
                fetchRooms();
            }, 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to allocate room');
        } finally {
            setSaving(false);
        }
    };

    const renderStepContent = (step) => {
        switch (step) {
            case 0:
                return (
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Select Student</InputLabel>
                                <Select
                                    name="studentId"
                                    value={formData.studentId}
                                    onChange={handleChange}
                                    label="Select Student"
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
                        {selectedStudent && (
                            <Grid item xs={12}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Student Details
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Name:</Typography>
                                                <Typography fontWeight={500}>{selectedStudent.fullName}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Student ID:</Typography>
                                                <Typography fontWeight={500}>{selectedStudent.studentId}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Course:</Typography>
                                                <Typography fontWeight={500}>{selectedStudent.course}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Semester:</Typography>
                                                <Typography fontWeight={500}>{selectedStudent.semester}</Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )}
                    </Grid>
                );

            case 1:
                return (
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <FormControl fullWidth>
                                <InputLabel>Select Room</InputLabel>
                                <Select
                                    name="roomId"
                                    value={formData.roomId}
                                    onChange={handleChange}
                                    label="Select Room"
                                    required
                                >
                                    {rooms.map((room) => (
                                        <MenuItem key={room.id} value={room.id}>
                                            Room {room.roomNumber} - {room.hostelName} ({room.availableBeds} beds available)
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        {selectedRoom && (
                            <Grid item xs={12}>
                                <Card>
                                    <CardContent>
                                        <Typography variant="subtitle2" gutterBottom>
                                            Room Details
                                        </Typography>
                                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Room Number:</Typography>
                                                <Typography fontWeight={500}>{selectedRoom.roomNumber}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Hostel:</Typography>
                                                <Typography fontWeight={500}>{selectedRoom.hostelName}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Capacity:</Typography>
                                                <Typography fontWeight={500}>{selectedRoom.capacity}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Available Beds:</Typography>
                                                <Typography fontWeight={500}>{selectedRoom.availableBeds}</Typography>
                                            </Box>
                                            <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                                <Typography color="text.secondary">Rent:</Typography>
                                                <Typography fontWeight={500}>₹{selectedRoom.rentPerBed}</Typography>
                                            </Box>
                                        </Box>
                                    </CardContent>
                                </Card>
                            </Grid>
                        )}
                        <Grid item xs={12}>
                            <TextField
                                fullWidth
                                label="Bed Number (Optional)"
                                name="bedId"
                                value={formData.bedId}
                                onChange={handleChange}
                            />
                        </Grid>
                    </Grid>
                );

            case 2:
                return (
                    <Box>
                        <Typography variant="subtitle1" gutterBottom>
                            Confirm Allocation
                        </Typography>
                        <Card sx={{ mb: 2 }}>
                            <CardContent>
                                <Typography variant="subtitle2" color="primary" gutterBottom>
                                    Student Information
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Name:</Typography>
                                        <Typography>{selectedStudent?.fullName}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student ID:</Typography>
                                        <Typography>{selectedStudent?.studentId}</Typography>
                                    </Box>
                                </Box>

                                <Divider sx={{ my: 2 }} />

                                <Typography variant="subtitle2" color="primary" gutterBottom>
                                    Room Information
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Room Number:</Typography>
                                        <Typography>{selectedRoom?.roomNumber}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Hostel:</Typography>
                                        <Typography>{selectedRoom?.hostelName}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Bed Number:</Typography>
                                        <Typography>{formData.bedId || 'Auto-assigned'}</Typography>
                                    </Box>
                                </Box>

                                <Divider sx={{ my: 2 }} />

                                <TextField
                                    fullWidth
                                    label="Remarks"
                                    name="remarks"
                                    multiline
                                    rows={2}
                                    value={formData.remarks}
                                    onChange={handleChange}
                                    placeholder="Any additional notes"
                                />
                            </CardContent>
                        </Card>
                    </Box>
                );

            default:
                return null;
        }
    };

    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Room Allocation
            </Typography>

            <Paper sx={{ p: 3 }}>
                {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                {success && <Alert severity="success" sx={{ mb: 3 }}>Room allocated successfully!</Alert>}

                <Stepper activeStep={activeStep} sx={{ mb: 4 }}>
                    {steps.map((label) => (
                        <Step key={label}>
                            <StepLabel>{label}</StepLabel>
                        </Step>
                    ))}
                </Stepper>

                {renderStepContent(activeStep)}

                <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                    <Button
                        disabled={activeStep === 0}
                        onClick={handleBack}
                        variant="outlined"
                    >
                        Back
                    </Button>
                    <Box sx={{ flex: 1 }} />
                    {activeStep === steps.length - 1 ? (
                        <Button
                            variant="contained"
                            onClick={handleSubmit}
                            disabled={saving}
                            startIcon={saving ? <CircularProgress size={20} /> : <Assignment />}
                        >
                            Allocate Room
                        </Button>
                    ) : (
                        <Button
                            variant="contained"
                            onClick={handleNext}
                        >
                            Next
                        </Button>
                    )}
                </Box>
            </Paper>
        </Box>
    );
};

export default RoomAllocation;
