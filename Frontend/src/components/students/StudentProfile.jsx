import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Avatar,
    Chip,
    Button,
    Card,
    CardContent,
    CircularProgress,
    Alert,
    Tabs,
    Tab,
} from '@mui/material';
import {
    Edit,
    QrCode,
    Email,
    Phone,
    LocationOn,
    School,
    Bed,
    AttachMoney,
    CalendarToday,
} from '@mui/icons-material';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';
import { formatDate, formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const TabPanel = ({ children, value, index }) => (
    <Box hidden={value !== index} sx={{ py: 2 }}>
        {value === index && children}
    </Box>
);

const StudentProfile = () => {
    const [loading, setLoading] = useState(true);
    const [student, setStudent] = useState(null);
    const [tabValue, setTabValue] = useState(0);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchProfile();
    }, []);

    const fetchProfile = async () => {
        setLoading(true);
        try {
            const data = await studentService.getProfile();
            setStudent(data);
        } catch (error) {
            setError('Failed to load profile');
        } finally {
            setLoading(false);
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!student) return <Typography>Profile not found</Typography>;

    return (
        <Box>
            <Typography variant="h5" sx={{ fontWeight: 600, mb: 3 }}>
                My Profile
            </Typography>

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
                        <Box sx={{ mt: 2 }}>
                            <Button
                                variant="outlined"
                                startIcon={<Edit />}
                                size="small"
                            >
                                Edit Profile
                            </Button>
                            <Button
                                variant="outlined"
                                startIcon={<QrCode />}
                                size="small"
                                sx={{ ml: 1 }}
                            >
                                QR Code
                            </Button>
                        </Box>
                    </Paper>
                </Grid>

                {/* Details */}
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 0 }}>
                        <Tabs
                            value={tabValue}
                            onChange={(e, v) => setTabValue(v)}
                            sx={{ borderBottom: 1, borderColor: 'divider' }}
                        >
                            <Tab label="Personal Information" />
                            <Tab label="Academic" />
                            <Tab label="Room Details" />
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
                                            Phone Number
                                        </Typography>
                                        <Typography>{student.phoneNumber || 'N/A'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Email
                                        </Typography>
                                        <Typography>{student.email || 'N/A'}</Typography>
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
                                </Grid>
                            </TabPanel>

                            <TabPanel value={tabValue} index={2}>
                                <Grid container spacing={2}>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Hostel
                                        </Typography>
                                        <Typography>{student.hostelName || 'Not Assigned'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Block
                                        </Typography>
                                        <Typography>{student.blockName || 'Not Assigned'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Room Number
                                        </Typography>
                                        <Typography>{student.roomNumber || 'Not Assigned'}</Typography>
                                    </Grid>
                                    <Grid item xs={12} sm={6}>
                                        <Typography variant="caption" color="text.secondary">
                                            Bed Number
                                        </Typography>
                                        <Typography>{student.bedNumber || 'Not Assigned'}</Typography>
                                    </Grid>
                                    <Grid item xs={12}>
                                        <Typography variant="caption" color="text.secondary">
                                            Floor
                                        </Typography>
                                        <Typography>{student.floorNumber || 'N/A'}</Typography>
                                    </Grid>
                                </Grid>
                            </TabPanel>
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default StudentProfile;
