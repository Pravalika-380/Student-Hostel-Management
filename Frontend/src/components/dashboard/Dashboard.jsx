import React, { useState, useEffect } from 'react';
import {
    Box,
    Grid,
    Paper,
    Typography,
    LinearProgress,
    IconButton,
    Button,
} from '@mui/material';
import {
    People,
    Home,
    Bed,
    AttachMoney,
    TrendingUp,
    TrendingDown,
    Refresh,
    MoreVert,
    Assessment,
    PictureAsPdf,
    FileDownload,
} from '@mui/icons-material';
import { Line, Bar, Doughnut } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler,
} from 'chart.js';
import { dashboardService } from '../../services/dashboard.service';
import { useAuth } from '../../context/AuthContext';
import StatsCard from './StatsCard.jsx';
import RecentActivities from './RecentActivities.jsx';
import ChartCard from './ChartCard.jsx';

ChartJS.register(
    CategoryScale,
    LinearScale,
    PointElement,
    LineElement,
    BarElement,
    ArcElement,
    Title,
    Tooltip,
    Legend,
    Filler
);

const Dashboard = () => {
    const [loading, setLoading] = useState(true);
    const [stats, setStats] = useState({});
    const [chartData, setChartData] = useState({});
    const [activities, setActivities] = useState([]);
    const { user } = useAuth();

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        setLoading(true);
        try {
            const [statsData, chartData, activitiesData] = await Promise.all([
                dashboardService.getStats(),
                dashboardService.getChartData(),
                dashboardService.getRecentActivities(),
            ]);

            setStats(statsData);
            setChartData(chartData);
            setActivities(activitiesData);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    const statCards = [
        {
            title: 'Total Students',
            value: stats.totalStudents || 0,
            icon: <People />,
            color: '#2196f3',
            change: '+12%',
            trend: 'up',
            delay: 0,
        },
        {
            title: 'Total Hostels',
            value: stats.totalHostels || 0,
            icon: <Home />,
            color: '#4caf50',
            change: '+5%',
            trend: 'up',
            delay: 100,
        },
        {
            title: 'Total Rooms',
            value: stats.totalRooms || 0,
            icon: <Bed />,
            color: '#ff9800',
            change: '-3%',
            trend: 'down',
            delay: 200,
        },
        {
            title: 'Revenue',
            value: `₹${(stats.totalRevenue || 0).toLocaleString()}`,
            icon: <AttachMoney />,
            color: '#e91e63',
            change: '+18%',
            trend: 'up',
            delay: 300,
        },
    ];

    const attendanceData = {
        labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
        datasets: [
            {
                label: 'Attendance',
                data: [85, 78, 92, 88, 95, 75, 70],
                borderColor: '#2196f3',
                backgroundColor: 'rgba(33, 150, 243, 0.1)',
                tension: 0.4,
                fill: true,
                pointBackgroundColor: '#2196f3',
                pointBorderColor: '#fff',
                pointBorderWidth: 2,
                pointRadius: 4,
                pointHoverRadius: 6,
            },
        ],
    };

    const feeData = {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
        datasets: [
            {
                label: 'Collected',
                data: [12000, 15000, 18000, 14000, 20000, 22000],
                backgroundColor: 'rgba(76, 175, 80, 0.8)',
                borderColor: '#4caf50',
                borderWidth: 1,
                borderRadius: 4,
            },
            {
                label: 'Pending',
                data: [3000, 2000, 1000, 4000, 2000, 1000],
                backgroundColor: 'rgba(255, 152, 0, 0.8)',
                borderColor: '#ff9800',
                borderWidth: 1,
                borderRadius: 4,
            },
        ],
    };

    const complaintData = {
        labels: ['Resolved', 'Pending', 'In Progress'],
        datasets: [
            {
                data: [65, 20, 15],
                backgroundColor: ['#4caf50', '#ff9800', '#2196f3'],
                borderWidth: 0,
                hoverOffset: 10,
            },
        ],
    };

    // Chart options with enhanced styling
    const lineChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        size: 12,
                        weight: '500',
                    },
                },
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#333',
                bodyColor: '#666',
                borderColor: 'rgba(0,0,0,0.05)',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
                boxShadow: '0 4px 12px rgba(0,0,0,0.1)',
            },
        },
        scales: {
            y: {
                beginAtZero: true,
                max: 100,
                grid: {
                    color: 'rgba(0,0,0,0.05)',
                    drawBorder: false,
                },
                ticks: {
                    font: {
                        size: 11,
                    },
                },
            },
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    font: {
                        size: 11,
                    },
                },
            },
        },
        interaction: {
            intersect: false,
            mode: 'index',
        },
    };

    const barChartOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'top',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        size: 12,
                        weight: '500',
                    },
                },
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#333',
                bodyColor: '#666',
                borderColor: 'rgba(0,0,0,0.05)',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
                callbacks: {
                    label: function (context) {
                        return `₹${context.parsed.y.toLocaleString()}`;
                    }
                }
            },
        },
        scales: {
            x: {
                grid: {
                    display: false,
                },
                ticks: {
                    font: {
                        size: 11,
                    },
                },
            },
            y: {
                beginAtZero: true,
                grid: {
                    color: 'rgba(0,0,0,0.05)',
                    drawBorder: false,
                },
                ticks: {
                    font: {
                        size: 11,
                    },
                    callback: (value) => `₹${value}`,
                },
            },
        },
    };

    const doughnutOptions = {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
            legend: {
                position: 'bottom',
                labels: {
                    usePointStyle: true,
                    padding: 20,
                    font: {
                        size: 12,
                        weight: '500',
                    },
                },
            },
            tooltip: {
                backgroundColor: 'rgba(255, 255, 255, 0.95)',
                titleColor: '#333',
                bodyColor: '#666',
                borderColor: 'rgba(0,0,0,0.05)',
                borderWidth: 1,
                cornerRadius: 8,
                padding: 12,
                callbacks: {
                    label: function (context) {
                        const total = context.dataset.data.reduce((a, b) => a + b, 0);
                        const percentage = ((context.parsed / total) * 100).toFixed(1);
                        return `${context.label}: ${percentage}%`;
                    }
                }
            },
        },
        cutout: '70%',
    };

    if (loading) {
        return (
            <Box sx={{ width: '100%', mt: 4 }}>
                <LinearProgress />
            </Box>
        );
    }

    return (
        <Box sx={{ pb: 4 }}>
            {/* Welcome Section */}
            <Box className="welcome-section" sx={{ mb: 4 }}>
                <Typography variant="h4" className="welcome-title">
                    Welcome back, {user?.firstName || 'User'}! 👋
                </Typography>
                <Typography variant="body2" className="welcome-subtitle">
                    Here's a comprehensive overview of your hostel management system
                </Typography>
            </Box>

            {/* Stats Cards */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                {statCards.map((stat, index) => (
                    <Grid item xs={12} sm={6} md={3} key={index}>
                        <StatsCard {...stat} />
                    </Grid>
                ))}
            </Grid>

            {/* Charts Section */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12} md={8}>
                    <ChartCard
                        title="Attendance Trend"
                        subtitle="Weekly overview"
                        height={300}
                        delay={0}
                        onRefresh={fetchDashboardData}
                    >
                        <Line data={attendanceData} options={lineChartOptions} />
                    </ChartCard>
                </Grid>

                <Grid item xs={12} md={4}>
                    <ChartCard
                        title="Complaints"
                        subtitle="Status distribution"
                        height={300}
                        delay={100}
                        onRefresh={fetchDashboardData}
                    >
                        <Doughnut data={complaintData} options={doughnutOptions} />
                        <Box sx={{ mt: 2, textAlign: 'center' }}>
                            <Typography variant="body2" color="text.secondary">
                                Total: {complaintData.datasets[0].data.reduce((a, b) => a + b, 0)} Complaints
                            </Typography>
                        </Box>
                    </ChartCard>
                </Grid>
            </Grid>

            {/* Reports Section */}
            <Grid container spacing={3} sx={{ mb: 4 }}>
                <Grid item xs={12}>
                    <Paper sx={{
                        p: 3,
                        borderRadius: 2,
                        boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                        background: 'linear-gradient(to right, rgba(102, 126, 234, 0.05), rgba(118, 75, 162, 0.05))',
                        transition: 'all 0.3s ease',
                        '&:hover': {
                            boxShadow: '0 8px 28px rgba(0, 0, 0, 0.12)',
                            transform: 'translateY(-4px)',
                        },
                    }}>
                        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 2 }}>
                                <Box sx={{
                                    p: 1.5,
                                    borderRadius: 2,
                                    background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                    display: 'flex',
                                    alignItems: 'center',
                                    justifyContent: 'center',
                                }}>
                                    <Assessment sx={{ color: '#fff', fontSize: 24 }} />
                                </Box>
                                <Box>
                                    <Typography variant="h6" sx={{ fontWeight: 600 }}>Quick Reports</Typography>
                                    <Typography variant="caption" color="text.secondary">Generate and download reports</Typography>
                                </Box>
                            </Box>
                        </Box>
                        <Grid container spacing={2}>
                            <Grid item xs={12} sm={6} md={3}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<FileDownload />}
                                    className="report-button"
                                    sx={{
                                        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        py: 1.5,
                                        borderRadius: 2,
                                        '&:hover': {
                                            boxShadow: '0 8px 24px rgba(102, 126, 234, 0.4)',
                                        },
                                    }}
                                >
                                    Attendance Report
                                </Button>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<FileDownload />}
                                    className="report-button"
                                    sx={{
                                        background: 'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        py: 1.5,
                                        borderRadius: 2,
                                        '&:hover': {
                                            boxShadow: '0 8px 24px rgba(245, 87, 108, 0.4)',
                                        },
                                    }}
                                >
                                    Fee Report
                                </Button>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<FileDownload />}
                                    className="report-button"
                                    sx={{
                                        background: 'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        py: 1.5,
                                        borderRadius: 2,
                                        '&:hover': {
                                            boxShadow: '0 8px 24px rgba(0, 242, 254, 0.4)',
                                        },
                                    }}
                                >
                                    Student Report
                                </Button>
                            </Grid>
                            <Grid item xs={12} sm={6} md={3}>
                                <Button
                                    fullWidth
                                    variant="contained"
                                    startIcon={<PictureAsPdf />}
                                    className="report-button"
                                    sx={{
                                        background: 'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
                                        textTransform: 'none',
                                        fontWeight: 600,
                                        py: 1.5,
                                        borderRadius: 2,
                                        '&:hover': {
                                            boxShadow: '0 8px 24px rgba(254, 225, 64, 0.4)',
                                        },
                                    }}
                                >
                                    Export PDF
                                </Button>
                            </Grid>
                        </Grid>
                    </Paper>
                </Grid>
            </Grid>

            {/* Fee Chart and Recent Activities */}
            <Grid container spacing={3}>
                <Grid item xs={12} md={8}>
                    <ChartCard
                        title="Fee Collection"
                        subtitle="Last 6 months"
                        height={300}
                        delay={200}
                        onRefresh={fetchDashboardData}
                    >
                        <Bar data={feeData} options={barChartOptions} />
                    </ChartCard>
                </Grid>

                <Grid item xs={12} md={4}>
                    <RecentActivities
                        activities={activities}
                        onRefresh={fetchDashboardData}
                    />
                </Grid>
            </Grid>
        </Box>
    );
};

export default Dashboard;