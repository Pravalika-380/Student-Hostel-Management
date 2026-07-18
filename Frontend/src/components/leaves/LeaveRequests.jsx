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
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Tooltip,
    Avatar,
    Alert,
} from '@mui/material';
import {
    Add,
    Visibility,
    Edit,
    Delete,
    Search,
    FilterList,
    Download,
    Print,
    CheckCircle,
    Cancel,
    Pending,
    Refresh,
} from '@mui/icons-material';
import { leaveService } from '../../services/leave.service';
import { useNavigate } from 'react-router-dom';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const LeaveRequests = () => {
    const [leaves, setLeaves] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        leaveType: '',
        fromDate: '',
        toDate: '',
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedLeave, setSelectedLeave] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchLeaves();
    }, [filters]);

    const fetchLeaves = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await leaveService.getAll(filters);
            setLeaves(data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to fetch leaves');
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await leaveService.delete(selectedLeave.id);
            setDeleteDialogOpen(false);
            fetchLeaves();
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to delete leave');
        }
    };

    const handleExport = async () => {
        try {
            const data = await leaveService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'leaves.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            setError('Failed to export leaves');
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Leave Requests
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/leaves/new')}
                        sx={{ mr: 1 }}
                    >
                        New Request
                    </Button>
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
                        sx={{ mr: 1 }}
                    >
                        Print
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={fetchLeaves}
                    >
                        Refresh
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
                        <TextField
                            fullWidth
                            size="small"
                            label="Search"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            InputProps={{
                                startAdornment: <Search sx={{ mr: 1, color: 'action.active' }} />,
                            }}
                        />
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
                                <MenuItem value="APPROVED">Approved</MenuItem>
                                <MenuItem value="REJECTED">Rejected</MenuItem>
                                <MenuItem value="CANCELLED">Cancelled</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Leave Type</InputLabel>
                            <Select
                                value={filters.leaveType}
                                onChange={(e) => handleFilterChange('leaveType', e.target.value)}
                                label="Leave Type"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="CASUAL">Casual</MenuItem>
                                <MenuItem value="SICK">Sick</MenuItem>
                                <MenuItem value="EMERGENCY">Emergency</MenuItem>
                                <MenuItem value="WEEKEND">Weekend</MenuItem>
                                <MenuItem value="OTHER">Other</MenuItem>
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
                </Grid>
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Student</TableCell>
                            <TableCell>Leave Type</TableCell>
                            <TableCell>From</TableCell>
                            <TableCell>To</TableCell>
                            <TableCell>Duration</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {leaves.length === 0 ? (
                            <TableRow>
                                <TableCell colSpan={7} align="center">
                                    <Typography sx={{ py: 3 }} color="text.secondary">
                                        No leave requests found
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
                                            <Chip
                                                label={`${days} day${days > 1 ? 's' : ''}`}
                                                size="small"
                                                variant="outlined"
                                            />
                                        </TableCell>
                                        <TableCell>
                                            <Chip
                                                label={getStatusLabel(leave.status)}
                                                size="small"
                                                sx={{
                                                    backgroundColor: getStatusColor(leave.status),
                                                    color: '#fff',
                                                }}
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Tooltip title="View">
                                                <IconButton
                                                    size="small"
                                                    onClick={() => navigate(`/leaves/${leave.id}`)}
                                                >
                                                    <Visibility />
                                                </IconButton>
                                            </Tooltip>
                                            {leave.status === 'PENDING' && (
                                                <>
                                                    <Tooltip title="Edit">
                                                        <IconButton
                                                            size="small"
                                                            onClick={() => navigate(`/leaves/${leave.id}/edit`)}
                                                        >
                                                            <Edit />
                                                        </IconButton>
                                                    </Tooltip>
                                                    <Tooltip title="Cancel">
                                                        <IconButton
                                                            size="small"
                                                            color="error"
                                                            onClick={() => {
                                                                setSelectedLeave(leave);
                                                                setDeleteDialogOpen(true);
                                                            }}
                                                        >
                                                            <Cancel />
                                                        </IconButton>
                                                    </Tooltip>
                                                </>
                                            )}
                                            <Tooltip title="Delete">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => {
                                                        setSelectedLeave(leave);
                                                        setDeleteDialogOpen(true);
                                                    }}
                                                >
                                                    <Delete />
                                                </IconButton>
                                            </Tooltip>
                                        </TableCell>
                                    </TableRow>
                                );
                            })
                        )}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Leave Request</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this leave request? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default LeaveRequests;
