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
} from '@mui/material';
import {
    CheckCircle,
    Cancel,
    Visibility,
    Pending,
    Refresh,
} from '@mui/icons-material';
import { leaveService } from '../../services/leave.service';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const LeaveApproval = () => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');
    const [selectedLeave, setSelectedLeave] = useState(null);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [actionType, setActionType] = useState('');
    const [remarks, setRemarks] = useState('');

    useEffect(() => {
        fetchPendingLeaves();
    }, []);

    const fetchPendingLeaves = async () => {
        setLoading(true);
        try {
            const data = await leaveService.getPending();
            setLeaves(data);
        } catch (error) {
            setError('Failed to fetch pending leaves');
        } finally {
            setLoading(false);
        }
    };

    const handleAction = (leave, action) => {
        setSelectedLeave(leave);
        setActionType(action);
        setRemarks('');
        setDialogOpen(true);
    };

    const handleConfirm = async () => {
        setSaving(true);
        setError('');
        try {
            if (actionType === 'approve') {
                await leaveService.approve(selectedLeave.id, { remarks });
                setSuccess('Leave approved successfully');
            } else {
                await leaveService.reject(selectedLeave.id, { remarks });
                setSuccess('Leave rejected successfully');
            }
            setDialogOpen(false);
            fetchPendingLeaves();
            setTimeout(() => setSuccess(''), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Action failed');
        } finally {
            setSaving(false);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Leave Approvals
                </Typography>
                <Button
                    variant="outlined"
                    startIcon={<Refresh />}
                    onClick={fetchPendingLeaves}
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
                                <TableCell>Student</TableCell>
                                <TableCell>Leave Type</TableCell>
                                <TableCell>From</TableCell>
                                <TableCell>To</TableCell>
                                <TableCell>Reason</TableCell>
                                <TableCell>Duration</TableCell>
                                <TableCell align="center">Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {leaves.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={7} align="center">
                                        <Typography sx={{ py: 3 }} color="text.secondary">
                                            No pending leave requests
                                        </Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                leaves.map((leave) => {
                                    const days = Math.ceil(
                                        (new Date(leave.toDate) - new Date(leave.fromDate)) / (1000 * 60 * 60 * 24)
                                    ) + 1;
                                    return (
                                        <TableRow key={leave.id} hover>
                                            <TableCell>
                                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                                    <Avatar sx={{ width: 32, height: 32 }}>
                                                        {leave.studentName?.charAt(0)}
                                                    </Avatar>
                                                    <Box>
                                                        <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                            {leave.studentName}
                                                        </Typography>
                                                        <Typography variant="caption" color="text.secondary">
                                                            {leave.studentId}
                                                        </Typography>
                                                    </Box>
                                                </Box>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={leave.leaveType}
                                                    size="small"
                                                    sx={{ backgroundColor: '#2196f3', color: '#fff' }}
                                                />
                                            </TableCell>
                                            <TableCell>{formatDate(leave.fromDate)}</TableCell>
                                            <TableCell>{formatDate(leave.toDate)}</TableCell>
                                            <TableCell>
                                                <Tooltip title={leave.reason}>
                                                    <Typography variant="body2">
                                                        {leave.reason.length > 30 ? leave.reason.substring(0, 30) + '...' : leave.reason}
                                                    </Typography>
                                                </Tooltip>
                                            </TableCell>
                                            <TableCell>
                                                <Chip
                                                    label={`${days} day${days > 1 ? 's' : ''}`}
                                                    size="small"
                                                    variant="outlined"
                                                />
                                            </TableCell>
                                            <TableCell align="center">
                                                <Box sx={{ display: 'flex', gap: 1, justifyContent: 'center' }}>
                                                    <Tooltip title="Approve">
                                                        <IconButton
                                                            color="success"
                                                            onClick={() => handleAction(leave, 'approve')}
                                                        >
                                                            <CheckCircle />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Reject">
                                                        <IconButton
                                                            color="error"
                                                            onClick={() => handleAction(leave, 'reject')}
                                                        >
                                                            <Cancel />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="View">
                                                        <IconButton>
                                                            <Visibility />
                                                        </IconButton>
                                                    </Tooltip>
                                                </Box>
                                            </TableCell>
                                        </TableRow>
                                    );
                                })
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
                <DialogTitle>
                    {actionType === 'approve' ? 'Approve Leave' : 'Reject Leave'}
                </DialogTitle>
                <DialogContent>
                    <Typography variant="body2" sx={{ mb: 2 }}>
                        {actionType === 'approve'
                            ? `Are you sure you want to approve ${selectedLeave?.studentName}'s leave request?`
                            : `Are you sure you want to reject ${selectedLeave?.studentName}'s leave request?`
                        }
                    </Typography>
                    <TextField
                        fullWidth
                        label="Remarks"
                        multiline
                        rows={2}
                        value={remarks}
                        onChange={(e) => setRemarks(e.target.value)}
                        placeholder="Add remarks (optional)"
                    />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
                    <Button
                        onClick={handleConfirm}
                        variant="contained"
                        color={actionType === 'approve' ? 'success' : 'error'}
                        disabled={saving}
                        startIcon={saving ? <CircularProgress size={20} /> : null}
                    >
                        {actionType === 'approve' ? 'Approve' : 'Reject'}
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default LeaveApproval;
