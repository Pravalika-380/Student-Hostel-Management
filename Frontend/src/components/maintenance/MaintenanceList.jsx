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
    InputAdornment,
} from '@mui/material';
import {
    Add,
    Visibility,
    Edit,
    Delete,
    Search,
    Download,
    Print,
    Assignment,
    CheckCircle,
    Refresh,
    Cancel,
} from '@mui/icons-material';
import { maintenanceService } from '../../services/maintenance.service';
import { useNavigate } from 'react-router-dom';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const MaintenanceList = () => {
    const [requests, setRequests] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedRequest, setSelectedRequest] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchRequests();
    }, [filters]);

    const fetchRequests = async () => {
        setLoading(true);
        try {
            const data = await maintenanceService.getAll(filters);
            setRequests(data);
        } catch (error) {
            console.error('Error fetching maintenance requests:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await maintenanceService.delete(selectedRequest.id);
            setDeleteDialogOpen(false);
            fetchRequests();
        } catch (error) {
            console.error('Error deleting maintenance request:', error);
        }
    };

    const handleComplete = async (id) => {
        try {
            await maintenanceService.completeWork(id);
            fetchRequests();
        } catch (error) {
            console.error('Error completing maintenance:', error);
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

    const handleExport = async () => {
        try {
            const data = await maintenanceService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'maintenance.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting maintenance:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Maintenance Requests
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/maintenance/new')}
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
                        startIcon={<Refresh />}
                        onClick={fetchRequests}
                    >
                        Refresh
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Search"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Status</InputLabel>
                            <Select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                                label="Status"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="PENDING">Pending</MenuItem>
                                <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                                <MenuItem value="COMPLETED">Completed</MenuItem>
                                <MenuItem value="CANCELLED">Cancelled</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Priority</InputLabel>
                            <Select
                                value={filters.priority}
                                onChange={(e) => handleFilterChange('priority', e.target.value)}
                                label="Priority"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="LOW">Low</MenuItem>
                                <MenuItem value="MEDIUM">Medium</MenuItem>
                                <MenuItem value="HIGH">High</MenuItem>
                                <MenuItem value="URGENT">Urgent</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Title</TableCell>
                            <TableCell>Room</TableCell>
                            <TableCell>Reported By</TableCell>
                            <TableCell>Priority</TableCell>
                            <TableCell>Assigned To</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Created</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {requests.map((request) => (
                            <TableRow key={request.id} hover>
                                <TableCell>{request.title}</TableCell>
                                <TableCell>{request.roomNumber}</TableCell>
                                <TableCell>{request.reportedByName}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={request.priority}
                                        size="small"
                                        sx={{
                                            backgroundColor: getPriorityColor(request.priority),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell>{request.assignedToName || 'Unassigned'}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={getStatusLabel(request.status)}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(request.status),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell>{formatDate(request.createdAt)}</TableCell>
                                <TableCell align="right">
                                    {request.status === 'PENDING' && (
                                        <Tooltip title="Assign">
                                            <IconButton
                                                size="small"
                                                color="primary"
                                                onClick={() => navigate(`/maintenance/${request.id}/assign`)}
                                            >
                                                <Assignment />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                    {request.status === 'IN_PROGRESS' && (
                                        <Tooltip title="Complete">
                                            <IconButton
                                                size="small"
                                                color="success"
                                                onClick={() => handleComplete(request.id)}
                                            >
                                                <CheckCircle />
                                            </IconButton>
                                        </Tooltip>
                                    )}
                                    <Tooltip title="View">
                                        <IconButton size="small">
                                            <Visibility />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => {
                                                setSelectedRequest(request);
                                                setDeleteDialogOpen(true);
                                            }}
                                        >
                                            <Delete />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Maintenance Request</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this maintenance request? This action cannot be undone.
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

export default MaintenanceList;
