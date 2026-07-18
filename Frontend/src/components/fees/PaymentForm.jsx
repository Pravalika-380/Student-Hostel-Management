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
    Card,
    CardContent,
    Chip,
} from '@mui/material';
import { ArrowBack, Payment, Cancel, Receipt } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { feeService } from '../../services/fee.service';
import { studentService } from '../../services/student.service';
import { PAYMENT_MODE } from '../../utils/constants';
import { formatCurrency } from '../../utils/helpers';

const PaymentForm = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [fee, setFee] = useState(null);
    const [students, setStudents] = useState([]);
    const [formData, setFormData] = useState({
        studentId: '',
        feeId: '',
        amount: 0,
        paymentMode: '',
        remarks: '',
        transactionReference: '',
    });

    useEffect(() => {
        fetchStudents();
        if (id) {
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
            setFee(data);
            setFormData(prev => ({
                ...prev,
                studentId: data.studentId,
                feeId: data.id,
                amount: data.remainingAmount || data.amount,
            }));
        } catch (error) {
            setError('Failed to load fee details');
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

        if (formData.amount <= 0) {
            setError('Amount must be greater than 0');
            setSaving(false);
            return;
        }

        try {
            await feeService.pay(formData);
            setSuccess(true);
            setTimeout(() => navigate('/fees'), 2000);
        } catch (error) {
            setError(error.response?.data?.message || 'Payment failed');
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
                    Make Payment
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                        {success && <Alert severity="success" sx={{ mb: 3 }}>Payment successful!</Alert>}

                        <form onSubmit={handleSubmit}>
                            <Typography variant="h6" sx={{ mb: 2 }}>Payment Details</Typography>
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
                                            disabled={!!id}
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
                                <Grid item xs={12}>
                                    <FormControl fullWidth>
                                        <InputLabel>Payment Mode</InputLabel>
                                        <Select
                                            name="paymentMode"
                                            value={formData.paymentMode}
                                            onChange={handleChange}
                                            label="Payment Mode"
                                            required
                                        >
                                            {Object.values(PAYMENT_MODE).map((mode) => (
                                                <MenuItem key={mode} value={mode}>
                                                    {mode.charAt(0) + mode.slice(1).toLowerCase()}
                                                </MenuItem>
                                            ))}
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Transaction Reference"
                                        name="transactionReference"
                                        value={formData.transactionReference}
                                        onChange={handleChange}
                                    />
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

                            <Box sx={{ display: 'flex', gap: 2, mt: 4 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={saving}
                                    startIcon={saving ? <CircularProgress size={20} /> : <Payment />}
                                >
                                    Make Payment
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
                </Grid>

                <Grid item xs={12} md={4}>
                    {fee && (
                        <Card>
                            <CardContent>
                                <Typography variant="h6" gutterBottom>
                                    Fee Details
                                </Typography>
                                <Divider sx={{ my: 2 }} />
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student:</Typography>
                                        <Typography fontWeight={500}>{fee.studentName}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student ID:</Typography>
                                        <Typography fontWeight={500}>{fee.studentId}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Fee Type:</Typography>
                                        <Typography fontWeight={500}>{fee.feeType}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Total Amount:</Typography>
                                        <Typography fontWeight={500}>{formatCurrency(fee.amount)}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Amount Paid:</Typography>
                                        <Typography fontWeight={500}>{formatCurrency(fee.paidAmount)}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Pending Amount:</Typography>
                                        <Typography fontWeight={500} color="error.main">
                                            {formatCurrency(fee.remainingAmount)}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Due Date:</Typography>
                                        <Typography fontWeight={500}>{fee.dueDate}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Status:</Typography>
                                        <Chip
                                            label={fee.status}
                                            size="small"
                                            sx={{
                                                backgroundColor: fee.status === 'COMPLETED' ? '#4caf50' : '#ff9800',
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
        </Box>
    );
};

export default PaymentForm;