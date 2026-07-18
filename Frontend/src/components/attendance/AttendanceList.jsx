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
    MenuItem,
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Grid,
    FormControl,
    InputLabel,
    Select,
} from '@mui/material';
import {
    Edit,
    Delete,
    Visibility,
    QrCodeScanner,
    Print,
    Download,
    Search,
    FilterList,
} from '@mui/icons-material';
import { attendanceService } from '../../services/attendance.service';
import { useAuth } from '../../hooks/useAuth';
import { getStatusColor, getStatusLabel, formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';
import QRScanner from './QRScanner.jsx';

const AttendanceList = () => {
    const [attendance, setAttendance] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [filters, setFilters] = useState({
        date: '',
        status: '',
        studentId: '',
    });
    const [openScanner, setOpenScanner] = useState(false);
    const [selectedAttendance, setSelectedAttendance] = useState(null);
    const { user } = useAuth();

    useEffect(() => {
        fetchAttendance();
    }, [filters]);

    const fetchAttendance = async () => {
        setLoading(true);
        try {
            const data = await attendanceService.getAll(filters);
            setAttendance(data);
        } catch (error) {
            console.error('Error fetching attendance:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = () => {
        fetchAttendance();
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async (id) => {
        if (window.confirm('Are you sure you want to delete this attendance record?')) {
            try {
                await attendanceService.delete(id);
                fetchAttendance();
            } catch (error) {
                console.error('Error deleting attendance:', error);
            }
        }
    };

    const handleView = (attendance) => {
        setSelectedAttendance(attendance);
    };

    const handlePrint = () => {
        window.print();
    };

    const handleExport = async () => {
        try {
            const data = await attendanceService.exportReport(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'attendance-report.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting attendance:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Attendance Records
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<QrCodeScanner />}
                        onClick={() => setOpenScanner(true)}
                        sx={{ mr: 1 }}
                    >
                        Scan QR
                    </Button>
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
                        startIcon={<Download />}
                        onClick={handleExport}
                    >
                        Export
                    </Button>
                </Box>
            </Box>

            {/* Filters */}
            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2} alignItems="center">
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Search"
                            value={search}
                            onChange={(e) => setSearch(e.target.value)}
                            InputProps={{
                                endAdornment: (
                                    <IconButton onClick={handleSearch}>
                                        <Search />
                                    </IconButton>
                                ),
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Date"
                            type="date"
                            value={filters.date}
                            onChange={(e) => handleFilterChange('date', e.target.value)}
                            InputLabelProps={{ shrink: true }}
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
                                <MenuItem value="PRESENT">Present</MenuItem>
                                <MenuItem value="ABSENT">Absent</MenuItem>
                                <MenuItem value="LATE">Late</MenuItem>
                                <MenuItem value="LEAVE">Leave</MenuItem>
                                <MenuItem value="HOLIDAY">Holiday</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Student ID"
                            value={filters.studentId}
                            onChange={(e) => handleFilterChange('studentId', e.target.value)}
                        />
                    </Grid>
                </Grid>
            </Paper>

            {/* Table */}
            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Student Name</TableCell>
                            <TableCell>Student ID</TableCell>
                            <TableCell>Date</TableCell>
                            <TableCell>Check In</TableCell>
                            <TableCell>Check Out</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {attendance.map((record) => (
                            <TableRow key={record.id}>
                                <TableCell>{record.studentName}</TableCell>
                                <TableCell>{record.studentId}</TableCell>
                                <TableCell>{formatDate(record.date)}</TableCell>
                                <TableCell>{record.checkInTime || '-'}</TableCell>
                                <TableCell>{record.checkOutTime || '-'}</TableCell>
                                <TableCell>
                                    <Chip
                                        label={getStatusLabel(record.status)}
                                        size="small"
                                        sx={{
                                            backgroundColor: getStatusColor(record.status),
                                            color: '#fff',
                                        }}
                                    />
                                </TableCell>
                                <TableCell align="right">
                                    <IconButton
                                        size="small"
                                        onClick={() => handleView(record)}
                                        color="primary"
                                    >
                                        <Visibility />
                                    </IconButton>
                                    <IconButton
                                        size="small"
                                        color="primary"
                                    >
                                        <Edit />
                                    </IconButton>
                                    <IconButton
                                        size="small"
                                        color="error"
                                        onClick={() => handleDelete(record.id)}
                                    >
                                        <Delete />
                                    </IconButton>
                                </TableCell>
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </TableContainer>

            {/* QR Scanner Dialog */}
            <Dialog
                open={openScanner}
                onClose={() => setOpenScanner(false)}
                maxWidth="sm"
                fullWidth
            >
                <DialogTitle>Scan QR Code</DialogTitle>
                <DialogContent>
                    <QRScanner onScan={(data) => {
                        console.log('Scanned data:', data);
                        setOpenScanner(false);
                    }} />
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setOpenScanner(false)}>Cancel</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default AttendanceList;
