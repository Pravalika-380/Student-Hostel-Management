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
    Download,
    Print,
    Search,
    Edit,
    AttachMoney,
    Receipt,
    Cancel,
    Refresh,
} from '@mui/icons-material';
import { feeService } from '../../services/fee.service';
import { studentService } from '../../services/student.service';
import { useNavigate } from 'react-router-dom';
import { getStatusColor, getStatusLabel, formatCurrency, formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const FeeList = () => {
    const [fees, setFees] = useState([]);
    const [loading, setLoading] = useState(true);
    const [students, setStudents] = useState([]);
    const [filters, setFilters] = useState({
        search: '',
        studentId: '',
        status: '',
        fromDate: '',
        toDate: '',
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedFee, setSelectedFee] = useState(null);
    const navigate = useNavigate();

    useEffect(() => {
        fetchFees();
        fetchStudents();
    }, [filters]);

    const fetchFees = async () => {
        setLoading(true);
        try {
            const data = await feeService.getAll(filters);
            setFees(data);
        } catch (error) {
            console.error('Error fetching fees:', error);
        } finally {
            setLoading(false);
        }
    };

    const fetchStudents = async () => {
        try {
            const data = await studentService.getAll();
            setStudents(data);
        } catch (error) {
            console.error('Error fetching students:', error);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await feeService.delete(selectedFee.id);
            setDeleteDialogOpen(false);
            fetchFees();
        } catch (error) {
            console.error('Error deleting fee:', error);
        }
    };

    const handleExport = async () => {
        try {
            const data = await feeService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'fees.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting fees:', error);
        }
    };

    const calculateTotals = () => {
        const total = fees.reduce((sum, fee) => sum + (fee.amount || 0), 0);
        const paid = fees.reduce((sum, fee) => sum + (fee.paidAmount || 0), 0);
        const pending = fees.reduce((sum, fee) => sum + (fee.remainingAmount || 0), 0);
        return { total, paid, pending };
    };

    const totals = calculateTotals();

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Fee Management
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/fees/generate')}
                        sx={{ mr: 1 }}
                    >
                        Generate Fee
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
                        onClick={fetchFees}
                    >
                        Refresh
                    </Button>
                </Box>
            </Box>

            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={4}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                            Total Fee
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'primary.main' }}>
                            {formatCurrency(totals.total)}
                        </Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                            Paid Amount
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'success.main' }}>
                            {formatCurrency(totals.paid)}
                        </Typography>
                    </Paper>
                </Grid>
                <Grid item xs={12} sm={4}>
                    <Paper sx={{ p: 2, textAlign: 'center' }}>
                        <Typography variant="caption" color="text.secondary">
                            Pending Amount
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600, color: 'error.main' }}>
                            {formatCurrency(totals.pending)}
                        </Typography>
                    </Paper>
                </Grid>
            </Grid>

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
                            <InputLabel>Student</InputLabel>
                            <Select
                                value={filters.studentId}
                                onChange={(e) => handleFilterChange('studentId', e.target.value)}
                                label="Student"
                            >
                                <MenuItem value="">All</MenuItem>
                                {students.map((student) => (
                                    <MenuItem key={student.id} value={student.id}>
                                        {student.fullName} ({student.studentId})
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={2}>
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
                    <Grid item xs={12} sm={2}>
                        <TextField
                            fullWidth
                            size="small"
                            label="To Date"
                            type="date"
                            value={filters.toDate}
                            onChange={(e) => handleFilterChange('toDate', e.target.value)}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={2}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Status</InputLabel>
                            <Select
                                value={filters.status}
                                onChange={(e) => handleFilterChange('status', e.target.value)}
                                label="Status"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="PENDING">Pending</MenuItem>
                                <MenuItem value="COMPLETED">Completed</MenuItem>
                                <MenuItem value="OVERDUE">Overdue</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Student</TableCell>
                            <TableCell>Student ID</TableCell>
                            <TableCell>Fee Type</TableCell>
                            <TableCell>Amount</TableCell>
                            <TableCell>Paid</TableCell>
                            <TableCell>Pending</TableCell>
                            <TableCell>Due Date</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {fees.map((fee) => (
                            <TableRow key={fee.id} hover>
                                <TableCell>{fee.studentName}</TableCell>
                                <TableCell>{fee.studentId}</TableCell>
                                <TableCell>{fee.feeType}</TableCell>
                                <TableCell>{formatCurrency(fee.amount)}</TableCell>
                                <TableCell>{formatCurrency(fee.paidAmount)}</TableCell>
                                <TableCell>{formatCurrency(fee.remainingAmount)}</TableCell>
                                <TableCell>{formatDate(fee.dueDate)}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={getStatusLabel(fee.status)}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(fee.status),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <Tooltip title="View">
                                        <IconButton size="small">
                                            <Visibility />
                                        </IconButton>
                                    </Tooltip>
                                        <Tooltip title="Edit">
                                            <IconButton size="small" onClick={() => navigate(`/fees/${fee.id}/edit`)}>
                                                <Edit />
                                            </IconButton>
                                        </Tooltip>
                                    <Tooltip title="Pay">
                                        <IconButton
                                            size="small"
                                            color="success"
                                            onClick={() => navigate(`/fees/pay/${fee.id}`)}
                                        >
                                            <AttachMoney />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Receipt">
                                        <IconButton size="small">
                                            <Receipt />
                                        </IconButton>
                                    </Tooltip>
                                    <Tooltip title="Delete">
                                        <IconButton
                                            size="small"
                                            color="error"
                                            onClick={() => {
                                                setSelectedFee(fee);
                                                setDeleteDialogOpen(true);
                                            }}
                                        >
                                            <Cancel />
                                        </IconButton>
                                    </Tooltip>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Fee Record</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this fee record? This action cannot be undone.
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

export default FeeList;
