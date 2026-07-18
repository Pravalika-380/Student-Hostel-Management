import React, { useState } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    TextField,
    Button,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    CircularProgress,
    Alert,
    IconButton,
} from '@mui/material';
import {
    Download,
    Print,
    Refresh,
    TrendingUp,
    TrendingDown,
    PieChart,
} from '@mui/icons-material';
import { attendanceService } from '../../services/attendance.service';
import { useAuth } from '../../hooks/useAuth';
import { formatDate, formatCurrency } from '../../utils/helpers';

const AttendanceReport = () => {
    const [loading, setLoading] = useState(false);
    const [report, setReport] = useState(null);
    const [error, setError] = useState('');
    const [filters, setFilters] = useState({
        startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
        endDate: new Date().toISOString().split('T')[0],
        studentId: '',
        hostelId: '',
        status: '',
    });

    const generateReport = async () => {
        setLoading(true);
        setError('');
        try {
            const data = await attendanceService.generateReport(filters);
            setReport(data);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to generate report');
        } finally {
            setLoading(false);
        }
    };

    const handleExport = async () => {
        try {
            const data = await attendanceService.exportReport(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'attendance-report.pdf');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting report:', error);
        }
    };

    const renderSummaryCards = () => {
        if (!report) return null;
        return (
            <Grid container spacing={3} sx={{ mb: 3 }}>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>
                                Total Students
                            </Typography>
                            <Typography variant="h4">{report.totalStudents}</Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>
                                Present
                            </Typography>
                            <Typography variant="h4" color="success.main">
                                {report.present}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>
                                Absent
                            </Typography>
                            <Typography variant="h4" color="error.main">
                                {report.absent}
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
                <Grid item xs={12} sm={6} md={3}>
                    <Card>
                        <CardContent>
                            <Typography color="text.secondary" gutterBottom>
                                Attendance %
                            </Typography>
                            <Typography variant="h4">
                                {report.attendancePercentage}%
                            </Typography>
                        </CardContent>
                    </Card>
                </Grid>
            </Grid>
        );
    };

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Attendance Report
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        onClick={generateReport}
                        startIcon={loading ? <CircularProgress size={20} /> : <Refresh />}
                        sx={{ mr: 1 }}
                    >
                        Generate Report
                    </Button>
                    <Button
                        variant="outlined"
                        onClick={handleExport}
                        startIcon={<Download />}
                        sx={{ mr: 1 }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Print />}
                        onClick={() => window.print()}
                    >
                        Print
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 3, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            label="Start Date"
                            type="date"
                            value={filters.startDate}
                            onChange={(e) => setFilters(prev => ({ ...prev, startDate: e.target.value }))}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            label="End Date"
                            type="date"
                            value={filters.endDate}
                            onChange={(e) => setFilters(prev => ({ ...prev, endDate: e.target.value }))}
                            InputLabelProps={{ shrink: true }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <TextField
                            fullWidth
                            label="Student ID"
                            value={filters.studentId}
                            onChange={(e) => setFilters(prev => ({ ...prev, studentId: e.target.value }))}
                        />
                    </Grid>
                    <Grid item xs={12} sm={3}>
                        <FormControl fullWidth>
                            <InputLabel>Status</InputLabel>
                            <Select
                                value={filters.status}
                                onChange={(e) => setFilters(prev => ({ ...prev, status: e.target.value }))}
                                label="Status"
                            >
                                <MenuItem value="">All</MenuItem>
                                <MenuItem value="PRESENT">Present</MenuItem>
                                <MenuItem value="ABSENT">Absent</MenuItem>
                                <MenuItem value="LATE">Late</MenuItem>
                                <MenuItem value="LEAVE">Leave</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            {error && (
                <Alert severity="error" sx={{ mb: 3 }}>
                    {error}
                </Alert>
            )}

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                    <CircularProgress />
                </Box>
            ) : report && (
                <>
                    {renderSummaryCards()}

                    <TableContainer component={Paper}>
                        <Table>
                            <TableHead>
                                <TableRow>
                                    <TableCell>Student Name</TableCell>
                                    <TableCell>Student ID</TableCell>
                                    <TableCell>Total Days</TableCell>
                                    <TableCell>Present</TableCell>
                                    <TableCell>Absent</TableCell>
                                    <TableCell>Leave</TableCell>
                                    <TableCell>Attendance %</TableCell>
                                    <TableCell>Status</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {report.details?.map((record) => (
                                    <TableRow key={record.studentId}>
                                        <TableCell>{record.studentName}</TableCell>
                                        <TableCell>{record.studentId}</TableCell>
                                        <TableCell>{record.totalDays}</TableCell>
                                        <TableCell>{record.present}</TableCell>
                                        <TableCell>{record.absent}</TableCell>
                                        <TableCell>{record.leave}</TableCell>
                                        <TableCell>{record.attendancePercentage}%</TableCell>
                                        <TableCell>
                                            <Chip
                                                label={record.attendancePercentage >= 75 ? 'Good' : 'Needs Improvement'}
                                                size="small"
                                                sx={{
                                                    backgroundColor: record.attendancePercentage >= 75 ? '#4caf50' : '#ff9800',
                                                    color: '#fff',
                                                }}
                                            />
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </TableContainer>
                </>
            )}
        </Box>
    );
};

export default AttendanceReport;
