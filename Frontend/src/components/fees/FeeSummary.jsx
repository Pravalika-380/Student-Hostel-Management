import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    Divider,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    Button,
    IconButton,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    CircularProgress,
} from '@mui/material';
import {
    Download,
    Print,
    Search,
    Receipt,
    Payment,
} from '@mui/icons-material';
import { feeService } from '../../services/fee.service';
import { studentService } from '../../services/student.service';
import { useAuth } from '../../hooks/useAuth';
import { formatCurrency, formatDate, getStatusColor } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const FeeSummary = () => {
    const [loading, setLoading] = useState(true);
    const [summary, setSummary] = useState(null);
    const [studentId, setStudentId] = useState('');
    const [students, setStudents] = useState([]);
    const [error, setError] = useState('');
    const { user } = useAuth();

    useEffect(() => {
        fetchStudents();
        if (user?.role === 'STUDENT') {
            setStudentId(user.id);
            fetchSummary(user.id);
        }
    }, []);

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll();
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const fetchSummary = async (id) => {
        setLoading(true);
        setError('');
        try {
            const data = await feeService.getSummary(id);
            setSummary(data);
        } catch (error) {
            setError('Failed to load fee summary');
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        if (studentId) {
            fetchSummary(studentId);
        }
    };

    const handleExport = async () => {
        try {
            const data = await feeService.exportSummary(studentId);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'fee-summary.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting summary:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Fee Summary
                </Typography>
                <Box>
                    <Button
                        variant="outlined"
                        startIcon={<Download />}
                        onClick={handleExport}
                        sx={{ mr: 1 }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Print />}
                        onClick={() => window.print()}
                    >
                        Print
                    </Button>
                </Box>
            </Box>

            {user?.role !== 'STUDENT' && (
                <Paper sx={{ p: 2, mb: 3 }}>
                    <Grid container spacing={2} alignItems="center">
                        <Grid item xs={12} sm={8}>
                            <FormControl fullWidth>
                                <InputLabel>Select Student</InputLabel>
                                <Select
                                    value={studentId}
                                    onChange={(e) => setStudentId(e.target.value)}
                                    label="Select Student"
                                >
                                    <MenuItem value="">Select a student</MenuItem>
                                    {students.map((student) => (
                                        <MenuItem key={student.id} value={student.id}>
                                            {student.fullName} ({student.studentId})
                                        </MenuItem>
                                    ))}
                                </Select>
                            </FormControl>
                        </Grid>
                        <Grid item xs={12} sm={4}>
                            <Button
                                fullWidth
                                variant="contained"
                                onClick={handleSearch}
                                startIcon={<Search />}
                                disabled={!studentId}
                            >
                                View Summary
                            </Button>
                        </Grid>
                    </Grid>
                </Paper>
            )}

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            {summary && (
                <>
                    {/* Student Info */}
                    <Paper sx={{ p: 3, mb: 3 }}>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={4}>
                                <Typography variant="caption" color="text.secondary">
                                    Student Name
                                </Typography>
                                <Typography variant="h6">{summary.studentName}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <Typography variant="caption" color="text.secondary">
                                    Student ID
                                </Typography>
                                <Typography variant="h6">{summary.studentId}</Typography>
                            </Grid>
                            <Grid item xs={12} sm={4}>
                                <Typography variant="caption" color="text.secondary">
                                    Payment Status
                                </Typography>
                                <Chip
                                    label={summary.paymentStatus}
                                    size="medium"
                                    sx={{
                                        backgroundColor: summary.paymentStatus === 'COMPLETED' ? '#4caf50' : '#ff9800',
                                        color: '#fff',
                                        mt: 0.5,
                                    }}
                                />
                            </Grid>
                        </Grid>
                    </Paper>

                    {/* Summary Cards */}
                    <Grid container spacing={3} sx={{ mb: 3 }}>
                        <Grid item xs={12} sm={6} md={3}>
                            <Card>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Total Fee
                                    </Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main' }}>
                                        {formatCurrency(summary.totalFee)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Card>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Total Paid
                                    </Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 600, color: 'success.main' }}>
                                        {formatCurrency(summary.totalPaid)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Card>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Total Pending
                                    </Typography>
                                    <Typography variant="h5" sx={{ fontWeight: 600, color: 'error.main' }}>
                                        {formatCurrency(summary.totalPending)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                        <Grid item xs={12} sm={6} md={3}>
                            <Card>
                                <CardContent sx={{ textAlign: 'center' }}>
                                    <Typography variant="caption" color="text.secondary">
                                        Next Due
                                    </Typography>
                                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                        {formatDate(summary.nextDueDate)}
                                    </Typography>
                                </CardContent>
                            </Card>
                        </Grid>
                    </Grid>

                    {/* Fee Details Table */}
                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Fee Type</TableCell>
                                    <TableCell align="right">Amount</TableCell>
                                    <TableCell align="right">Paid</TableCell>
                                    <TableCell align="right">Pending</TableCell>
                                    <TableCell>Due Date</TableCell>
                                    <TableCell>Status</TableCell>
                                    <TableCell align="center">Action</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {summary.fees?.map((fee) => (
                                    <TableRow key={fee.id}>
                                        <TableCell>{fee.feeType}</TableCell>
                                        <TableCell align="right">{formatCurrency(fee.amount)}</TableCell>
                                        <TableCell align="right">{formatCurrency(fee.paidAmount)}</TableCell>
                                        <TableCell align="right" sx={{ color: 'error.main' }}>
                                            {formatCurrency(fee.remainingAmount)}
                                        </TableCell>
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
                                        <TableCell align="center">
                                            {fee.status !== 'COMPLETED' && (
                                                <IconButton
                                                    size="small"
                                                    color="primary"
                                                    onClick={() => navigate(`/fees/pay/${fee.id}`)}
                                                >
                                                    <Payment />
                                                </IconButton>
                                            )}
                                            <IconButton size="small">
                                                <Receipt />
                                            </IconButton>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </>
            )}
        </Box>
    );
};

export default FeeSummary;
