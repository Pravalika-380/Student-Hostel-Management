import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Divider,
    Button,
    IconButton,
    CircularProgress,
    Alert,
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material';
import {
    ArrowBack,
    Download,
    Print,
    Receipt as ReceiptIcon,
    CheckCircle,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { feeService } from '../../services/fee.service';
import { formatDate, formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const Receipt = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [receipt, setReceipt] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchReceipt();
    }, [id]);

    const fetchReceipt = async () => {
        setLoading(true);
        try {
            const data = await feeService.getReceipt(id);
            setReceipt(data);
        } catch (error) {
            setError('Failed to load receipt');
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async () => {
        try {
            const data = await feeService.downloadReceipt(id);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `receipt-${receipt.receiptNumber}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            setError('Failed to download receipt');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!receipt) return <Typography>Receipt not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/fees')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        Payment Receipt
                    </Typography>
                </Box>
                <Box>
                    <Button
                        variant="outlined"
                        startIcon={<Download />}
                        onClick={handleDownload}
                        sx={{ mr: 1 }}
                    >
                        Download
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Print />}
                        onClick={handlePrint}
                    >
                        Print
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 4, maxWidth: 800, mx: 'auto' }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h4" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        Hostel Management System
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Payment Receipt
                    </Typography>
                </Box>

                <Divider sx={{ mb: 3 }} />

                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                            Receipt Number
                        </Typography>
                        <Typography variant="h6" sx={{ fontFamily: 'monospace' }}>
                            {receipt.receiptNumber}
                        </Typography>
                    </Grid>
                    <Grid item xs={12} sm={6} sx={{ textAlign: 'right' }}>
                        <Typography variant="caption" color="text.secondary">
                            Date
                        </Typography>
                        <Typography>{formatDate(receipt.paymentDate)}</Typography>
                    </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" gutterBottom>
                            Student Information
                        </Typography>
                        <Divider />
                        <TableContainer>
                            <Table size="small">
                                <TableBody>
                                    <TableRow>
                                        <TableCell sx={{ border: 'none', fontWeight: 500, width: '30%' }}>
                                            Student Name
                                        </TableCell>
                                        <TableCell sx={{ border: 'none' }}>{receipt.studentName}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={{ border: 'none', fontWeight: 500 }}>
                                            Student ID
                                        </TableCell>
                                        <TableCell sx={{ border: 'none' }}>{receipt.studentIdNumber}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={{ border: 'none', fontWeight: 500 }}>
                                            Email
                                        </TableCell>
                                        <TableCell sx={{ border: 'none' }}>{receipt.studentEmail}</TableCell>
                                    </TableRow>
                                    <TableRow>
                                        <TableCell sx={{ border: 'none', fontWeight: 500 }}>
                                            Phone
                                        </TableCell>
                                        <TableCell sx={{ border: 'none' }}>{receipt.studentPhone}</TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12}>
                        <Typography variant="subtitle2" gutterBottom>
                            Payment Details
                        </Typography>
                        <Divider />
                        <TableContainer>
                            <Table>
                                <TableHead>
                                    <TableRow>
                                        <TableCell>Description</TableCell>
                                        <TableCell align="right">Amount</TableCell>
                                    </TableRow>
                                </TableHead>
                                <TableBody>
                                    <TableRow>
                                        <TableCell>{receipt.feeType}</TableCell>
                                        <TableCell align="right">{formatCurrency(receipt.amount)}</TableCell>
                                    </TableRow>
                                    {receipt.discount > 0 && (
                                        <TableRow>
                                            <TableCell>Discount</TableCell>
                                            <TableCell align="right" sx={{ color: 'success.main' }}>
                                                -{formatCurrency(receipt.discount)}
                                            </TableCell>
                                        </TableRow>
                                    )}
                                    {receipt.lateFee > 0 && (
                                        <TableRow>
                                            <TableCell>Late Fee</TableCell>
                                            <TableCell align="right" sx={{ color: 'error.main' }}>
                                                {formatCurrency(receipt.lateFee)}
                                            </TableCell>
                                        </TableRow>
                                    )}
                                    <TableRow>
                                        <TableCell sx={{ fontWeight: 600 }}>Total Paid</TableCell>
                                        <TableCell align="right" sx={{ fontWeight: 600, fontSize: '1.1rem' }}>
                                            {formatCurrency(receipt.paidAmount)}
                                        </TableCell>
                                    </TableRow>
                                </TableBody>
                            </Table>
                        </TableContainer>
                    </Grid>
                </Grid>

                <Grid container spacing={2} sx={{ mb: 3 }}>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                            Payment Mode
                        </Typography>
                        <Typography>{receipt.paymentMode}</Typography>
                    </Grid>
                    <Grid item xs={12} sm={6}>
                        <Typography variant="caption" color="text.secondary">
                            Transaction ID
                        </Typography>
                        <Typography sx={{ fontFamily: 'monospace' }}>{receipt.transactionId}</Typography>
                    </Grid>
                </Grid>

                <Divider sx={{ my: 3 }} />

                <Box sx={{ textAlign: 'center' }}>
                    <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 1 }}>
                        <CheckCircle color="success" />
                        <Typography color="success.main">
                            Payment Successful
                        </Typography>
                    </Box>
                    <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                        This is a computer-generated receipt. No signature is required.
                    </Typography>
                    <Typography variant="caption" color="text.secondary" sx={{ display: 'block' }}>
                        {new Date().toLocaleString()}
                    </Typography>
                </Box>
            </Paper>
        </Box>
    );
};

export default Receipt;
