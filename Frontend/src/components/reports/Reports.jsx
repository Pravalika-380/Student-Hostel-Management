import React, { useState, useEffect } from 'react';
import {
  Box,
  Paper,
  Typography,
  Grid,
  Card,
  CardContent,
  Button,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Chip,
  IconButton,
  Divider,
  Alert,
  CircularProgress,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Tabs,
  Tab,
  Tooltip,
} from '@mui/material';
import {
  Download,
  Print,
  Refresh,
  FileCopy,
  PictureAsPdf,
  TableChart,
  BarChart,
  PieChart,
  DateRange,
  FilterList,
  Visibility,
  Assessment,
  TrendingUp,
  TrendingDown,
  People,
  AttachMoney,
  Home,
  Bed,
  ReportProblem,
} from '@mui/icons-material';
import { reportService } from '../../services/report.service';
import { formatDate, formatCurrency } from '../../utils/helpers';
import LoadingSpinner from '../common/LoadingSpinner';

const TabPanel = ({ children, value, index }) => (
  <Box hidden={value !== index} sx={{ py: 3 }}>
    {value === index && children}
  </Box>
);

const Reports = () => {
  const [loading, setLoading] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [reportData, setReportData] = useState(null);
  const [error, setError] = useState('');
  const [filters, setFilters] = useState({
    reportType: 'student',
    startDate: new Date(new Date().setDate(1)).toISOString().split('T')[0],
    endDate: new Date().toISOString().split('T')[0],
    hostelId: '',
    studentId: '',
    status: '',
  });
  const [previewDialog, setPreviewDialog] = useState(false);
  const [selectedReport, setSelectedReport] = useState(null);

  const reportTypes = [
    { value: 'student', label: 'Student Report', icon: <People /> },
    { value: 'attendance', label: 'Attendance Report', icon: <Assessment /> },
    { value: 'fee', label: 'Fee Report', icon: <AttachMoney /> },
    { value: 'hostel', label: 'Hostel Report', icon: <Home /> },
    { value: 'room', label: 'Room Report', icon: <Bed /> },
    { value: 'complaint', label: 'Complaint Report', icon: <ReportProblem /> },
  ];

  useEffect(() => {
    generateReport();
  }, [filters.reportType]);

  const generateReport = async () => {
    setLoading(true);
    setError('');
    try {
      const data = await reportService.generate(filters);
      setReportData(data);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to generate report');
    } finally {
      setLoading(false);
    }
  };

  const handleFilterChange = (name, value) => {
    setFilters(prev => ({ ...prev, [name]: value }));
  };

  const handleExport = async (format) => {
    try {
      const data = await reportService.export(filters, format);
      const extension = format === 'pdf' ? 'pdf' : 'xlsx';
      const url = window.URL.createObjectURL(new Blob([data]));
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `report.${extension}`);
      document.body.appendChild(link);
      link.click();
      link.remove();
    } catch (error) {
      setError('Failed to export report');
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const renderSummaryCards = () => {
    if (!reportData?.summary) return null;
    const { summary } = reportData;
    return (
      <Grid container spacing={3} sx={{ mb: 3 }}>
        {Object.entries(summary).map(([key, value]) => (
          <Grid item xs={12} sm={6} md={3} key={key}>
            <Card>
              <CardContent>
                <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                  {key.replace(/_/g, ' ')}
                </Typography>
                <Typography variant="h5" sx={{ fontWeight: 600 }}>
                  {typeof value === 'number' && key.includes('amount') ? formatCurrency(value) : value}
                </Typography>
              </CardContent>
            </Card>
          </Grid>
        ))}
      </Grid>
    );
  };

  const renderTable = () => {
    if (!reportData?.data || reportData.data.length === 0) {
      return (
        <Typography color="text.secondary" sx={{ py: 4, textAlign: 'center' }}>
          No data available for the selected criteria
        </Typography>
      );
    }

    const headers = Object.keys(reportData.data[0]);
    return (
      <TableContainer>
        <Table>
          <TableHead>
            <TableRow>
              {headers.map((header) => (
                <TableCell key={header} sx={{ fontWeight: 600 }}>
                  {header.replace(/_/g, ' ').toUpperCase()}
                </TableCell>
              ))}
            </TableRow>
          </TableHead>
          <TableBody>
            {reportData.data.map((row, index) => (
              <TableRow key={index} hover>
                {headers.map((header) => (
                  <TableCell key={header}>
                    {typeof row[header] === 'number' && header.includes('amount') 
                      ? formatCurrency(row[header])
                      : row[header] || '-'}
                  </TableCell>
                ))}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </TableContainer>
    );
  };

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Reports & Analytics
        </Typography>
        <Box>
          <Tooltip title="Export as PDF">
            <Button
              variant="outlined"
              startIcon={<PictureAsPdf />}
              onClick={() => handleExport('pdf')}
              sx={{ mr: 1 }}
            >
              PDF
            </Button>
          </Tooltip>
          <Tooltip title="Export as Excel">
            <Button
              variant="outlined"
              startIcon={<TableChart />}
              onClick={() => handleExport('excel')}
              sx={{ mr: 1 }}
            >
              Excel
            </Button>
          </Tooltip>
          <Tooltip title="Print">
            <Button
              variant="outlined"
              startIcon={<Print />}
              onClick={handlePrint}
              sx={{ mr: 1 }}
            >
              Print
            </Button>
          </Tooltip>
          <Tooltip title="Refresh">
            <Button
              variant="contained"
              startIcon={<Refresh />}
              onClick={generateReport}
            >
              Generate
            </Button>
          </Tooltip>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      <Paper sx={{ p: 3, mb: 3 }}>
        <Grid container spacing={3}>
          <Grid item xs={12} sm={3}>
            <FormControl fullWidth size="small">
              <InputLabel>Report Type</InputLabel>
              <Select
                value={filters.reportType}
                onChange={(e) => handleFilterChange('reportType', e.target.value)}
                label="Report Type"
              >
                {reportTypes.map((type) => (
                  <MenuItem key={type.value} value={type.value}>
                    <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                      {type.icon}
                      {type.label}
                    </Box>
                  </MenuItem>
                ))}
              </Select>
            </FormControl>
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              size="small"
              label="Start Date"
              type="date"
              value={filters.startDate}
              onChange={(e) => handleFilterChange('startDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <TextField
              fullWidth
              size="small"
              label="End Date"
              type="date"
              value={filters.endDate}
              onChange={(e) => handleFilterChange('endDate', e.target.value)}
              InputLabelProps={{ shrink: true }}
            />
          </Grid>
          <Grid item xs={12} sm={3}>
            <Button
              fullWidth
              variant="contained"
              onClick={generateReport}
              startIcon={<Assessment />}
              sx={{ height: 40 }}
            >
              Generate Report
            </Button>
          </Grid>
        </Grid>
      </Paper>

      {reportData && (
        <>
          {renderSummaryCards()}

          <Paper sx={{ p: 3 }}>
            <Tabs
              value={tabValue}
              onChange={(e, v) => setTabValue(v)}
              sx={{ borderBottom: 1, borderColor: 'divider', mb: 2 }}
            >
              <Tab label="Table View" icon={<TableChart />} iconPosition="start" />
              <Tab label="Chart View" icon={<BarChart />} iconPosition="start" />
              <Tab label="Summary" icon={<Assessment />} iconPosition="start" />
            </Tabs>

            <TabPanel value={tabValue} index={0}>
              {renderTable()}
            </TabPanel>

            <TabPanel value={tabValue} index={1}>
              <Box sx={{ textAlign: 'center', py: 4 }}>
                <Typography color="text.secondary">
                  Chart view coming soon. Please use the table view for data visualization.
                </Typography>
              </Box>
            </TabPanel>

            <TabPanel value={tabValue} index={2}>
              <Grid container spacing={2}>
                {reportData.summary && Object.entries(reportData.summary).map(([key, value]) => (
                  <Grid item xs={12} sm={6} md={4} key={key}>
                    <Card variant="outlined">
                      <CardContent>
                        <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                          {key.replace(/_/g, ' ')}
                        </Typography>
                        <Typography variant="h6" sx={{ fontWeight: 600 }}>
                          {typeof value === 'number' && key.includes('amount') ? formatCurrency(value) : value}
                        </Typography>
                      </CardContent>
                    </Card>
                  </Grid>
                ))}
              </Grid>
            </TabPanel>
          </Paper>
        </>
      )}
    </Box>
  );
};

export default Reports;