import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    Chip,
    Button,
    IconButton,
    Divider,
    CircularProgress,
    Alert,
    Avatar,
} from '@mui/material';
import {
    ArrowBack,
    Edit,
    Delete,
    CalendarToday,
    Person,
    Announcement,
    Share,
    Print,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { noticeService } from '../../services/notice.service';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const NoticeDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [notice, setNotice] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchNotice();
    }, [id]);

    const fetchNotice = async () => {
        setLoading(true);
        try {
            const data = await noticeService.getById(id);
            setNotice(data);
        } catch (error) {
            setError('Failed to load notice');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this notice?')) {
            try {
                await noticeService.delete(id);
                navigate('/notices');
            } catch (error) {
                setError('Failed to delete notice');
            }
        }
    };

    const handlePrint = () => {
        window.print();
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!notice) return <Typography>Notice not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/notices')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {notice.title}
                    </Typography>
                    <Chip
                        label={notice.isActive ? 'Active' : 'Inactive'}
                        size="small"
                        sx={{
                            backgroundColor: notice.isActive ? '#4caf50' : '#f44336',
                            color: '#fff',
                        }}
                    />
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
                        startIcon={<Share />}
                        sx={{ mr: 1 }}
                    >
                        Share
                    </Button>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/notices/${id}/edit`)}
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
                <Grid item xs={12} md={8}>
                    <Paper sx={{ p: 3 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1, mb: 2 }}>
                            <Announcement color="primary" />
                            <Typography variant="h6">{notice.title}</Typography>
                        </Box>
                        <Divider sx={{ mb: 3 }} />
                        <Typography variant="body1" sx={{ whiteSpace: 'pre-wrap', lineHeight: 1.8 }}>
                            {notice.content}
                        </Typography>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>Notice Information</Typography>
                        <Divider sx={{ mb: 2 }} />

                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <CalendarToday color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Published</Typography>
                                    <Typography>{formatDate(notice.publishedDate)}</Typography>
                                </Box>
                            </Box>

                            {notice.expiryDate && (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <CalendarToday color="action" />
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">Expires</Typography>
                                        <Typography>{formatDate(notice.expiryDate)}</Typography>
                                    </Box>
                                </Box>
                            )}

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Person color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Posted By</Typography>
                                    <Typography>{notice.createdByName || 'Admin'}</Typography>
                                </Box>
                            </Box>

                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                <Announcement color="action" />
                                <Box>
                                    <Typography variant="caption" color="text.secondary">Priority</Typography>
                                    <Chip
                                        label={notice.priority}
                                        size="small"
                                        sx={{
                                            backgroundColor: notice.priority === 'HIGH' ? '#f44336' :
                                                notice.priority === 'MEDIUM' ? '#ff9800' : '#4caf50',
                                            color: '#fff',
                                        }}
                                    />
                                </Box>
                            </Box>

                            {notice.hostelName && (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                    <Announcement color="action" />
                                    <Box>
                                        <Typography variant="caption" color="text.secondary">Target Hostel</Typography>
                                        <Typography>{notice.hostelName}</Typography>
                                    </Box>
                                </Box>
                            )}
                        </Box>

                        <Divider sx={{ my: 2 }} />

                        <Box>
                            <Typography variant="subtitle2" gutterBottom>Status</Typography>
                            <Chip
                                label={notice.isActive ? 'Active' : 'Inactive'}
                                sx={{
                                    backgroundColor: notice.isActive ? '#4caf50' : '#f44336',
                                    color: '#fff',
                                }}
                            />
                        </Box>
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default NoticeDetails;
