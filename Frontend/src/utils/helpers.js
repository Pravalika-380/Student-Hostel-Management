// Format date to readable string
export const formatDate = (date) => {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleDateString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
    });
};

// Format datetime to readable string
export const formatDateTime = (date) => {
    if (!date) return '-';
    const d = new Date(date);
    return d.toLocaleString('en-US', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
    });
};

// Format currency
export const formatCurrency = (amount) => {
    if (!amount) return '₹0';
    return `₹${amount.toLocaleString('en-IN')}`;
};

// Get status color
export const getStatusColor = (status) => {
    const colors = {
        PENDING: '#ff9800',
        APPROVED: '#4caf50',
        REJECTED: '#f44336',
        COMPLETED: '#4caf50',
        IN_PROGRESS: '#2196f3',
        RESOLVED: '#4caf50',
        ACTIVE: '#4caf50',
        INACTIVE: '#f44336',
        AVAILABLE: '#4caf50',
        OCCUPIED: '#ff9800',
        MAINTENANCE: '#f44336',
        RESERVED: '#2196f3',
        PRESENT: '#4caf50',
        ABSENT: '#f44336',
        LATE: '#ff9800',
        LEAVE: '#2196f3',
        HOLIDAY: '#9e9e9e',
    };
    return colors[status] || '#9e9e9e';
};

// Get status label
export const getStatusLabel = (status) => {
    return status?.replace(/_/g, ' ') || '-';
};

// Truncate text
export const truncateText = (text, maxLength = 50) => {
    if (!text) return '-';
    if (text.length <= maxLength) return text;
    return text.substring(0, maxLength) + '...';
};

// Generate random ID
export const generateId = () => {
    return Math.random().toString(36).substring(2, 10);
};

// Debounce function
export const debounce = (func, wait) => {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
};

// Download file
export const downloadFile = (data, fileName, fileType) => {
    const blob = new Blob([data], { type: fileType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
};

// Export to CSV
export const exportToCSV = (data, fileName) => {
    if (!data || data.length === 0) return;

    const headers = Object.keys(data[0]);
    const csv = [
        headers.join(','),
        ...data.map(row => headers.map(h => `"${row[h] || ''}"`).join(','))
    ].join('\n');

    downloadFile(csv, `${fileName}.csv`, 'text/csv');
};