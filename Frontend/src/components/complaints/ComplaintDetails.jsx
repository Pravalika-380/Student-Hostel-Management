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
    List,
    ListItem,
    ListItemText,
    ListItemIcon,
} from '@mui/material';
import {
    ArrowBack,
    Edit,
    Delete,
    Person,
    Category,
    PriorityHigh,
    Schedule,
    Assignment,
    CheckCircle,
    Cancel,
    ReportProblem,
    Email,
    Phone,
    LocationOn,
} from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { complaintService } from '../../services/complaint.service';
import { formatDate, formatDateTime, getStatusColor, getStatusLabel } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const ComplaintDetails = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(true);
    const [complaint, setComplaint] = useState(null);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchComplaint();
    }, [id]);

    const fetchComplaint = async () => {
        setLoading(true);
        try {
            const data = await complaintService.getById(id);
            setComplaint(data);
        } catch (error) {
            setError('Failed to load complaint details');
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        if (window.confirm('Are you sure you want to delete this complaint?')) {
            try {
                await complaintService.delete(id);
                navigate('/complaints');
            } catch (error) {
                setError('Failed to delete complaint');
            }
        }
    };

    const getPriorityColor = (priority) => {
        const colors = {
            LOW: '#4caf50',
            MEDIUM: '#ff9800',
            HIGH: '#f44336',
            URGENT: '#d32f2f',
        };
        return colors[priority] || '#9e9e9e';
    };

    if (loading) return <LoadingSpinner />;
    if (error) return <Alert severity="error">{error}</Alert>;
    if (!complaint) return <Typography>Complaint not found</Typography>;

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', mb: 3 }}>
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                    <IconButton onClick={() => navigate('/complaints')}>
                        <ArrowBack />
                    </IconButton>
                    <Typography variant="h5" sx={{ fontWeight: 600 }}>
                        {complaint.title}
                    </Typography>
                    <Chip
                        label={getStatusLabel(complaint.status)}
                        size="medium"
                        sx={{
                            backgroundColor: getStatusColor(complaint.status),
                            color: '#fff',
                        }}
                    />
                </Box>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Edit />}
                        onClick={() => navigate(`/complaints/${id}/status`)}
                        sx={{ mr: 1 }}
                    >
                        Update Status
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
                        <Typography variant="h6" gutterBottom>
                            Description
                        </Typography>
                        <Typography variant="body1" paragraph>
                            {complaint.description}
                        </Typography>

                        {complaint.resolution && (
                            <>
                                <Divider sx={{ my: 3 }} />
                                <Typography variant="h6" gutterBottom color="success.main">
                                    Resolution
                                </Typography>
                                <Typography variant="body1" paragraph>
                                    {complaint.resolution}
                                </Typography>
                            </>
                        )}
                    </Paper>
                </Grid>

                <Grid item xs={12} md={4}>
                    <Paper sx={{ p: 3 }}>
                        <Typography variant="h6" gutterBottom>
                            Complaint Details
                        </Typography>
                        <Divider sx={{ mb: 2 }} />

                        <List dense>
                            <ListItem>
                                <ListItemIcon>
                                    <Person />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Student"
                                    secondary={complaint.studentName}
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <Assignment />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Student ID"
                                    secondary={complaint.studentIdNumber}
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <Category />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Category"
                                    secondary={complaint.category || 'General'}
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <PriorityHigh sx={{ color: getPriorityColor(complaint.priority) }} />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Priority"
                                    secondary={
                                        <Chip
                                            label={complaint.priority}
                                            size="small"
                                            sx={{
                                                backgroundColor: getPriorityColor(complaint.priority),
                                                color: '#fff',
                                            }}
                                        />
                                    }
                                />
                            </ListItem>
                            <ListItem>
                                <ListItemIcon>
                                    <Schedule />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Created"
                                    secondary={formatDateTime(complaint.createdAt)}
                                />
                            </ListItem>
                            {complaint.resolvedDate && (
                                <ListItem>
                                    <ListItemIcon>
                                        <CheckCircle color="success" />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Resolved"
                                        secondary={formatDateTime(complaint.resolvedDate)}
                                    />
                                </ListItem>
                            )}
                            <ListItem>
                                <ListItemIcon>
                                    <LocationOn />
                                </ListItemIcon>
                                <ListItemText
                                    primary="Location"
                                    secondary={complaint.location || 'Not specified'}
                                />
                            </ListItem>
                            {complaint.assignedTo && (
                                <ListItem>
                                    <ListItemIcon>
                                        <Assignment />
                                    </ListItemIcon>
                                    <ListItemText
                                        primary="Assigned To"
                                        secondary={complaint.assignedToName}
                                    />
                                </ListItem>
                            )}
                        </List>

                        {complaint.imageUrl && (
                            <>
                                <Divider sx={{ my: 2 }} />
                                <Typography variant="subtitle2" gutterBottom>
                                    Attached Image
                                </Typography>
                                <Box
                                    component="img"
                                    src={complaint.imageUrl}
                                    alt="Complaint attachment"
                                    sx={{
                                        width: '100%',
                                        maxHeight: 200,
                                        objectFit: 'cover',
                                        borderRadius: 1,
                                    }}
                                />
                            </>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default ComplaintDetails;
