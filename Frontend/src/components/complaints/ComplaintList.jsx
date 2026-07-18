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
    Refresh,
} from '@mui/icons-material';
import { complaintService } from '../../services/complaint.service';
import { useNavigate } from 'react-router-dom';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const ComplaintList = () => {
    const [complaints, setComplaints] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        priority: '',
        fromDate: '',
        toDate: '',
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedComplaint, setSelectedComplaint] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchComplaints();
    }, [filters]);

    const fetchComplaints = async () => {
        setLoading(true);
        try {
            const data = await complaintService.getAll(filters);
            setComplaints(data);
        } catch (error) {
            console.error('Error fetching complaints:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await complaintService.delete(selectedComplaint.id);
            setDeleteDialogOpen(false);
            fetchComplaints();
        } catch (error) {
            console.error('Error deleting complaint:', error);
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
            const data = await complaintService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'complaints.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting complaints:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Complaints
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/complaints/new')}
                        sx={{ mr: 1 }}
                    >
                        New Complaint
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
                        onClick={fetchComplaints}
                    >
                        Refresh
                    </Button>
                </Box>
            </Box>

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
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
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
                                <MenuItem value="IN_PROGRESS">In Progress</MenuItem>
                                <MenuItem value="RESOLVED">Resolved</MenuItem>
                                <MenuItem value="REJECTED">Rejected</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3}>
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
                            <TableCell>Title</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Priority</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell>Created</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {complaints.map((complaint) => (
                            <TableRow key={complaint.id} hover>
                                <TableCell>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Avatar sx={{ width: 32, height: 32 }}>
                                            {complaint.studentName?.charAt(0)}
                                        </Avatar>
                                        <Typography variant="body2">{complaint.studentName}</Typography>
                                    </Box>
                                </TableCell>
                                <TableCell>{complaint.title}</TableCell>
                                <TableCell>{complaint.category || 'General'}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={complaint.priority}
                                        size="small"
                                        sx={{
                                            backgroundColor: getPriorityColor(complaint.priority),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell>
                                    <Chip
                                        label={getStatusLabel(complaint.status)}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(complaint.status),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell>{formatDate(complaint.createdAt)}</TableCell>
                                <TableCell align="right">
                                    <Tooltip title="View">
                                        <IconButton
                                            size="small"
                                            onClick={() => navigate(`/complaints/${complaint.id}`)}
                                        >
                                            <Visibility />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit">
                                        <IconButton
                                            size="small"
                                            onClick={() => navigate(`/complaints/${complaint.id}/edit`)}
                                        >
                                            <Edit />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => {
                                                setSelectedComplaint(complaint);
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
                <DialogTitle>Delete Complaint</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this complaint? This action cannot be undone.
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

export default ComplaintList;
