import React from 'react';
import { Card, CardContent, Box, Typography, Avatar } from '@mui/material';
import { TrendingUp, TrendingDown } from '@mui/icons-material';

const StatsCard = ({ title, value, icon, color, change, trend, delay = 0 }) => {
    return (
        <Card
            className="stats-card"
            sx={{
                borderRadius: 2,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                border: 'none',
                overflow: 'hidden',
                transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
                cursor: 'pointer',
                position: 'relative',
                animation: `chartSlideUp 0.5s ease ${delay}ms forwards`,
                opacity: 0,
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: `linear-gradient(90deg, ${color}, ${color}88)`,
                    opacity: 0.7,
                    transition: 'opacity 0.3s',
                },
                '&:hover': {
                    transform: 'translateY(-8px)',
                    boxShadow: '0 12px 32px rgba(0, 0, 0, 0.15)',
                    '&::before': {
                        opacity: 1,
                    },
                    '& .stats-icon': {
                        transform: 'scale(1.1) rotate(5deg)',
                    },
                },
            }}
        >
            <CardContent>
                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                    <Box>
                        <Typography
                            variant="caption"
                            color="text.secondary"
                            sx={{
                                fontWeight: 700,
                                textTransform: 'uppercase',
                                letterSpacing: 0.5,
                                fontSize: '0.7rem',
                            }}
                        >
                            {title}
                        </Typography>
                        <Typography
                            variant="h4"
                            className="stats-value"
                            sx={{
                                fontWeight: 700,
                                mt: 1,
                                color: 'text.primary',
                                background: `linear-gradient(135deg, ${color}, ${color}99)`,
                                WebkitBackgroundClip: 'text',
                                WebkitTextFillColor: 'transparent',
                                backgroundClip: 'text',
                            }}
                        >
                            {value}
                        </Typography>
                        {change && (
                            <Box sx={{ display: 'flex', alignItems: 'center', mt: 1 }}>
                                <Box
                                    className={trend === 'up' ? 'stats-change-up' : 'stats-change-down'}
                                    sx={{
                                        display: 'inline-flex',
                                        alignItems: 'center',
                                        gap: '4px',
                                        padding: '2px 8px',
                                        borderRadius: '9999px',
                                        fontSize: '0.75rem',
                                        fontWeight: 600,
                                    }}
                                >
                                    {trend === 'up' ? (
                                        <TrendingUp sx={{ fontSize: 14 }} />
                                    ) : (
                                        <TrendingDown sx={{ fontSize: 14 }} />
                                    )}
                                    {change}
                                </Box>
                                <Typography
                                    variant="caption"
                                    color="text.secondary"
                                    sx={{ ml: 1 }}
                                >
                                    vs last month
                                </Typography>
                            </Box>
                        )}
                    </Box>
                    <Avatar
                        className="stats-icon"
                        sx={{
                            background: `linear-gradient(135deg, ${color}20, ${color}05)`,
                            color: color,
                            width: 56,
                            height: 56,
                            borderRadius: 2,
                            fontSize: 28,
                            transition: 'all 0.3s ease',
                        }}
                    >
                        {icon}
                    </Avatar>
                </Box>
            </CardContent>
        </Card>
    );
};

export default StatsCard;