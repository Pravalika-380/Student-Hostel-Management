import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Breadcrumbs, Typography, Box, Paper } from '@mui/material';
import { NavigateNext, Home } from '@mui/icons-material';

const Breadcrumb = () => {
    const location = useLocation();
    const pathnames = location.pathname.split('/').filter((x) => x);

    return (
        <Paper
            sx={{
                p: 2,
                mb: 3,
                backgroundColor: '#f8f9fa',
                borderRadius: 2,
            }}
        >
            <Breadcrumbs
                separator={<NavigateNext fontSize="small" />}
                aria-label="breadcrumb"
            >
                <Link
                    to="/dashboard"
                    style={{
                        display: 'flex',
                        alignItems: 'center',
                        color: 'inherit',
                        textDecoration: 'none',
                    }}
                >
                    <Home sx={{ mr: 0.5, fontSize: 20 }} />
                    Dashboard
                </Link>
                {pathnames.map((value, index) => {
                    const last = index === pathnames.length - 1;
                    const to = `/${pathnames.slice(0, index + 1).join('/')}`;

                    return last ? (
                        <Typography
                            key={to}
                            color="text.primary"
                            sx={{ textTransform: 'capitalize' }}
                        >
                            {value.replace(/-/g, ' ')}
                        </Typography>
                    ) : (
                        <Link
                            key={to}
                            to={to}
                            style={{
                                color: 'inherit',
                                textDecoration: 'none',
                                textTransform: 'capitalize',
                            }}
                        >
                            {value.replace(/-/g, ' ')}
                        </Link>
                    );
                })}
            </Breadcrumbs>
        </Paper>
    );
};

export default Breadcrumb;