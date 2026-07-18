import React, { useState } from 'react';
import {
    Box,
    Paper,
    TextField,
    Button,
    Grid,
    FormControl,
    InputLabel,
    Select,
    MenuItem,
    Typography,
    IconButton,
    Slider,
} from '@mui/material';
import { Search, Clear, FilterList } from '@mui/icons-material';
import { hostelService } from '../../services/hostel.service';
import { HOSTEL_TYPES } from '../../utils/constants';

const HostelSearch = ({ onResults }) => {
    const [filters, setFilters] = useState({
        name: '',
        address: '',
        hostelType: '',
        isActive: '',
        minRent: 0,
        maxRent: 20000,
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleSliderChange = (event, newValue) => {
        setFilters(prev => ({ ...prev, minRent: newValue[0], maxRent: newValue[1] }));
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            const results = await hostelService.getAll(filters);
            onResults(results);
        } catch (error) {
            console.error('Error searching hostels:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFilters({
            name: '',
            address: '',
            hostelType: '',
            isActive: '',
            minRent: 0,
            maxRent: 20000,
        });
        onResults([]);
    };

    return (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
                Search Hostels
            </Typography>

            <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Hostel Name"
                        name="name"
                        value={filters.name}
                        onChange={handleChange}
                    />
                </Grid>
                <Grid item xs={12} md={4}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Address"
                        name="address"
                        value={filters.address}
                        onChange={handleChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Type</InputLabel>
                        <Select
                            name="hostelType"
                            value={filters.hostelType}
                            onChange={handleChange}
                            label="Type"
                        >
                            <MenuItem value="">All</MenuItem>
                            {Object.values(HOSTEL_TYPES).map((type) => (
                                <MenuItem key={type} value={type}>
                                    {type.charAt(0) + type.slice(1).toLowerCase()}
                                </MenuItem>
                            ))}
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <FormControl fullWidth size="small">
                        <InputLabel>Status</InputLabel>
                        <Select
                            name="isActive"
                            value={filters.isActive}
                            onChange={handleChange}
                            label="Status"
                        >
                            <MenuItem value="">All</MenuItem>
                            <MenuItem value="true">Active</MenuItem>
                            <MenuItem value="false">Inactive</MenuItem>
                        </Select>
                    </FormControl>
                </Grid>
                <Grid item xs={12}>
                    <Typography gutterBottom>Rent Range</Typography>
                    <Slider
                        value={[filters.minRent, filters.maxRent]}
                        onChange={handleSliderChange}
                        valueLabelDisplay="auto"
                        min={0}
                        max={20000}
                        step={1000}
                        valueLabelFormat={(value) => `₹${value}`}
                    />
                    <Box sx={{ display: 'flex', justifyContent: 'space-between' }}>
                        <Typography variant="caption">₹{filters.minRent}</Typography>
                        <Typography variant="caption">₹{filters.maxRent}</Typography>
                    </Box>
                </Grid>
            </Grid>

            <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <Button
                    variant="contained"
                    startIcon={<Search />}
                    onClick={handleSearch}
                    disabled={loading}
                >
                    Search
                </Button>
                <Button
                    variant="outlined"
                    startIcon={<Clear />}
                    onClick={handleClear}
                >
                    Clear
                </Button>
            </Box>
        </Paper>
    );
};

export default HostelSearch;
