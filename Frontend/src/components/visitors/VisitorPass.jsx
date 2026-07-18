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
    Avatar,
    Card,
    CardContent,
} from '@mui/material';
import {
    ArrowBack,
    Download,
    Print,
    QrCode as QrCodeIcon,
    Person,
    Phone,
    Email,
    LocationOn,
    CalendarToday,
    CheckCircle,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { visitorService } from '../../services/visitor.service';
import { formatDate, formatDateTime } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const VisitorPass = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [pass, setPass] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchPass();
    }, [id]);

    const fetchPass = async () => {
        setLoading(true);
        try {
            const data = await visitorService.getPass(id);
            setPass(data);
        } catch (error) {
            setError('Failed to load visitor pass');
        } finally {
            setLoading(false);
        }
    };

    const handleDownload = async () => {
        try {
            const data = await visitorService.downloadPass(id);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', `visitor-pass-${pass.passNumber}.pdf`);
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            setError('Failed to download pass');
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!pass) return <Typography>Visitor pass not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/visitors')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        Visitor Pass
                    </Typography>
                    <Chip
                        label={pass.status}
                        size="medium"
                        sx={{
                            backgroundColor: pass.status === 'ACTIVE' ? '#4caf50' : '#f44336',
                            color: '#fff',
                        }}
                    />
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

            <Paper sx={{ p: 4, maxWidth: 600, mx: 'auto' }}>
                <Box sx={{ textAlign: 'center', mb: 4 }}>
                    <Typography variant="h5" sx={{ fontWeight: 600, color: 'primary.main' }}>
                        Hostel Management System
                    </Typography>
                    <Typography variant="subtitle1" color="text.secondary">
                        Visitor Pass
                    </Typography>
                    <Divider sx={{ mt: 2 }} />
                </Box>

                <Grid container spacing={3}>
                    <Grid item xs={12} sx={{ textAlign: 'center' }}>
                        <Box sx={{ display: 'inline-block', p: 2, bgcolor: 'grey.100', borderRadius: 2 }}>
                            <Box sx={{ width: 150, height: 150, display: 'flex', alignItems: 'center', justifyContent: 'center', border: '1px solid', borderColor: 'grey.300', bgcolor: 'white' }}>
                                <Typography variant="caption" color="text.secondary">
                                    QR code unavailable in this build
                                </Typography>
                            </Box>
                        </Box>
                        <Typography variant="caption" color="text.secondary" sx={{ mt: 1, display: 'block' }}>
                            Scan to verify
                        </Typography>
                    </Grid>

                    <Grid item xs={12}>
                        <Divider />
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="subtitle2" gutterBottom>
                            Pass Information
                        </Typography>
                        <Card variant="outlined">
                            <CardContent>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Pass Number:</Typography>
                                        <Typography fontWeight={500} sx={{ fontFamily: 'monospace' }}>
                                            {pass.passNumber}
                                        </Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Status:</Typography>
                                        <Chip
                                            label={pass.status}
                                            size="small"
                                            sx={{
                                                backgroundColor: pass.status === 'ACTIVE' ? '#4caf50' : '#f44336',
                                                color: '#fff',
                                            }}
                                        />
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Valid From:</Typography>
                                        <Typography>{formatDateTime(pass.validFrom)}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Valid Until:</Typography>
                                        <Typography>{formatDateTime(pass.validUntil)}</Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="subtitle2" gutterBottom>
                            Visitor Details
                        </Typography>
                        <Card variant="outlined">
                            <CardContent>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                        <Avatar sx={{ bgcolor: 'primary.main' }}>
                                            <Person />
                                        </Avatar>
                                        <Box>
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                {pass.visitorName}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {pass.phoneNumber}
                                            </Typography>
                                        </Box>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Purpose:</Typography>
                                        <Typography>{pass.purpose}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student:</Typography>
                                        <Typography>{pass.studentName} ({pass.studentIdNumber})</Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>

                    <Grid item xs={12}>
                        <Typography variant="subtitle2" gutterBottom>
                            Additional Information
                        </Typography>
                        <Card variant="outlined">
                            <CardContent>
                                <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student Room:</Typography>
                                        <Typography>{pass.studentRoom}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Student Hostel:</Typography>
                                        <Typography>{pass.studentHostel}</Typography>
                                    </Box>
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                        <Typography color="text.secondary">Generated By:</Typography>
                                        <Typography>{pass.generatedBy}</Typography>
                                    </Box>
                                </Box>
                            </CardContent>
                        </Card>
                    </Grid>
                </Grid>

                <Box sx={{ textAlign: 'center', mt: 3 }}>
                    <Typography variant="caption" color="text.secondary">
                        This pass is generated electronically and is valid only for the specified date and time.
                    </Typography>
                    <br />
                    <Typography variant="caption" color="text.secondary">
                        {new Date().toLocaleString()}
                    </Typography>
                </Box>
            </Paper>
        </Box>
    );
};

export default VisitorPass;
