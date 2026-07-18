import React from 'react';
import { Paper, Box, Typography, IconButton } from '@mui/material';
import { MoreVert, Refresh } from '@mui/icons-material';

const ChartCard = ({
    title,
    subtitle,
    children,
    height = 300,
    onRefresh,
    onMore,
    loading = false,
    className = '',
    delay = 0,
}) => {
    return (
        <Paper
            className={`chart-container ${className}`}
            sx={{
                p: 3,
                height: '100%',
                borderRadius: 2,
                boxShadow: '0 4px 20px rgba(0, 0, 0, 0.08)',
                transition: 'all 0.3s ease',
                animation: `chartFadeIn 0.5s ease ${delay}ms forwards`,
                opacity: 0,
                position: 'relative',
                overflow: 'hidden',
                '&::before': {
                    content: '""',
                    position: 'absolute',
                    top: 0,
                    left: 0,
                    right: 0,
                    height: 4,
                    background: 'linear-gradient(90deg, #667eea, #764ba2)',
                    opacity: 0,
                    transition: 'opacity 0.3s ease',
                },
                '&:hover': {
                    boxShadow: '0 8px 28px rgba(0, 0, 0, 0.12)',
                    transform: 'translateY(-4px)',
                    '&::before': {
                        opacity: 1,
                    },
                },
            }}
        >
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Box>
                    <Typography variant="h6" sx={{ fontWeight: 600 }}>
                        {title}
                    </Typography>
                    {subtitle && (
                        <Typography variant="caption" color="text.secondary">
                            {subtitle}
                        </Typography>
                    )}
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
                                transition: 'all 0.3s ease',
                            }}
                        >
                            <Refresh />
                        </IconButton>
                    )}
                    {onMore && (
                        <IconButton
                            size="small"
                            onClick={onMore}
                            sx={{
                                '&:hover': {
                                    background: 'rgba(33, 150, 243, 0.1)',
                                    color: '#2196f3',
                                },
                                transition: 'all 0.3s ease',
                            }}
                        >
                            <MoreVert />
                        </IconButton>
                    )}
                </Box>
            </Box>
            <Box sx={{ height, position: 'relative' }}>
                {loading ? (
                    <Box
                        className="chart-loading"
                        sx={{
                            width: '100%',
                            height: '100%',
                            borderRadius: 1,
                        }}
                    />
                ) : (
                    children
                )}
            </Box>
        </Paper>
    );
};

export default ChartCard;