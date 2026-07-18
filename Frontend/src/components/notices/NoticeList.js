import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Grid,
    Card,
    CardContent,
    CardActions,
    Button,
    Chip,
    IconButton,
    TextField,
    InputAdornment,
    Menu,
    MenuItem,
    ListItemIcon,
    ListItemText,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
} from '@mui/material';
import {
    Add,
    Search,
    Edit,
    Delete,
    Visibility,
    MoreVert,
    Announcement,
    CalendarToday,
    Person,
    Refresh,
} from '@mui/icons-material';
import { noticeService } from '../../services/notice.service';
import { useNavigate } from 'react-router-dom';
import { formatDate } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const NoticeList = () => {
    const [notices, setNotices] = useState([]);
    const [loading, setLoading] = useState(true);
    const [search, setSearch] = useState('');
    const [anchorEl, setAnchorEl] = useState(null);
    const [selectedNotice, setSelectedNotice] = useState(null);
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const navigate = useNavigate();

    useEffect(() => {
        fetchNotices();
    }, []);

    const fetchNotices = async () => {
        setLoading(true);
        try {
            const data = await noticeService.getAll();
            setNotices(data);
        } catch (error) {
            console.error('Error fetching notices:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            const data = await noticeService.getAll({ search });
            setNotices(data);
        } catch (error) {
            console.error('Error searching notices:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleDelete = async () => {
        try {
            await noticeService.delete(selectedNotice.id);
            setDeleteDialogOpen(false);
            fetchNotices();
        } catch (error) {
            console.error('Error deleting notice:', error);
        }
    };

    const handleMenuOpen = (event, notice) => {
        setAnchorEl(event.currentTarget);
        setSelectedNotice(notice);
    };

    const handleMenuClose = () => {
        setAnchorEl(null);
        setSelectedNotice(null);
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Notices
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/notices/new')}
                        sx={{ mr: 1 }}
                    >
                        Post Notice
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={fetchNotices}
                    >
                        Refresh
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <TextField
                        fullWidth
                        size="small"
                        placeholder="Search notices..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                        onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
                        InputProps={{
                            startAdornment: (
                                <InputAdornment position="start">
                                    <Search />
                                </InputAdornment>
                            ),
                            endAdornment: (
                                <InputAdornment position="end">
                                    <Button onClick={handleSearch} size="small">
                                        Search
                                    </Button>
                                </InputAdornment>
                            ),
                        }}
                    />
                </Box>
            </Paper>

            <Grid container spacing={3}>
                {notices.map((notice) => (
                    <Grid item xs={12} md={6} lg={4} key={notice.id}>
                        <Card sx={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
                            <CardContent sx={{ flexGrow: 1 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Announcement color="primary" />
                                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                                            {notice.title}
                                        </Typography>
                                    </Box>
                                    <IconButton
                                        size="small"
                                        onClick={(e) => handleMenuOpen(e, notice)}
                                    >
                                        <MoreVert />
                                    </IconButton>
                                </Box>

                                <Typography
                                    variant="body2"
                                    sx={{
                                        mt: 2,
                                        display: '-webkit-box',
                                        WebkitLineClamp: 3,
                                        WebkitBoxOrient: 'vertical',
                                        overflow: 'hidden',
                                    }}
                                >
                                    {notice.content}
                                </Typography>

                                <Box sx={{ mt: 2, display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                    <Chip
                                        label={notice.isActive ? 'Active' : 'Inactive'}
                                        size="small"
                                        sx={{
                                            backgroundColor: notice.isActive ? '#4caf50' : '#f44336',
                                            color: '#fff',
                                        }}
                                    />
                                    {notice.priority && (
                                        <Chip
                                            label={notice.priority}
                                            size="small"
                                            sx={{
                                                backgroundColor: notice.priority === 'HIGH' ? '#f44336' :
                                                    notice.priority === 'MEDIUM' ? '#ff9800' : '#4caf50',
                                                color: '#fff',
                                            }}
                                        />
                                    )}
                                </Box>

                                <Box sx={{ mt: 2, display: 'flex', flexDirection: 'column', gap: 0.5 }}>
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <CalendarToday fontSize="small" color="action" />
                                        <Typography variant="caption" color="text.secondary">
                                            Published: {formatDate(notice.publishedDate)}
                                        </Typography>
                                    </Box>
                                    {notice.expiryDate && (
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <CalendarToday fontSize="small" color="action" />
                                            <Typography variant="caption" color="text.secondary">
                                                Expires: {formatDate(notice.expiryDate)}
                                            </Typography>
                                        </Box>
                                    )}
                                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                        <Person fontSize="small" color="action" />
                                        <Typography variant="caption" color="text.secondary">
                                            By: {notice.createdByName || 'Admin'}
                                        </Typography>
                                    </Box>
                                </Box>
                            </CardContent>

                            <CardActions sx={{ p: 2, pt: 0 }}>
                                <Button
                                    size="small"
                                    onClick={() => navigate(`/notices/${notice.id}`)}
                                    startIcon={<Visibility />}
                                >
                                    View Details
                                </Button>
                                <Button
                                    size="small"
                                    color="primary"
                                    onClick={() => navigate(`/notices/${notice.id}/edit`)}
                                    startIcon={<Edit />}
                                >
                                    Edit
                                </Button>
                            </CardActions>
                        </Card>
                    </Grid>
                ))}
            </Grid>

            <Menu
                anchorEl={anchorEl}
                open={Boolean(anchorEl)}
                onClose={handleMenuClose}
            >
                <MenuItem onClick={() => {
                    navigate(`/notices/${selectedNotice?.id}`);
                    handleMenuClose();
                }}>
                    <ListItemIcon>
                        <Visibility fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>View Details</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => {
                    navigate(`/notices/${selectedNotice?.id}/edit`);
                    handleMenuClose();
                }}>
                    <ListItemIcon>
                        <Edit fontSize="small" />
                    </ListItemIcon>
                    <ListItemText>Edit</ListItemText>
                </MenuItem>
                <MenuItem onClick={() => {
                    setDeleteDialogOpen(true);
                    handleMenuClose();
                }}>
                    <ListItemIcon>
                        <Delete fontSize="small" color="error" />
                    </ListItemIcon>
                    <ListItemText sx={{ color: 'error.main' }}>Delete</ListItemText>
                </MenuItem>
            </Menu>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Notice</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this notice? This action cannot be undone.
                    </Typography>
                </DialogContent>
                <DialogActions>
                    <Button onClick={() => setDeleteDialogOpen(false)}>Cancel</Button>
                    <Button onClick={handleDelete} color="error" variant="contained">
                        Delete
                    </Button>
                </DialogActions>
            </Dialog>
        </Box>
    );
};

export default NoticeList;
