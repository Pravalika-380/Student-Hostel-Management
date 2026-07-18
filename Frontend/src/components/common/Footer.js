import React from 'react';
import { Box, Typography, Container, Link } from '@mui/material';

const Footer = () => {
    return (
        <Box
            component="footer"
            sx={{
                py: 3,
                px: 2,
                mt: 'auto',
                backgroundColor: (theme) => theme.palette.grey[100],
                borderTop: '1px solid',
                borderColor: (theme) => theme.palette.divider,
            }}
        >
            <Container maxWidth="lg">
                <Typography variant="body2" color="text.secondary" align="center">
                    {'© '}
                    <Link color="inherit" href="/">
                        Hostel Management System
                    </Link>{' '}
                    {new Date().getFullYear()}
                    {'. All rights reserved.'}
                </Typography>
            </Container>
        </Box>
    );
};

export default Footer;