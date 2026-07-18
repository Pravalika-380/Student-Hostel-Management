import React from 'react';
import { Box, Typography, Paper, Avatar, Button } from '@mui/material';
import { useAuth } from '../../context/AuthContext';
import { useNavigate } from 'react-router-dom';

const Profile = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <Box>
            <Box sx={{ mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>My Profile</Typography>
            </Box>

            <Paper sx={{ p: 3, maxWidth: 720 }}>
                <Box sx={{ display: 'flex', gap: 3, alignItems: 'center' }}>
                    <Avatar sx={{ width: 80, height: 80 }}>{user?.firstName?.charAt(0) || 'U'}</Avatar>
                    <Box>
                        <Typography variant="h6" sx={{ fontWeight: 700 }}>{user?.firstName} {user?.lastName}</Typography>
                        <Typography variant="body2" color="text.secondary">{user?.email}</Typography>
                        <Box sx={{ mt: 2, display: 'flex', gap: 1 }}>
                            <Button variant="contained" onClick={() => navigate('/profile/edit')}>Edit Profile</Button>
                            <Button variant="outlined" onClick={() => navigate('/settings')}>Account Settings</Button>
                        </Box>
                    </Box>
                </Box>
            </Paper>
        </Box>
    );
};

export default Profile;
