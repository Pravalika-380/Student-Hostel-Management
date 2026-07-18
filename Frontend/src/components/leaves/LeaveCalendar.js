import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    Chip,
    IconButton,
    Button,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
} from '@mui/material';
import {
    ChevronLeft,
    ChevronRight,
    Today,
    Event,
    CheckCircle,
    Cancel,
    Pending,
    Add,
} from '@mui/icons-material';
import { leaveService } from '../../services/leave.service';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const LeaveCalendar = () => {
    const [loading, setLoading] = useState(true);
    const [leaves, setLeaves] = useState([]);
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState(null);
    const [dialogOpen, setDialogOpen] = useState(false);
    const [error, setError] = useState('');

    useEffect(() => {
        fetchLeaves();
    }, [currentDate]);

    const fetchLeaves = async () => {
        setLoading(true);
        try {
            const year = currentDate.getFullYear();
            const month = currentDate.getMonth() + 1;
            const data = await leaveService.getCalendar({ year, month });
            setLeaves(data);
        } catch (error) {
            setError('Failed to fetch leave calendar');
        } finally {
            setLoading(false);
        }
    };

    const getDaysInMonth = (date) => {
        const year = date.getFullYear();
        const month = date.getMonth();
        const firstDay = new Date(year, month, 1);
        const lastDay = new Date(year, month + 1, 0);
        const days = [];
        const startDayOfWeek = firstDay.getDay();
        const totalDays = lastDay.getDate();

        // Add empty days before first day
        for (let i = 0; i < startDayOfWeek; i++) {
            days.push(null);
        }

        // Add days of month
        for (let i = 1; i <= totalDays; i++) {
            const dateObj = new Date(year, month, i);
            const dayLeaves = leaves.filter(leave => {
                const fromDate = new Date(leave.fromDate);
                const toDate = new Date(leave.toDate);
                return dateObj >= fromDate && dateObj <= toDate;
            });
            days.push({
                date: i,
                dayOfWeek: dateObj.getDay(),
                isToday: dateObj.toDateString() === new Date().toDateString(),
                leaves: dayLeaves,
            });
        }

        return days;
    };

    const getStatusColor = (status) => {
        switch (status) {
            case 'APPROVED':
                return '#4caf50';
            case 'REJECTED':
                return '#f44336';
            case 'PENDING':
                return '#ff9800';
            default:
                return '#9e9e9e';
        }
    };

    const getStatusIcon = (status) => {
        switch (status) {
            case 'APPROVED':
                return <CheckCircle sx={{ fontSize: 14 }} />;
            case 'REJECTED':
                return <Cancel sx={{ fontSize: 14 }} />;
            case 'PENDING':
                return <Pending sx={{ fontSize: 14 }} />;
            default:
                return null;
        }
    };

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };

    const handleToday = () => {
        setCurrentDate(new Date());
    };

    const days = getDaysInMonth(currentDate);
    const monthName = currentDate.toLocaleString('default', { month: 'long' });
    const year = currentDate.getFullYear();

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Leave Calendar
                </Typography>
                <Box sx={{ display: 'flex', gap: 1 }}>
                    <Button
                        variant="outlined"
                        startIcon={<Today />}
                        onClick={handleToday}
                        size="small"
                    >
                        Today
                    </Button>
                </Box>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}

            <Paper sx={{ p: 3 }}>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                    <IconButton onClick={handlePrevMonth}>
                        <ChevronLeft />
                    </IconButton>
                    <Typography variant="h6">
                        {monthName} {year}
                    </Typography>
                    <IconButton onClick={handleNextMonth}>
                        <ChevronRight />
                    </IconButton>
                </Box>

                <Grid container spacing={1}>
                    {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((day) => (
                        <Grid item xs key={day}>
                            <Typography
                                align="center"
                                sx={{
                                    fontWeight: 600,
                                    py: 1,
                                    backgroundColor: 'grey.100',
                                    borderRadius: 1,
                                }}
                            >
                                {day}
                            </Typography>
                        </Grid>
                    ))}
                    {days.map((day, index) => (
                        <Grid item xs key={index}>
                            <Paper
                                sx={{
                                    p: 1,
                                    minHeight: 100,
                                    backgroundColor: day?.isToday ? 'primary.50' : 'transparent',
                                    border: day?.isToday ? '2px solid' : '1px solid',
                                    borderColor: day?.isToday ? 'primary.main' : 'grey.200',
                                    cursor: day ? 'pointer' : 'default',
                                    '&:hover': day && {
                                        backgroundColor: 'grey.50',
                                        boxShadow: 2,
                                    },
                                }}
                                onClick={() => day && setSelectedDate(day)}
                            >
                                {day ? (
                                    <>
                                        <Typography
                                            sx={{
                                                fontWeight: day.isToday ? 700 : 400,
                                                color: day.isToday ? 'primary.main' : 'text.primary',
                                            }}
                                        >
                                            {day.date}
                                        </Typography>
                                        <Box sx={{ mt: 0.5 }}>
                                            {day.leaves.map((leave, idx) => (
                                                <Chip
                                                    key={idx}
                                                    size="small"
                                                    icon={getStatusIcon(leave.status)}
                                                    label={leave.studentName}
                                                    sx={{
                                                        mb: 0.5,
                                                        width: '100%',
                                                        fontSize: '0.65rem',
                                                        height: 20,
                                                        backgroundColor: `${getStatusColor(leave.status)}20`,
                                                        '& .MuiChip-label': {
                                                            fontSize: '0.6rem',
                                                            overflow: 'hidden',
                                                            textOverflow: 'ellipsis',
                                                        },
                                                    }}
                                                />
                                            ))}
                                        </Box>
                                    </>
                                ) : null}
                            </Paper>
                        </Grid>
                    ))}
                </Grid>
            </Paper>

            <Dialog open={Boolean(selectedDate)} onClose={() => setSelectedDate(null)} maxWidth="md" fullWidth>
                <DialogTitle>
                    Leaves for {selectedDate?.date} {monthName} {year}
                </DialogTitle>
                <DialogContent>
                    {selectedDate?.leaves.length === 0 ? (
                        <Typography color="text.secondary" sx={{ py: 2 }}>
                            No leaves on this day
                        </Typography>
                    ) : (
                        <Box sx={{ mt: 2 }}>
                            {selectedDate?.leaves.map((leave, idx) => (
                                <Card key={idx} sx={{ mb: 2 }}>
                                    <CardContent>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                            <Box>
                                                <Typography variant="subtitle1">{leave.studentName}</Typography>
                                                <Typography variant="body2" color="text.secondary">
                                                    {leave.leaveType} - {formatDate(leave.fromDate)} to {formatDate(leave.toDate)}
                                                </Typography>
                                                <Typography variant="body2">{leave.reason}</Typography>
                                            </Box>
                                            <Chip
                                                label={leave.status}
                                                size="small"
                                                sx={{
                                                    backgroundColor: getStatusColor(leave.status),
                                                    color: '#fff',
                                                }}
                                            />
                                        </Box>
                                    </CardContent>
                                </Card>
                            ))}
                        </Box>
                    )}
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setSelectedDate(null)}>Close</Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default LeaveCalendar;
