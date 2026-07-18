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
    Stepper,
    Step,
    StepLabel,
    StepContent,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Timeline,
    TimelineItem,
    TimelineSeparator,
    TimelineConnector,
    TimelineContent,
    TimelineDot,
    TimelineOppositeContent,
} from '@mui/material';
import {
    ArrowBack,
    CheckCircle,
    Cancel,
    Pending,
    ReportProblem,
    Assignment,
    Done,
    Schedule,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { complaintService } from '../../services/complaint.service';
import { formatDate, formatDateTime } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const ComplaintStatus = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [complaint, setComplaint] = useState(null);
    const [statusHistory, setStatusHistory] = useState([]);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [formData, setFormData] = useState({
        status: '',
        resolution: '',
        remarks: '',
        assignedTo: '',
    });

    useEffect(() => {
        fetchComplaint();
        fetchStatusHistory();
    }, [id]);

    const fetchComplaint = async () => {
        setLoading(true);
        try {
            const data = await complaintService.getById(id);
            setComplaint(data);
            setFormData(prev => ({
                ...prev,
                status: data.status,
                assignedTo: data.assignedToId || '',
            }));
        } catch (error) {
            setError('Failed to load complaint');
        } finally {
            setLoading(false);
        }
    };

    const fetchStatusHistory = async () => {
        try {
            const data = await complaintService.getStatusHistory(id);
            setStatusHistory(data);
        } catch (error) {
            console.error('Error fetching status history:', error);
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

        try {
            await complaintService.updateStatus(id, {
                status: formData.status,
                resolution: formData.resolution,
                remarks: formData.remarks,
            });
            setSuccess(true);
            fetchComplaint();
            fetchStatusHistory();
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update status');
        } finally {
            setSaving(false);
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'PENDING':
                return <Pending color="warning" />;
            case 'IN_PROGRESS':
                return <Assignment color="primary" />;
            case 'RESOLVED':
                return <CheckCircle color="success" />;
            case 'REJECTED':
                return <Cancel color="error" />;
            default:
                return <ReportProblem />;
        }
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!complaint) return <Typography>Complaint not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <IconButton onClick={() => navigate(`/complaints/${id}`)}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Complaint Status - {complaint.title}
                </Typography>
                <Chip
                    label={complaint.status}
                    size="medium"
                    sx={{
                        backgroundColor: getStatusColor(complaint.status),
                        color: '#fff',
                    }}
                />
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 3 }}>Status updated successfully!</Alert>}

            <Grid container spacing={3}>
                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Update Status
                        </Typography>
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                <Grid item xs={12}>
                                    <FormControl fullWidth>
                                        <InputLabel>Status</InputLabel>
                                        <Select
                                            name="status"
                                            value={formData.status}
                                            onChange={handleChange}
                                            label="Status"
                                            required
                                        >
                                            <MenuItem value="PENDING">Pending</MenuItem>
                                            <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                                            <MenuItem value="RESOLVED">Resolved</MenuItem>
                                            <MenuItem value="REJECTED">Rejected</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Resolution"
                                        name="resolution"
                                        multiline
                                        rows={3}
                                        value={formData.resolution}
                                        onChange={handleChange}
                                        placeholder="Describe how the complaint was resolved"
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
                                        placeholder="Additional remarks"
                                    />
                                </Grid>
                            </Grid>

                            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={saving}
                                    startIcon={saving ? <CircularProgress size={20} /> : <Done />}
                                >
                                    Update Status
                                </Button>
                            </Box>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={6}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Status Timeline
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        {statusHistory.length === 0 ? (
                            <Typography color="text.secondary" align="center" sx={{ py: 3 }}>
                                No status history available
                            </Typography>
                        ) : (
                            <Timeline position="left" sx={{ p: 0 }}>
                                {statusHistory.map((history, index) => (
                                    <TimelineItem key={index}>
                                        <TimelineOppositeContent sx={{ m: 'auto 0' }}>
                                            <Typography variant="caption" color="text.secondary">
                                                {formatDateTime(history.changedAt)}
                                            </Typography>
                                        </TimelineOppositeContent>
                                        <TimelineSeparator>
                                            <TimelineDot color={
                                                history.status === 'RESOLVED' ? 'success' :
                                                    history.status === 'REJECTED' ? 'error' :
                                                        history.status === 'IN_PROGRESS' ? 'primary' : 'grey'
                                            }>
                                                {getStatusIcon(history.status)}
                                            </TimelineDot>
                                            {index < statusHistory.length - 1 && <TimelineConnector />}
                                        </TimelineSeparator>
                                        <TimelineContent sx={{ py: '12px', px: 2 }}>
                                            <Typography variant="subtitle2">
                                                {history.status}
                                            </Typography>
                                            <Typography variant="body2" color="text.secondary">
                                                {history.remarks || 'No remarks'}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                By: {history.changedBy || 'System'}
                                            </Typography>
                                        </TimelineContent>
                                    </TimelineItem>
                                ))}
                            </Timeline>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ComplaintStatus;
