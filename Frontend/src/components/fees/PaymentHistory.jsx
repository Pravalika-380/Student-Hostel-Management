import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Tooltip,
    Alert,
} from '@mui/material';
import {
    Receipt,
    Download,
    Print,
    Search,
    FilterList,
    Visibility,
} from '@mui/icons-material';
import { feeService } from '../../services/fee.service';
import { studentService } from '../../services/student.service';
import { formatDate, formatCurrency, getStatusColor } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const PaymentHistory = () => {
    const [payments, setPayments] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [students, setStudents] = useState([]);
    const [filters, setFilters] = useState({
        studentId: '',
        status: '',
        fromDate: '',
        toDate: '',
    });

    useEffect(() => {
        fetchStudents();
        fetchPayments();
    }, [filters]);

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll();
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const fetchPayments = async () => {
        setLoading(true);
        try {
            const data = await feeService.getPayments(filters);
            setPayments(data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch payment history');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleExport = async () => {
        try {
            const data = await feeService.exportPayments(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'payment-history.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            setError('Failed to export payment history');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Payment History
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

            {error && (
                <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
                    {error}
                </Alert>
            )}

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={3}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Student</InputLabel>
                            <Select
                                value={filters.studentId}
                                onChange={(e) => handleFilterChange('studentId', e.target.value)}
                                label="Student"
                            >
                                <MenuItem value="">All Students</MenuItem>
                                {students.map((student) => (
                                    <MenuItem key={student.id} value={student.id}>
                                        {student.fullName}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Status</InputLabel>
                            <Select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                                label="Status"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="PENDING">Pending</MenuItem>
                                <MenuItem value="COMPLETED">Completed</MenuItem>
                                <MenuItem value="FAILED">Failed</MenuItem>
                                <MenuItem value="REFUNDED">Refunded</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            size="small"
                            label="From Date"
                            type="date"
                            value={filters.fromDate}
                            onChange={(e) => handleFilterChange('fromDate', e.target.value)}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            size="small"
                            label="To Date"
                            type="date"
                            value={filters.toDate}
                            onChange={(e) => handleFilterChange('toDate', e.target.value)}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Transaction ID</TableCell>
                            <TableCell>Student</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Payment Mode</TableCell>
                            <TableCell>Payment Date</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {payments.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center">
                                    <Typography sx={{ py: 3 }} color="text.secondary">
                                        No payment records found
                                    </Typography>
                                </TableCell>
                            </TableRow>
                        ) : (
                            payments.map((payment) => (
                                <TableRow key={payment.id} hover>
                                    <TableCell>
                                        <Typography variant="body2" sx={{ fontFamily: 'monospace' }}>
                                            {payment.transactionId}
                                        </Typography>
                                    </TableCell>
                                    <TableCell>{payment.studentName}</TableCell>
                                    <TableCell>{formatCurrency(payment.amount)}</TableCell>
                                    <TableCell>{payment.paymentMode}</TableCell>
                                    <TableCell>{formatDate(payment.paymentDate)}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={payment.status}
                                            size="small"
                                            sx={{
                                                backgroundColor: getStatusColor(payment.status),
                                                color: '#fff',
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="View Receipt">
                                            <IconButton size="small">
                                                <Receipt />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Download Receipt">
                                            <IconButton size="small">
                                                <Download />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            ))
                        )}
                    </TableBody>
                </Table>
            </TableContainer>
        </Box>
    );
};

export default PaymentHistory;
