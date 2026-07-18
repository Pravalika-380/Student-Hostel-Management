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
    Card,
    CardContent,
    Chip,
    IconButton,
    CircularProgress,
} from '@mui/material';
import {
    CheckCircle,
    Cancel,
    QrCodeScanner,
    Fingerprint,
    Camera,
    LocationOn,
} from '@mui/icons-material';
import { attendanceService } from '../../services/attendance.service';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';
import { getStatusColor } from '../../utils/helpers';
import QRScanner from './QRScanner';

const MarkAttendance = () => {
    const [formData, setFormData] = useState({
        studentId: '',
        date: new Date().toISOString().split('T')[0],
        checkInTime: new Date().toLocaleTimeString('en-US', { hour12: false }),
        checkOutTime: '',
        status: 'PRESENT',
        remarks: '',
    });
    const [students, setStudents] = useState([]);
    const [loading, setLoading] = useState(false);
    const [success, setSuccess] = useState(false);
    const [error, setError] = useState('');
    const [student, setStudent] = useState(null);
    const [showScanner, setShowScanner] = useState(false);
    const { user } = useAuth();

    useEffect(() => {
        fetchStudents();
    }, []);

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll({ isActive: true });
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
        setSuccess(false);

        if (name === 'studentId') {
            const selectedStudent = students.find(s => s.id === Number(value));
            setStudent(selectedStudent);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setError('');
        setSuccess(false);

        try {
            await attendanceService.mark(formData);
            setSuccess(true);
            setFormData(prev => ({
                ...prev,
                checkInTime: new Date().toLocaleTimeString('en-US', { hour12: false }),
                checkOutTime: '',
                remarks: '',
            }));
            setStudent(null);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to mark attendance');
        } finally {
            setLoading(false);
        }
    };

    const handleQRScan = async (data) => {
        setShowScanner(false);
        try {
            const result = await attendanceService.markQR({
                qrCode: data,
                studentId: formData.studentId,
            });
            setSuccess(true);
            setFormData(prev => ({ ...prev, ...result }));
        } catch (error) {
            setError('Invalid QR code');
        }
    };

    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Mark Attendance
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={7}>
                    <Paper sx={{ p: 3 }}>
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={2}>
                                <Grid item xs={12}>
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

                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Date"
                                        name="date"
                                        type="date"
                                        value={formData.date}
                                        onChange={handleChange}
                                        InputLabelProps={{ shrink: true }}
                                        required
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Check In Time"
                                        name="checkInTime"
                                        type="time"
                                        value={formData.checkInTime}
                                        onChange={handleChange}
                                        InputLabelProps={{ shrink: true }}
                                        required
                                    />
                                </Grid>

                                <Grid item xs={12}>
                                    <FormControl fullWidth>
                                        <InputLabel>Status</InputLabel>
                                        <Select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            label="Status"
                                        >
                                            <MenuItem value="PRESENT">Present</MenuItem>
                                            <MenuItem value="ABSENT">Absent</MenuItem>
                                            <MenuItem value="LATE">Late</MenuItem>
                                            <MenuItem value="LEAVE">Leave</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>

                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Remarks"
                                        name="remarks"
                                        multiline
                                        rows={2}
                                        value={formData.remarks}
                                        onChange={handleChange}
                                    />
                                </Grid>
                            </Grid>

                            {error && (
                                <Alert severity="error" sx={{ mt: 2 }}>
                                    {error}
                                </Alert>
                            )}

                            {success && (
                                <Alert severity="success" sx={{ mt: 2 }}>
                                    Attendance marked successfully!
                                </Alert>
                            )}

                            <Box sx={{ mt: 3, display: 'flex', gap: 1 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={loading}
                                    startIcon={loading ? <CircularProgress size={20} /> : <CheckCircle />}
                                >
                                    Mark Attendance
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<QrCodeScanner />}
                                    onClick={() => setShowScanner(true)}
                                >
                                    Scan QR
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Fingerprint />}
                                >
                                    Biometric
                                </Button>
                            </Box>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={5}>
                    {student && (
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Student Information
                                </Typography>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Name:</Typography>
                                        <Typography fontWeight={500}>{student.fullName}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student ID:</Typography>
                                        <Typography fontWeight={500}>{student.studentId}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Course:</Typography>
                                        <Typography fontWeight={500}>{student.course}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Semester:</Typography>
                                        <Typography fontWeight={500}>{student.semester}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Room:</Typography>
                                        <Typography fontWeight={500}>{student.roomNumber}</Typography>
                                    </Box>
                                    <Box sx={{ mt: 1 }}>
                                        <Chip
                                            label={student.isActive ? 'Active' : 'Inactive'}
                                            size="small"
                                            sx={{
                                                backgroundColor: student.isActive ? '#4caf50' : '#f44336',
                                                color: '#fff',
                                            }}
                                        />
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    )}
                </Grid>
            </Grid>

            {/* QR Scanner Dialog */}
            {showScanner && (
                <QRScanner
                    onScan={handleQRScan}
                    onClose={() => setShowScanner(false)}
                />
            )}
        </Box>
    );
};

export default MarkAttendance;
