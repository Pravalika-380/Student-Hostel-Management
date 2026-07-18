import React from 'react';
import { Box, Pagination as MuiPagination, PaginationItem, Typography } from '@mui/material';
import { Link } from 'react-router-dom';

const Pagination = ({
    page,
    count,
    onChange,
    showFirstLast = true,
    showCount = true,
    totalItems = 0,
    itemsPerPage = 10,
}) => {
    const handleChange = (event, value) => {
        if (onChange) {
            onChange(value);
        }
    };

    const startItem = (page - 1) * itemsPerPage + 1;
    const endItem = Math.min(page * itemsPerPage, totalItems);

    return (
        <Box
            sx={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 2,
                mt: 3,
            }}
        >
            {showCount && totalItems > 0 && (
                <Typography variant="body2" color="text.secondary">
                    Showing {startItem}-{endItem} of {totalItems} items
                </Typography>
            )}

            <MuiPagination
                count={count}
                page={page}
                onChange={handleChange}
                color="primary"
                size="medium"
                showFirstButton={showFirstLast}
                showLastButton={showFirstLast}
                renderItem={(item) => (
                    <PaginationItem
                        {...item}
                        component={onChange ? 'button' : Link}
                        to={onChange ? undefined : `?page=${item.page}`}
                    />
                )}
            />
        </Box>
    );
};

export default Pagination;