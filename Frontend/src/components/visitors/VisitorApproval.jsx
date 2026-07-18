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
    Button,
    Grid,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Tooltip,
    Alert,
    CircularProgress,
    Avatar,
    Divider,
} from '@mui/material';
import {
    CheckCircle,
    Cancel,
    Visibility,
    Refresh,
    PersonAdd,
    PersonRemove,
} from '@mui/icons-material';
import { visitorService } from '../../services/visitor.service';
import { formatDateTime } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const VisitorApproval = () => {
    const [visitors, setVisitors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [selectedVisitor, setSelectedVisitor] = useState(null);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [actionType, setActionType] = useState('');
    const [remarks, setRemarks] = useState('');

    useEffect(() => {
        fetchPendingVisitors();
    }, []);

    const fetchPendingVisitors = async () => {
        setLoading(true);
        try {
            const data = await visitorService.getPending();
            setVisitors(data);
        } catch (error) {
            setError('Failed to fetch pending visitors');
        } finally {
            setLoading(false);
        }
    };

    const handleAction = (visitor, action) => {
        setSelectedVisitor(visitor);
        setActionType(action);
        setRemarks('');
        setDialogOpen(true);
    };

    const handleConfirm = async () => {
        setSaving(true);
        setError('');
        try {
            if (actionType === 'approve') {
                await visitorService.approve(selectedVisitor.id, { remarks });
                setSuccess('Visitor approved successfully');
            } else if (actionType === 'reject') {
                await visitorService.reject(selectedVisitor.id, { remarks });
                setSuccess('Visitor rejected successfully');
            } else if (actionType === 'checkin') {
                await visitorService.checkIn(selectedVisitor.id);
                setSuccess('Visitor checked in successfully');
            } else if (actionType === 'checkout') {
                await visitorService.checkOut(selectedVisitor.id);
                setSuccess('Visitor checked out successfully');
            }
            setDialogOpen(false);
            fetchPendingVisitors();
            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Action failed');
        } finally {
            setSaving(false);
        }
    };

    const getStatusColor = (status) => {
        const colors = {
            WAITING: '#ff9800',
            APPROVED: '#2196f3',
            REJECTED: '#f44336',
            CHECKED_IN: '#4caf50',
            CHECKED_OUT: '#9e9e9e',
        };
        return colors[status] || '#9e9e9e';
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Visitor Approvals
                </Typography>
                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={fetchPendingVisitors}
                >
                    Refresh
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>{success}</Alert>}

            <Paper>
                <TableContainer>
                    <Table>
                        <TableHead>
                            <TableRow>
                                <TableCell>Visitor</TableCell>
                                <TableCell>Student</TableCell>
                                <TableCell>Relation</TableCell>
                                <TableCell>Purpose</TableCell>
                                <TableCell>Check In</TableCell>
                                <TableCell>Status</TableCell>
                                <TableCell align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {visitors.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} align="center">
                                        <Typography sx={{ py: 3 }} color="text.secondary">
                                            No pending visitor requests
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                visitors.map((visitor) => (
                                    <TableRow key={visitor.id} hover>
                                        <TableCell>
                                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                <Avatar sx={{ width: 32, height: 32 }}>
                                                    {visitor.visitorName?.charAt(0)}
                                                </Avatar>
                                                <Box>
                                                    <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                        {visitor.visitorName}
                                                    </Typography>
                                                    <Typography variant="caption" color="text.secondary">
                                                        {visitor.phoneNumber}
                                                    </Typography>
                                                </Box>
                                            </Box>
                                        </TableCell>
                                        <TableCell>{visitor.studentName}</TableCell>
                                        <TableCell>{visitor.relation}</TableCell>
                                        <TableCell>{visitor.purpose}</TableCell>
                                        <TableCell>{formatDateTime(visitor.checkInTime)}</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={visitor.status}
                                                size="small"
                                                sx={{
                                                    backgroundColor: getStatusColor(visitor.status),
                                                    color: '#fff',
                                                }}
                                            />
                                        </TableCell>
                                        <TableCell align="center">
                                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                                                {visitor.status === 'WAITING' && (
                                                    <>
                                                        <Tooltip title="Approve">
                                                            <IconButton
                                                                color="success"
                                                                onClick={() => handleAction(visitor, 'approve')}
                                                            >
                                                                <CheckCircle />
                                                            </IconButton>
                                                        </Tooltip>
                                                        <Tooltip title="Reject">
                                                            <IconButton
                                                                color="error"
                                                                onClick={() => handleAction(visitor, 'reject')}
                                                            >
                                                                <Cancel />
                                                            </IconButton>
                                                        </Tooltip>
                                                    </>
                                                )}
                                                {visitor.status === 'APPROVED' && (
                                                    <Tooltip title="Check In">
                                                        <IconButton
                                                            color="primary"
                                                            onClick={() => handleAction(visitor, 'checkin')}
                                                        >
                                                            <PersonAdd />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}
                                                {visitor.status === 'CHECKED_IN' && (
                                                    <Tooltip title="Check Out">
                                                        <IconButton
                                                            color="warning"
                                                            onClick={() => handleAction(visitor, 'checkout')}
                                                        >
                                                            <PersonRemove />
                                                        </IconButton>
                                                    </Tooltip>
                                                )}
                                                <Tooltip title="View">
                                                    <IconButton>
                                                        <Visibility />
                                                    </IconButton>
                                                </Tooltip>
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {actionType === 'approve' ? 'Approve Visitor' :
                        actionType === 'reject' ? 'Reject Visitor' :
                            actionType === 'checkin' ? 'Check In Visitor' :
                                'Check Out Visitor'}
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                        {actionType === 'approve' && `Are you sure you want to approve ${selectedVisitor?.visitorName}'s visit?`}
                        {actionType === 'reject' && `Are you sure you want to reject ${selectedVisitor?.visitorName}'s visit?`}
                        {actionType === 'checkin' && `Confirm check-in for ${selectedVisitor?.visitorName}`}
                        {actionType === 'checkout' && `Confirm check-out for ${selectedVisitor?.visitorName}`}
                    </Typography>
                    {(actionType === 'approve' || actionType === 'reject') && (
                        <TextField
                            fullWidth
                            label="Remarks"
                            multiline
                            rows={2}
                            value={remarks}
                            onChange={(e) => setRemarks(e.target.value)}
                            placeholder="Add remarks (optional)"
                        />
                    )}
                    {selectedVisitor && (
                        <Box sx={{ mt: 2, p: 2, bgcolor: 'grey.50', borderRadius: 1 }}>
                            <Typography variant="subtitle2">Visitor Details</Typography>
                            <Divider sx={{ my: 1 }} />
                            <Typography variant="body2">
                                <strong>Name:</strong> {selectedVisitor.visitorName}
                            </Typography>
                            <Typography variant="body2">
                                <strong>Student:</strong> {selectedVisitor.studentName}
                            </Typography>
                            <Typography variant="body2">
                                <strong>Purpose:</strong> {selectedVisitor.purpose}
                            </Typography>
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleConfirm}
                        variant="contained"
                        color={
                            actionType === 'approve' || actionType === 'checkin' ? 'success' :
                                actionType === 'reject' ? 'error' : 'warning'
                        }
                        disabled={saving}
                        startIcon={saving ? <CircularProgress size={20} /> : null}
                    >
                        {actionType === 'approve' ? 'Approve' :
                            actionType === 'reject' ? 'Reject' :
                                actionType === 'checkin' ? 'Check In' : 'Check Out'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default VisitorApproval;
