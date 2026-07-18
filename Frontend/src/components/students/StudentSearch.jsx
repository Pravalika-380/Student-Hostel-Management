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
    Chip,
    Typography,
    IconButton,
} from '@mui/material';
import { Search, Clear, FilterList } from '@mui/icons-material';
import { studentService } from '../../services/student.service';

const StudentSearch = ({ onResults }) => {
    const [filters, setFilters] = useState({
        searchTerm: '',
        course: '',
        semester: '',
        department: '',
        isActive: '',
    });
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFilters(prev => ({ ...prev, [name]: value }));
    };

    const handleSearch = async () => {
        setLoading(true);
        try {
            const results = await studentService.getAll(filters);
            onResults(results);
        } catch (error) {
            console.error('Error searching students:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleClear = () => {
        setFilters({
            searchTerm: '',
            course: '',
            semester: '',
            department: '',
            isActive: '',
        });
        onResults([]);
    };

    return (
        <Paper sx={{ p: 3, mb: 3 }}>
            <Typography variant="h6" sx={{ mb: 2 }}>
                Search Students
            </Typography>

            <Grid container spacing={2}>
                <Grid item xs={12} md={4}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Search"
                        name="searchTerm"
                        value={filters.searchTerm}
                        onChange={handleChange}
                        placeholder="Name, ID, email..."
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Course"
                        name="course"
                        value={filters.course}
                        onChange={handleChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Semester"
                        name="semester"
                        value={filters.semester}
                        onChange={handleChange}
                    />
                </Grid>
                <Grid item xs={12} sm={6} md={2}>
                    <TextField
                        fullWidth
                        size="small"
                        label="Department"
                        name="department"
                        value={filters.department}
                        onChange={handleChange}
                    />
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

export default StudentSearch;