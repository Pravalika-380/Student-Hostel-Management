import React from 'react';
import {
    Paper,
    Typography,
    List,
    ListItem,
    ListItemText,
    ListItemAvatar,
    Avatar,
    Divider,
    Box,
    Chip,
    IconButton,
} from '@mui/material';
import {
    PersonAdd,
    Payment,
    ReportProblem,
    Event,
    Announcement,
    MoreVert,
    Refresh,
} from '@mui/icons-material';

const activityIcons = {
    STUDENT_ADDED: <PersonAdd />,
    PAYMENT_MADE: <Payment />,
    COMPLAINT_RAISED: <ReportProblem />,
    EVENT_CREATED: <Event />,
    NOTICE_POSTED: <Announcement />,
};

const activityColors = {
    STUDENT_ADDED: '#2196f3',
    PAYMENT_MADE: '#4caf50',
    COMPLAINT_RAISED: '#ff9800',
    EVENT_CREATED: '#9c27b0',
    NOTICE_POSTED: '#f44336',
};

const activityGradients = {
    STUDENT_ADDED: 'linear-gradient(135deg, #2196f340, #2196f310)',
    PAYMENT_MADE: 'linear-gradient(135deg, #4caf5040, #4caf5010)',
    COMPLAINT_RAISED: 'linear-gradient(135deg, #ff980040, #ff980010)',
    EVENT_CREATED: 'linear-gradient(135deg, #9c27b040, #9c27b010)',
    NOTICE_POSTED: 'linear-gradient(135deg, #f4433640, #f4433610)',
};

const RecentActivities = ({ activities, onRefresh }) => {
    const defaultActivities = [
        {
            id: 1,
            type: 'STUDENT_ADDED',
            description: 'John Doe joined Hostel A',
            time: '2 hours ago',
            user: 'Admin',
        },
        {
            id: 2,
            type: 'PAYMENT_MADE',
            description: 'Fee payment of ₹5,000 received',
            time: '3 hours ago',
            user: 'Student',
        },
        {
            id: 3,
            type: 'COMPLAINT_RAISED',
            description: 'New complaint about AC issue',
            time: '5 hours ago',
            user: 'Warden',
        },
        {
            id: 4,
            type: 'EVENT_CREATED',
            description: 'Sports Day event scheduled',
            time: '1 day ago',
            user: 'Admin',
        },
        {
            id: 5,
            type: 'NOTICE_POSTED',
            description: 'Hostel fee deadline extended',
            time: '2 days ago',
            user: 'Admin',
        },
    ];

    const displayActivities = activities || defaultActivities;

    return (
        <Paper
            sx={{
                p: 3,
                height: '100%',
                borderRadius: 2,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                animation: 'chartFadeIn 0.5s ease 300ms forwards',
                opacity: 0,
                '&:hover': {
                    transform: 'translateY(-4px)',
                    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.12)',
                },
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        Recent Activities
                    </Typography>
                    <Typography variant="caption" color="text.secondary">
                        Latest system events
                    </Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 0.5 }}>
                    {onRefresh && (
                        <IconButton
                            size="small"
                            onClick={onRefresh}
                            sx={{
                                '&:hover': {
                                    background: 'rgba(33, 150, 243, 0.1)',
                                    color: '#2196f3',
                                },
                            }}
                        >
                            <Refresh />
                        </IconButton>
                    )}
                    <IconButton
                        size="small"
                        sx={{
                            '&:hover': {
                                background: 'rgba(33, 150, 243, 0.1)',
                                color: '#2196f3',
                            },
                        }}
                    >
                        <MoreVert />
                    </IconButton>
                </Box>
            </Box>

            <List className="activity-list">
                {displayActivities.map((activity, index) => (
                    <React.Fragment key={activity.id}>
                        <ListItem
                            className="activity-item"
                            alignItems="flex-start"
                            sx={{
                                px: 0,
                                py: 1.5,
                                transition: 'all 0.3s ease',
                                borderRadius: 1,
                                '&:hover': {
                                    background: 'rgba(0, 0, 0, 0.02)',
                                    paddingLeft: '8px',
                                },
                            }}
                        >
                            <ListItemAvatar>
                                <Avatar
                                    className="activity-avatar"
                                    sx={{
                                        background: activityGradients[activity.type] || 'rgba(0,0,0,0.05)',
                                        color: activityColors[activity.type] || '#666',
                                        width: 40,
                                        height: 40,
                                        fontSize: 20,
                                        borderRadius: 2,
                                        transition: 'all 0.3s ease',
                                    }}
                                >
                                    {activityIcons[activity.type] || <Event />}
                                </Avatar>
                            </ListItemAvatar>
                            <ListItemText
                                primary={
                                    <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 1 }}>
                                        <Typography
                                            variant="body2"
                                            sx={{
                                                fontWeight: 600,
                                                color: 'text.primary',
                                                flex: 1,
                                            }}
                                        >
                                            {activity.description}
                                        </Typography>
                                        <Chip
                                            label={activity.user}
                                            size="small"
                                            sx={{
                                                fontSize: '0.65rem',
                                                height: 20,
                                                background: 'linear-gradient(135deg, #667eea20, #764ba220)',
                                                color: '#667eea',
                                                fontWeight: 600,
                                                flexShrink: 0,
                                            }}
                                        />
                                    </Box>
                                }
                                secondary={
                                    <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5 }}>
                                        {activity.time}
                                    </Typography>
                                }
                            />
                        </ListItem>
                        {index < displayActivities.length - 1 && (
                            <Divider variant="inset" component="li" sx={{ my: 0.5 }} />
                        )}
                    </React.Fragment>
                ))}
            </List>
        </Paper>
    );
};

export default RecentActivities;