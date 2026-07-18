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
    CheckCircle,
    Cancel,
    PersonAdd,
    Refresh,
} from '@mui/icons-material';
import { visitorService } from '../../services/visitor.service';
import { useNavigate } from 'react-router-dom';
import { getStatusColor, getStatusLabel, formatDateTime } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const VisitorList = () => {
    const [visitors, setVisitors] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        status: '',
        fromDate: '',
        toDate: '',
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedVisitor, setSelectedVisitor] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchVisitors();
    }, [filters]);

    const fetchVisitors = async () => {
        setLoading(true);
        try {
            const data = await visitorService.getAll(filters);
            setVisitors(data);
        } catch (error) {
            console.error('Error fetching visitors:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await visitorService.delete(selectedVisitor.id);
            setDeleteDialogOpen(false);
            fetchVisitors();
        } catch (error) {
            console.error('Error deleting visitor:', error);
        }
    };

    const handleApprove = async (id) => {
        try {
            await visitorService.approve(id);
            fetchVisitors();
        } catch (error) {
            console.error('Error approving visitor:', error);
        }
    };

    const handleReject = async (id) => {
        try {
            await visitorService.reject(id);
            fetchVisitors();
        } catch (error) {
            console.error('Error rejecting visitor:', error);
        }
    };

    const handleExport = async () => {
        try {
            const data = await visitorService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'visitors.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting visitors:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Visitors
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<PersonAdd />}
                        onClick={() => navigate('/visitors/new')}
                        sx={{ mr: 1 }}
                    >
                        Register Visitor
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
                        onClick={fetchVisitors}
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
                                <MenuItem value="WAITING">Waiting</MenuItem>
                                <MenuItem value="APPROVED">Approved</MenuItem>
                                <MenuItem value="REJECTED">Rejected</MenuItem>
                                <MenuItem value="CHECKED_IN">Checked In</MenuItem>
                                <MenuItem value="CHECKED_OUT">Checked Out</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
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
                            <TableCell>Visitor</TableCell>
                            <TableCell>Student</TableCell>
                            <TableCell>Relation</TableCell>
                            <TableCell>Purpose</TableCell>
                            <TableCell>Check In</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {visitors.map((visitor) => (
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
                                        label={getStatusLabel(visitor.status)}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(visitor.status),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    {visitor.status === 'WAITING' && (
                                        <>
                                            <Tooltip title="Approve">
                                                <IconButton
                                                    size="small"
                                                    color="success"
                                                    onClick={() => handleApprove(visitor.id)}
                                                >
                                                    <CheckCircle />
                                                </IconButton>
                                            </Tooltip>
                                            <Tooltip title="Reject">
                                                <IconButton
                                                    size="small"
                                                    color="error"
                                                    onClick={() => handleReject(visitor.id)}
                                                >
                                                    <Cancel />
                                                </IconButton>
                                            </Tooltip>
                                        </>
                                    )}
                                    <Tooltip title="View">
                                        <IconButton size="small">
                                            <Visibility />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Edit">
                                        <IconButton size="small" onClick={() => navigate(`/visitors/${visitor.id}/edit`)}>
                                            <Edit />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => {
                                                setSelectedVisitor(visitor);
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
                <DialogTitle>Delete Visitor</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this visitor record? This action cannot be undone.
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

export default VisitorList;
