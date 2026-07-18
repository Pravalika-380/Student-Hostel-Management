import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Avatar,
    Chip,
    Button,
    IconButton,
    Divider,
    Card,
    CardContent,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    CircularProgress,
    Alert,
    Tabs,
    Tab,
} from '@mui/material';
import {
    ArrowBack,
    Edit,
    Delete,
    QrCode,
    Print,
    Download,
    Email,
    Phone,
    LocationOn,
    School,
    Bed,
    AttachMoney,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { studentService } from '../../services/student.service';
import { formatDate, formatCurrency, getStatusColor } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const TabPanel = ({ children, value, index }) => (
    <Box hidden={value !== index} sx={{ py: 2 }}>
        {value === index && children}
    </Box>
);

const StudentDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [student, setStudent] = useState(null);
    const [tabValue, setTabValue] = useState(0);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchStudent();
    }, [id]);

    const fetchStudent = async () => {
        setLoading(true);
        try {
            const data = await studentService.getById(id);
            setStudent(data);
        } catch (error) {
            setError('Failed to load student details');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this student?')) {
            try {
                await studentService.delete(id);
                navigate('/students');
            } catch (error) {
                console.error('Error deleting student:', error);
            }
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!student) return <Typography>Student not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/students')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        Student Details
                    </Typography>
                </Box>
                <Box>
                    <Button
                        variant="outlined"
                        startIcon={<Print />}
                        onClick={handlePrint}
                        sx={{ mr: 1 }}
                    >
                        Print
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<QrCode />}
                        sx={{ mr: 1 }}
                    >
                        QR Code
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/students/${id}/edit`)}
                        sx={{ mr: 1 }}
                    >
                        Edit
                    </Button>
                    <Button
                        variant="contained"
                        color="error"
                        startIcon={<Delete />}
                        onClick={handleDelete}
                    >
                        Delete
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={3}>
                {/* Profile Card */}
                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3, textAlign: 'center' }}>
                        <Avatar
                            src={student.profileImage}
                            sx={{
                                width: 150,
                                height: 150,
                                mx: 'auto',
                                mb: 2,
                                border: '4px solid',
                                borderColor: 'primary.main',
                            }}
                        >
                            {student.fullName?.charAt(0)}
                        </Avatar>
                        <Typography variant="h5" sx={{ fontWeight: 600 }}>
                            {student.fullName}
                        </Typography>
                        <Typography variant="body2" color="text.secondary">
                            {student.studentId}
                        </Typography>
                        <Chip
                            label={student.isActive ? 'Active' : 'Inactive'}
                            size="small"
                            sx={{
                                mt: 1,
                                backgroundColor: student.isActive ? '#4caf50' : '#f44336',
                                color: '#fff',
                            }}
                        />
                        <Divider sx={{ my: 2 }} />
                        <Box sx={{ textAlign: 'left' }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Email fontSize="small" color="action" />
                                <Typography variant="body2">{student.email || 'N/A'}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <Phone fontSize="small" color="action" />
                                <Typography variant="body2">{student.phoneNumber || 'N/A'}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 1 }}>
                                <LocationOn fontSize="small" color="action" />
                                <Typography variant="body2">{student.currentAddress || 'N/A'}</Typography>
                            </Box>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <School fontSize="small" color="action" />
                                <Typography variant="body2">
                                    {student.course} - {student.semester}
                                </Typography>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                {/* Details Tabs */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 0 }}>
                        <Tabs
                            value={tabValue}
                            onChange={(e, v) => setTabValue(v)}
                            sx={{ borderBottom: 1, borderColor: 'divider' }}
                        >
                            <Tab label="Personal Information" />
                            <Tab label="Academic" />
                            <Tab label="Fees" />
                            <Tab label="Attendance" />
                        </Tabs>

                        <Box sx={{ p: 3 }}>
                            <TabPanel value={tabValue} index={0}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Father's Name
                                        </Typography>
                                        <Typography>{student.fatherName || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Mother's Name
                                        </Typography>
                                        <Typography>{student.motherName || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Date of Birth
                                        </Typography>
                                        <Typography>{formatDate(student.dateOfBirth)}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Gender
                                        </Typography>
                                        <Typography>{student.gender || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Blood Group
                                        </Typography>
                                        <Typography>{student.bloodGroup || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Nationality
                                        </Typography>
                                        <Typography>{student.nationality || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography variant="caption" color="text.secondary">
                                            Permanent Address
                                        </Typography>
                                        <Typography>{student.permanentAddress || 'N/A'}</Typography>
                                    </Grid>
                                </Grid>
                            </TabPanel>

                            <TabPanel value={tabValue} index={1}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Course
                                        </Typography>
                                        <Typography>{student.course || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Semester
                                        </Typography>
                                        <Typography>{student.semester || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Department
                                        </Typography>
                                        <Typography>{student.department || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Admission Date
                                        </Typography>
                                        <Typography>{formatDate(student.admissionDate)}</Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography variant="caption" color="text.secondary">
                                            Room Details
                                        </Typography>
                                        <Box sx={{ display: 'flex', gap: 2, mt: 1 }}>
                                            <Chip
                                                icon={<Bed />}
                                                label={`Room: ${student.roomNumber || 'Not Assigned'}`}
                                                size="small"
                                            />
                                            <Chip
                                                label={`Bed: ${student.bedNumber || 'Not Assigned'}`}
                                                size="small"
                                            />
                                            <Chip
                                                label={`Hostel: ${student.hostelName || 'Not Assigned'}`}
                                                size="small"
                                            />
                                        </Box>
                                    </Grid>
                                </Grid>
                            </TabPanel>

                            <TabPanel value={tabValue} index={2}>
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Fee Type</TableCell>
                                                <TableCell>Amount</TableCell>
                                                <TableCell>Due Date</TableCell>
                                                <TableCell>Status</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {student.fees?.length > 0 ? (
                                                student.fees.map((fee) => (
                                                    <TableRow key={fee.id}>
                                                        <TableCell>{fee.feeType}</TableCell>
                                                        <TableCell>{formatCurrency(fee.amount)}</TableCell>
                                                        <TableCell>{formatDate(fee.dueDate)}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={fee.status}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: getStatusColor(fee.status),
                                                                    color: '#fff',
                                                                }}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell colSpan={4} align="center">
                                                        No fees recorded
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </TabPanel>

                            <TabPanel value={tabValue} index={3}>
                                <TableContainer>
                                    <Table>
                                        <TableHead>
                                            <TableRow>
                                                <TableCell>Date</TableCell>
                                                <TableCell>Check In</TableCell>
                                                <TableCell>Check Out</TableCell>
                                                <TableCell>Status</TableCell>
                                            </TableRow>
                                        </TableHead>
                                        <TableBody>
                                            {student.attendance?.length > 0 ? (
                                                student.attendance.map((record) => (
                                                    <TableRow key={record.id}>
                                                        <TableCell>{formatDate(record.date)}</TableCell>
                                                        <TableCell>{record.checkInTime || '-'}</TableCell>
                                                        <TableCell>{record.checkOutTime || '-'}</TableCell>
                                                        <TableCell>
                                                            <Chip
                                                                label={record.status}
                                                                size="small"
                                                                sx={{
                                                                    backgroundColor: getStatusColor(record.status),
                                                                    color: '#fff',
                                                                }}
                                                            />
                                                        </TableCell>
                                                    </TableRow>
                                                ))
                                            ) : (
                                                <TableRow>
                                                    <TableCell colSpan={4} align="center">
                                                        No attendance records
                                                    </TableCell>
                                                </TableRow>
                                            )}
                                        </TableBody>
                                    </Table>
                                </TableContainer>
                            </TabPanel>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default StudentDetails;
