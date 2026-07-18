import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Alert,
    CircularProgress,
    Divider,
    IconButton,
    Card,
    CardContent,
    Chip,
    LinearProgress,
} from '@mui/material';
import { ArrowBack, Save, Cancel, Add, Remove, History } from '@mui/icons-material';
import { useNavigate, useParams } from 'react-router-dom';
import { inventoryService } from '../../services/inventory.service';
import { formatDate, formatCurrency } from '../../utils/helpers';

const StockManager = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const [loading, setLoading] = useState(false);
    const [saving, setSaving] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState(false);
    const [item, setItem] = useState(null);
    const [formData, setFormData] = useState({
        quantity: 0,
        updateType: 'ADD',
        reason: '',
        referenceNumber: '',
    });
    const [stockHistory, setStockHistory] = useState([]);

    useEffect(() => {
        fetchItem();
        fetchStockHistory();
    }, [id]);

    const fetchItem = async () => {
        setLoading(true);
        try {
            const data = await inventoryService.getById(id);
            setItem(data);
        } catch (error) {
            setError('Failed to load item details');
        } finally {
            setLoading(false);
        }
    };

    const fetchStockHistory = async () => {
        try {
            const data = await inventoryService.getStockHistory(id);
            setStockHistory(data);
        } catch (error) {
            console.error('Error fetching stock history:', error);
        }
    };

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        setError('');
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setSaving(true);
        setError('');

        if (formData.quantity <= 0) {
            setError('Quantity must be greater than 0');
            setSaving(false);
            return;
        }

        try {
            await inventoryService.updateStock(id, formData);
            setSuccess(true);
            fetchItem();
            fetchStockHistory();
            setFormData({
                quantity: 0,
                updateType: 'ADD',
                reason: '',
                referenceNumber: '',
            });
            setTimeout(() => setSuccess(false), 3000);
        } catch (error) {
            setError(error.response?.data?.message || 'Failed to update stock');
        } finally {
            setSaving(false);
        }
    };

    if (loading) {
        return (
            <Box sx={{ display: 'flex', justifyContent: 'center', py: 5 }}>
                <CircularProgress />
            </Box>
        );
    }

    return (
        <Box>
            <Box sx={{ display: 'flex', alignItems: 'center', mb: 3, gap: 2 }}>
                <IconButton onClick={() => navigate('/inventory')}>
                    <ArrowBack />
                </IconButton>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Manage Stock - {item?.name}
                </Typography>
            </Box>

            <Grid container spacing={3}>
                <Grid item xs={12} md={7}>
                    <Paper sx={{ p: 3 }}>
                        {error && <Alert severity="error" sx={{ mb: 3 }}>{error}</Alert>}
                        {success && <Alert severity="success" sx={{ mb: 3 }}>Stock updated successfully!</Alert>}

                        <Typography variant="h6" sx={{ mb: 2 }}>Update Stock</Typography>
                        <form onSubmit={handleSubmit}>
                            <Grid container spacing={3}>
                                <Grid item xs={12} sm={6}>
                                    <FormControl fullWidth>
                                        <InputLabel>Update Type</InputLabel>
                                        <Select
                                            name="updateType"
                                            value={formData.updateType}
                                            onChange={handleChange}
                                            label="Update Type"
                                        >
                                            <MenuItem value="ADD">Add Stock</MenuItem>
                                            <MenuItem value="REMOVE">Remove Stock</MenuItem>
                                            <MenuItem value="SET">Set Stock</MenuItem>
                                        </Select>
                                    </FormControl>
                                </Grid>
                                <Grid item xs={12} sm={6}>
                                    <TextField
                                        fullWidth
                                        label="Quantity"
                                        name="quantity"
                                        type="number"
                                        value={formData.quantity}
                                        onChange={handleChange}
                                        required
                                        InputProps={{ inputProps: { min: 0 } }}
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Reason"
                                        name="reason"
                                        multiline
                                        rows={2}
                                        value={formData.reason}
                                        onChange={handleChange}
                                        placeholder="Reason for stock update"
                                    />
                                </Grid>
                                <Grid item xs={12}>
                                    <TextField
                                        fullWidth
                                        label="Reference Number"
                                        name="referenceNumber"
                                        value={formData.referenceNumber}
                                        onChange={handleChange}
                                        placeholder="Purchase order or reference number"
                                    />
                                </Grid>
                            </Grid>

                            <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                                <Button
                                    type="submit"
                                    variant="contained"
                                    disabled={saving}
                                    startIcon={saving ? <CircularProgress size={20} /> : <Save />}
                                >
                                    Update Stock
                                </Button>
                                <Button
                                    variant="outlined"
                                    startIcon={<Cancel />}
                                    onClick={() => navigate('/inventory')}
                                >
                                    Cancel
                                </Button>
                            </Box>
                        </form>
                    </Paper>
                </Grid>

                <Grid item xs={12} md={5}>
                    <Card sx={{ mb: 3 }}>
                        <CardContent>
                            <Typography variant="h6" gutterBottom>
                                Current Stock Summary
                            </Typography>
                            <Divider sx={{ mb: 2 }} />
                            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography color="text.secondary">Item Name:</Typography>
                                    <Typography fontWeight={500}>{item?.name}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography color="text.secondary">Current Quantity:</Typography>
                                    <Typography fontWeight={500} color={item?.quantity <= item?.minimumQuantity ? 'error.main' : 'success.main'}>
                                        {item?.quantity} {item?.unit}
                                    </Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography color="text.secondary">Minimum Quantity:</Typography>
                                    <Typography fontWeight={500}>{item?.minimumQuantity} {item?.unit}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography color="text.secondary">Unit Price:</Typography>
                                    <Typography fontWeight={500}>{formatCurrency(item?.unitPrice)}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography color="text.secondary">Total Value:</Typography>
                                    <Typography fontWeight={500}>{formatCurrency(item?.quantity * item?.unitPrice)}</Typography>
                                </Box>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                                    <Typography color="text.secondary">Status:</Typography>
                                    <Chip
                                        label={item?.quantity <= item?.minimumQuantity ? 'Low Stock' : 'In Stock'}
                                        size="small"
                                        sx={{
                                            backgroundColor: item?.quantity <= item?.minimumQuantity ? '#f44336' : '#4caf50',
                                            color: '#fff',
                                        }}
                                    />
                                </Box>
                            </Box>
                        </CardContent>
                    </Card>

                    <Paper sx={{ p: 2 }}>
                        <Typography variant="h6" gutterBottom>
                            Stock History
                        </Typography>
                        <Divider sx={{ mb: 2 }} />
                        {stockHistory.length === 0 ? (
                            <Typography color="text.secondary" align="center" sx={{ py: 2 }}>
                                No stock history available
                            </Typography>
                        ) : (
                            <Box sx={{ maxHeight: 250, overflow: 'auto' }}>
                                {stockHistory.map((history, index) => (
                                    <Box
                                        key={index}
                                        sx={{
                                            display: 'flex',
                                            justifyContent: 'space-between',
                                            alignItems: 'center',
                                            py: 1,
                                            borderBottom: '1px solid',
                                            borderColor: 'divider',
                                        }}
                                    >
                                        <Box>
                                            <Typography variant="body2">
                                                {history.updateType} - {history.quantity} {item?.unit}
                                            </Typography>
                                            <Typography variant="caption" color="text.secondary">
                                                {formatDate(history.createdAt)}
                                            </Typography>
                                        </Box>
                                        <Chip
                                            label={history.updateType}
                                            size="small"
                                            sx={{
                                                backgroundColor: history.updateType === 'ADD' ? '#4caf50' :
                                                    history.updateType === 'REMOVE' ? '#f44336' : '#ff9800',
                                                color: '#fff',
                                            }}
                                        />
                                    </Box>
                                ))}
                            </Box>
                        )}
                    </Paper>
                </Grid>
            </Grid>
        </Box>
    );
};

export default StockManager;