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
  Switch,
  FormControlLabel,
  Divider,
  Alert,
  CircularProgress,
  Tabs,
  Tab,
  IconButton,
  Tooltip,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  ListItemSecondaryAction,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
} from '@mui/material';
import {
  Save,
  Cancel,
  Refresh,
  AdminPanelSettings,
  Notifications,
  Security,
  Palette,
  Language,
  Storage,
  Email,
  Payment,
  Room,
  People,
  Assignment,
  Settings as SettingsIcon,
  Edit,
  Delete,
  Add,
} from '@mui/icons-material';
import { settingsService } from '../../services/settings.service';
import { useAuth } from '../../hooks/useAuth';
import LoadingSpinner from '../common/LoadingSpinner';

const TabPanel = ({ children, value, index }) => (
  <Box hidden={value !== index} sx={{ py: 3 }}>
    {value === index && children}
  </Box>
);

const Settings = () => {
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [tabValue, setTabValue] = useState(0);
  const [settings, setSettings] = useState({});
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [dialogOpen, setDialogOpen] = useState(false);
  const [selectedSetting, setSelectedSetting] = useState(null);
  const { user } = useAuth();

  useEffect(() => {
    fetchSettings();
  }, []);

  const fetchSettings = async () => {
    setLoading(true);
    try {
      const data = await settingsService.getAll();
      setSettings(data);
    } catch (error) {
      setError('Failed to load settings');
    } finally {
      setLoading(false);
    }
  };

  const handleSettingChange = (key, value) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  const handleSave = async () => {
    setSaving(true);
    setError('');
    setSuccess('');
    try {
      await settingsService.update(settings);
      setSuccess('Settings saved successfully!');
      setTimeout(() => setSuccess(''), 3000);
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to save settings');
    } finally {
      setSaving(false);
    }
  };

  const renderGeneralSettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          General Settings
        </Typography>
        <Divider sx={{ mb: 3 }} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="System Name"
          value={settings.systemName || ''}
          onChange={(e) => handleSettingChange('systemName', e.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="System Email"
          value={settings.systemEmail || ''}
          onChange={(e) => handleSettingChange('systemEmail', e.target.value)}
        />
      </Grid>
      <Grid item xs={12}>
        <TextField
          fullWidth
          label="System Description"
          multiline
          rows={2}
          value={settings.systemDescription || ''}
          onChange={(e) => handleSettingChange('systemDescription', e.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.maintenanceMode || false}
              onChange={(e) => handleSettingChange('maintenanceMode', e.target.checked)}
            />
          }
          label="Maintenance Mode"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.allowRegistration || true}
              onChange={(e) => handleSettingChange('allowRegistration', e.target.checked)}
            />
          }
          label="Allow Registration"
        />
      </Grid>
    </Grid>
  );

  const renderHostelSettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Typography variant="h6" gutterBottom>
            Hostel Settings
          </Typography>
          <Button
            variant="contained"
            startIcon={<Add />}
            size="small"
            onClick={() => {
              setSelectedSetting(null);
              setDialogOpen(true);
            }}
          >
            Add Hostel
          </Button>
        </Box>
        <Divider sx={{ mb: 3 }} />
      </Grid>
      <Grid item xs={12}>
        <List>
          {settings.hostels?.map((hostel) => (
            <ListItem key={hostel.id}>
              <ListItemIcon>
                <Room />
              </ListItemIcon>
              <ListItemText
                primary={hostel.name}
                secondary={`${hostel.totalRooms} rooms, ${hostel.totalBeds} beds`}
              />
              <ListItemSecondaryAction>
                <IconButton onClick={() => {
                  setSelectedSetting(hostel);
                  setDialogOpen(true);
                }}>
                  <Edit />
                </IconButton>
                <IconButton color="error">
                  <Delete />
                </IconButton>
              </ListItemSecondaryAction>
            </ListItem>
          ))}
        </List>
      </Grid>
    </Grid>
  );

  const renderNotificationSettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Notification Settings
        </Typography>
        <Divider sx={{ mb: 3 }} />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.emailNotifications || true}
              onChange={(e) => handleSettingChange('emailNotifications', e.target.checked)}
            />
          }
          label="Enable Email Notifications"
        />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.smsNotifications || false}
              onChange={(e) => handleSettingChange('smsNotifications', e.target.checked)}
            />
          }
          label="Enable SMS Notifications"
        />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.pushNotifications || true}
              onChange={(e) => handleSettingChange('pushNotifications', e.target.checked)}
            />
          }
          label="Enable Push Notifications"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Notification Email"
          value={settings.notificationEmail || ''}
          onChange={(e) => handleSettingChange('notificationEmail', e.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="SMS Provider"
          value={settings.smsProvider || ''}
          onChange={(e) => handleSettingChange('smsProvider', e.target.value)}
        />
      </Grid>
    </Grid>
  );

  const renderSecuritySettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Security Settings
        </Typography>
        <Divider sx={{ mb: 3 }} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.twoFactorAuth || false}
              onChange={(e) => handleSettingChange('twoFactorAuth', e.target.checked)}
            />
          }
          label="Two Factor Authentication"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.sessionTimeout || true}
              onChange={(e) => handleSettingChange('sessionTimeout', e.target.checked)}
            />
          }
          label="Enable Session Timeout"
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Session Timeout (minutes)"
          type="number"
          value={settings.sessionTimeoutMinutes || 30}
          onChange={(e) => handleSettingChange('sessionTimeoutMinutes', parseInt(e.target.value))}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Password Expiry (days)"
          type="number"
          value={settings.passwordExpiryDays || 90}
          onChange={(e) => handleSettingChange('passwordExpiryDays', parseInt(e.target.value))}
        />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.sslEnabled || false}
              onChange={(e) => handleSettingChange('sslEnabled', e.target.checked)}
            />
          }
          label="Enable SSL/HTTPS"
        />
      </Grid>
    </Grid>
  );

  const renderPaymentSettings = () => (
    <Grid container spacing={3}>
      <Grid item xs={12}>
        <Typography variant="h6" gutterBottom>
          Payment Settings
        </Typography>
        <Divider sx={{ mb: 3 }} />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Payment Gateway"
          value={settings.paymentGateway || ''}
          onChange={(e) => handleSettingChange('paymentGateway', e.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Currency"
          value={settings.currency || 'INR'}
          onChange={(e) => handleSettingChange('currency', e.target.value)}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Late Fee (per day)"
          type="number"
          value={settings.lateFee || 0}
          onChange={(e) => handleSettingChange('lateFee', parseFloat(e.target.value))}
        />
      </Grid>
      <Grid item xs={12} sm={6}>
        <TextField
          fullWidth
          label="Late Fee After (days)"
          type="number"
          value={settings.lateFeeAfterDays || 5}
          onChange={(e) => handleSettingChange('lateFeeAfterDays', parseInt(e.target.value))}
        />
      </Grid>
      <Grid item xs={12}>
        <FormControlLabel
          control={
            <Switch
              checked={settings.autoInvoice || true}
              onChange={(e) => handleSettingChange('autoInvoice', e.target.checked)}
            />
          }
          label="Auto Generate Invoice"
        />
      </Grid>
    </Grid>
  );

  if (loading) return <LoadingSpinner />;

  return (
    <Box>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
        <Typography variant="h5" sx={{ fontWeight: 600 }}>
          Settings
        </Typography>
        <Box>
          <Button
            variant="contained"
            startIcon={saving ? <CircularProgress size={20} /> : <Save />}
            onClick={handleSave}
            disabled={saving}
          >
            Save Settings
          </Button>
        </Box>
      </Box>

      {error && (
        <Alert severity="error" sx={{ mb: 3 }} onClose={() => setError('')}>
          {error}
        </Alert>
      )}

      {success && (
        <Alert severity="success" sx={{ mb: 3 }} onClose={() => setSuccess('')}>
          {success}
        </Alert>
      )}

      <Paper sx={{ p: 0 }}>
        <Tabs
          value={tabValue}
          onChange={(e, v) => setTabValue(v)}
          sx={{ borderBottom: 1, borderColor: 'divider', px: 2 }}
        >
          <Tab icon={<SettingsIcon />} label="General" />
          <Tab icon={<Room />} label="Hostels" />
          <Tab icon={<Notifications />} label="Notifications" />
          <Tab icon={<Security />} label="Security" />
          <Tab icon={<Payment />} label="Payments" />
        </Tabs>

        <Box sx={{ p: 3 }}>
          <TabPanel value={tabValue} index={0}>
            {renderGeneralSettings()}
          </TabPanel>
          <TabPanel value={tabValue} index={1}>
            {renderHostelSettings()}
          </TabPanel>
          <TabPanel value={tabValue} index={2}>
            {renderNotificationSettings()}
          </TabPanel>
          <TabPanel value={tabValue} index={3}>
            {renderSecuritySettings()}
          </TabPanel>
          <TabPanel value={tabValue} index={4}>
            {renderPaymentSettings()}
          </TabPanel>
        </Box>
      </Paper>

      <Dialog open={dialogOpen} onClose={() => setDialogOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>
          {selectedSetting ? 'Edit Hostel' : 'Add Hostel'}
        </DialogTitle>
        <DialogContent>
          <Grid container spacing={2} sx={{ mt: 1 }}>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Hostel Name"
                defaultValue={selectedSetting?.name || ''}
              />
            </Grid>
            <Grid item xs={12}>
              <TextField
                fullWidth
                label="Address"
                multiline
                rows={2}
                defaultValue={selectedSetting?.address || ''}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Total Rooms"
                type="number"
                defaultValue={selectedSetting?.totalRooms || 0}
              />
            </Grid>
            <Grid item xs={12} sm={6}>
              <TextField
                fullWidth
                label="Total Beds"
                type="number"
                defaultValue={selectedSetting?.totalBeds || 0}
              />
            </Grid>
          </Grid>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setDialogOpen(false)}>Cancel</Button>
          <Button variant="contained">Save</Button>
        </DialogActions>
      </Dialog>
    </Box>
  );
};

export default Settings;