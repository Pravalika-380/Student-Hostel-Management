import React, { useState, useEffect } from 'react';
import {
    Box,
    Paper,
    Typography,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
    Chip,
    IconButton,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    Tooltip,
    InputAdornment,
} from '@mui/material';
import {
    Add,
    Edit,
    Delete,
    Search,
    Download,
    Print,
    Inventory as InventoryIcon,
    Warning,
    Refresh,
    Visibility,
} from '@mui/icons-material';
import { inventoryService } from '../../services/inventory.service';
import { useNavigate } from 'react-router-dom';
import { formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner.jsx';

const InventoryList = () => {
    const [items, setItems] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState({
        search: '',
        categoryId: '',
        lowStock: false,
    });
    const [deleteDialogOpen, setDeleteDialogOpen] = useState(false);
    const [selectedItem, setSelectedItem] = useState(null);
    const [categories, setCategories] = useState([]);
    const navigate = useNavigate();

    useEffect(() => {
        fetchCategories();
        fetchItems();
    }, [filters]);

    const fetchCategories = async () => {
        try {
            const data = await inventoryService.getCategories();
            setCategories(data);
        } catch (error) {
            console.error('Error fetching categories:', error);
        }
    };

    const fetchItems = async () => {
        setLoading(true);
        try {
            const data = await inventoryService.getAll(filters);
            setItems(data);
        } catch (error) {
            console.error('Error fetching inventory:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleFilterChange = (name, value) => {
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleDelete = async () => {
        try {
            await inventoryService.delete(selectedItem.id);
            setDeleteDialogOpen(false);
            fetchItems();
        } catch (error) {
            console.error('Error deleting inventory item:', error);
        }
    };

    const isLowStock = (item) => {
        return item.quantity <= item.minimumQuantity;
    };

    const handleExport = async () => {
        try {
            const data = await inventoryService.exportToExcel(filters);
            const url = window.URL.createObjectURL(new Blob([data]));
            const link = document.createElement('a');
            link.href = url;
            link.setAttribute('download', 'inventory.xlsx');
            document.body.appendChild(link);
            link.click();
            link.remove();
        } catch (error) {
            console.error('Error exporting inventory:', error);
        }
    };

    if (loading) return <LoadingSpinner />;

    return (
        <Box>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                    Inventory
                </Typography>
                <Box>
                    <Button
                        variant="contained"
                        startIcon={<Add />}
                        onClick={() => navigate('/inventory/new')}
                        sx={{ mr: 1 }}
                    >
                        Add Item
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Download />}
                        onClick={handleExport}
                        sx={{ mr: 1 }}
                    >
                        Export
                    </Button>
                    <Button
                        variant="outlined"
                        startIcon={<Refresh />}
                        onClick={fetchItems}
                    >
                        Refresh
                    </Button>
                </Box>
            </Box>

            <Paper sx={{ p: 2, mb: 3 }}>
                <Grid container spacing={2}>
                    <Grid item xs={12} sm={4}>
                        <TextField
                            fullWidth
                            size="small"
                            label="Search"
                            value={filters.search}
                            onChange={(e) => handleFilterChange('search', e.target.value)}
                            InputProps={{
                                startAdornment: (
                                    <InputAdornment position="start">
                                        <Search />
                                    </InputAdornment>
                                ),
                            }}
                        />
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Category</InputLabel>
                            <Select
                                value={filters.categoryId}
                                onChange={(e) => handleFilterChange('categoryId', e.target.value)}
                                label="Category"
                            >
                                <MenuItem value="">All</MenuItem>
                                {categories.map((category) => (
                                    <MenuItem key={category.id} value={category.id}>
                                        {category.name}
                                    </MenuItem>
                                ))}
                            </Select>
                        </FormControl>
                    </Grid>
                    <Grid item xs={12} sm={4}>
                        <FormControl fullWidth size="small">
                            <InputLabel>Stock Status</InputLabel>
                            <Select
                                value={filters.lowStock}
                                onChange={(e) => handleFilterChange('lowStock', e.target.value)}
                                label="Stock Status"
                            >
                                <MenuItem value="false">All</MenuItem>
                                <MenuItem value="true">Low Stock Only</MenuItem>
                            </Select>
                        </FormControl>
                    </Grid>
                </Grid>
            </Paper>

            <TableContainer component={Paper}>
                <Table>
                    <TableHead>
                        <TableRow>
                            <TableCell>Item Name</TableCell>
                            <TableCell>Category</TableCell>
                            <TableCell>Quantity</TableCell>
                            <TableCell>Min Stock</TableCell>
                            <TableCell>Unit</TableCell>
                            <TableCell>Unit Price</TableCell>
                            <TableCell>Status</TableCell>
                            <TableCell align="right">Actions</TableCell>
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {items.map((item) => {
                            const lowStock = isLowStock(item);
                            return (
                                <TableRow key={item.id} hover>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <InventoryIcon color="action" />
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                {item.name}
                                            </Typography>
                                        </Box>
                                    </TableCell>
                                    <TableCell>{item.categoryName}</TableCell>
                                    <TableCell>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            {item.quantity}
                                            {lowStock && (
                                                <Tooltip title="Low Stock">
                                                    <Warning color="error" fontSize="small" />
                                                </Tooltip>
                                            )}
                                        </Box>
                                    </TableCell>
                                    <TableCell>{item.minimumQuantity}</TableCell>
                                    <TableCell>{item.unit}</TableCell>
                                    <TableCell>{formatCurrency(item.unitPrice)}</TableCell>
                                    <TableCell>
                                        <Chip
                                            label={lowStock ? 'Low Stock' : 'In Stock'}
                                            size="small"
                                            sx={{
                                                backgroundColor: lowStock ? '#f44336' : '#4caf50',
                                                color: '#fff',
                                            }}
                                        />
                                    </TableCell>
                                    <TableCell align="right">
                                        <Tooltip title="View">
                                            <IconButton
                                                size="small"
                                                onClick={() => navigate(`/inventory/${item.id}`)}
                                            >
                                                <Visibility />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Edit">
                                            <IconButton
                                                size="small"
                                                onClick={() => navigate(`/inventory/${item.id}/edit`)}
                                            >
                                                <Edit />
                                            </IconButton>
                                        </Tooltip>
                                        <Tooltip title="Delete">
                                            <IconButton
                                                size="small"
                                                color="error"
                                                onClick={() => {
                                                    setSelectedItem(item);
                                                    setDeleteDialogOpen(true);
                                                }}
                                            >
                                                <Delete />
                                            </IconButton>
                                        </Tooltip>
                                    </TableCell>
                                </TableRow>
                            );
                        })}
                    </TableBody>
                </Table>
            </TableContainer>

            <Dialog open={deleteDialogOpen} onClose={() => setDeleteDialogOpen(false)}>
                <DialogTitle>Delete Inventory Item</DialogTitle>
                <DialogContent>
                    <Typography>
                        Are you sure you want to delete this inventory item? This action cannot be undone.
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

export default InventoryList;
