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
} from '@mui/material';
import { SwapHoriz, Check, Cancel } from '@mui/icons-material';
import { studentService } from '../../services/student.service';
import { roomService } from '../../services/room.service';
import { hostelService } from '../../services/hostel.service';

const RoomTransfer = () => {
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [students, setStudents] = useState([]);
    const [rooms, setRooms] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        currentRoomId: '',
        newRoomId: '',
        newBedId: '',
        reason: '',
        transferDate: new Date().toISOString().split('T')[0],
    });
    const [selectedStudent, setSelectedStudent] = useState(null);
    const [currentRoom, setCurrentRoom] = useState(null);
    const [newRoom, setNewRoom] = useState(null);

    useEffect(() => {
        fetchStudents();
        fetchRooms();
    }, []);

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll({ isActive: true });
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const fetchRooms = async () => {
        try {
            const data = await roomService.getAll();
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
            if (student) {
                setFormData(prev => ({ ...prev, currentRoomId: student.roomId }));
                const room = rooms.find(r => r.id === student.roomId);
                setCurrentRoom(room);
            }
        }

        if (name === 'newRoomId') {
            const room = rooms.find(r => r.id === Number(value));
            setNewRoom(room);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        try {
            await studentService.transferRoom(formData);
            setSuccess(true);
            setTimeout(() => {
                setSuccess(false);
                setFormData({
                    studentId: '',
                    currentRoomId: '',
                    newRoomId: '',
                    newBedId: '',
                    reason: '',
                    transferDate: new Date().toISOString().split('T')[0],
                });
                setSelectedStudent(null);
                setCurrentRoom(null);
                setNewRoom(null);
            }, 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to transfer room');
        } finally {
            setSaving(false);
        }
    };

    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                Room Transfer
            </Typography>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        {error && (
                            <Alert severity="error" sx={{ mb: 3 }}>
                                {error}
                            </Alert>
                        )}

                        {success && (
                            <Alert severity="success" sx={{ mb: 3 }}>
                                Room transferred successfully!
                            </Alert>
                        )}

                        <form onSubmit={handleSubmit}>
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

                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Current Room"
                                        value={currentRoom?.roomNumber || 'Not Assigned'}
                                        disabled
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth>
                                        <InputLabel>New Room</InputLabel>
                                        <Select
                                            name="newRoomId"
                                            value={formData.newRoomId}
                                            onChange={handleChange}
                                            label="New Room"
                                            required
                                        >
                                            {rooms
                                                .filter(room => room.id !== currentRoom?.id && room.isAvailable)
                                                .map((room) => (
                                                    <MenuItem key={room.id} value={room.id}>
                                                        Room {room.roomNumber} - {room.capacity} beds
                                                    </MenuItem>
                                                ))}
                                        </Select>
                                    </FormControl>
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="New Bed ID"
                                        name="newBedId"
                                        value={formData.newBedId}
                                        onChange={handleChange}
                                    />
                                </Grid>

                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Transfer Date"
                                        name="transferDate"
                                        type="date"
                                        value={formData.transferDate}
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
                                        placeholder="Please provide reason for room transfer"
                                    />
                                </Grid>
                            </Grid>

                            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={saving}
                                    startIcon={saving ? <CircularProgress size={20} /> : <SwapHoriz />}
                                >
                                    Transfer Room
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Cancel />}
                                    onClick={() => {
                                        setFormData({
                                            studentId: '',
                                            currentRoomId: '',
                                            newRoomId: '',
                                            newBedId: '',
                                            reason: '',
                                            transferDate: new Date().toISOString().split('T')[0],
                                        });
                                        setSelectedStudent(null);
                                        setCurrentRoom(null);
                                        setNewRoom(null);
                                    }}
                                >
                                    Clear
                                </Button>
                            </Box>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    {selectedStudent && (
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Student Information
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
                                    <Divider />
                                    <Typography variant="subtitle2" color="primary">
                                        Current Room: {currentRoom?.roomNumber || 'Not Assigned'}
                                    </Typography>
                                    {newRoom && (
                                        <Typography variant="subtitle2" color="success.main">
                                            New Room: {newRoom.roomNumber}
                                        </Typography>
                                    )}
                                </Box>
                            </CardContent>
                        </Card>
                    )}
                </Grid>
            </Grid>
        </Box>
    );
};

export default RoomTransfer;