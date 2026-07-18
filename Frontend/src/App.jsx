import React, { Suspense, lazy } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { CircularProgress, Box } from '@mui/material';
import { AuthProvider } from './context/AuthContext';
import PrivateRoute from './components/auth/PrivateRoute';
import Layout from './components/common/Layout';
import './styles.css';

// Lazy load components with .jsx extension
const Login = lazy(() => import('./components/auth/Login.jsx'));
const Register = lazy(() => import('./components/auth/Register.jsx'));
const ForgotPassword = lazy(() => import('./components/auth/ForgotPassword.jsx'));
const ResetPassword = lazy(() => import('./components/auth/ResetPassword.jsx'));
const Dashboard = lazy(() => import('./components/dashboard/Dashboard.jsx'));

// Student components
const StudentList = lazy(() => import('./components/students/StudentList.jsx'));
const StudentForm = lazy(() => import('./components/students/StudentForm.jsx'));
const StudentDetails = lazy(() => import('./components/students/StudentDetails.jsx'));
const StudentProfile = lazy(() => import('./components/students/StudentProfile.jsx'));
const RoomTransfer = lazy(() => import('./components/students/RoomTransfer.jsx'));

// Hostel components
const HostelList = lazy(() => import('./components/hostels/HostelList.jsx'));
const HostelForm = lazy(() => import('./components/hostels/HostelForm.jsx'));
const HostelDetails = lazy(() => import('./components/hostels/HostelDetails.jsx'));
const HostelSearch = lazy(() => import('./components/hostels/HostelSearch.jsx'));

// Room components
const RoomList = lazy(() => import('./components/rooms/RoomList.jsx'));
const RoomForm = lazy(() => import('./components/rooms/RoomForm.jsx'));
const RoomDetails = lazy(() => import('./components/rooms/RoomDetails.jsx'));
const RoomAllocation = lazy(() => import('./components/rooms/RoomAllocation.jsx'));
const BedManagement = lazy(() => import('./components/rooms/BedManagement.js'));

// Attendance components
const AttendanceList = lazy(() => import('./components/attendance/AttendanceList.jsx'));
const MarkAttendance = lazy(() => import('./components/attendance/MarkAttendance.jsx'));
const AttendanceReport = lazy(() => import('./components/attendance/AttendanceReport.jsx'));
const QRScanner = lazy(() => import('./components/attendance/QRScanner.jsx'));

// Fee components
const FeeList = lazy(() => import('./components/fees/FeeList.jsx'));
const FeeForm = lazy(() => import('./components/fees/FeeForm.jsx'));
const PaymentForm = lazy(() => import('./components/fees/PaymentForm.jsx'));
const PaymentHistory = lazy(() => import('./components/fees/PaymentHistory.jsx'));
const FeeSummary = lazy(() => import('./components/fees/FeeSummary.jsx'));
const Receipt = lazy(() => import('./components/fees/Receipt.jsx'));

// Complaint components
const ComplaintList = lazy(() => import('./components/complaints/ComplaintList.jsx'));
const ComplaintForm = lazy(() => import('./components/complaints/ComplaintForm.jsx'));
const ComplaintDetails = lazy(() => import('./components/complaints/ComplaintDetails.jsx'));
const ComplaintStatus = lazy(() => import('./components/complaints/ComplaintStatus.jsx'));

// Leave components
const LeaveList = lazy(() => import('./components/leaves/LeaveList.jsx'));
const LeaveForm = lazy(() => import('./components/leaves/LeaveForm.jsx'));
const LeaveApproval = lazy(() => import('./components/leaves/LeaveApproval.jsx'));
const LeaveCalendar = lazy(() => import('./components/leaves/LeaveCalendar.jsx'));
const LeaveRequests = lazy(() => import('./components/leaves/LeaveRequests.jsx'));

// Visitor components
const VisitorList = lazy(() => import('./components/visitors/VisitorList.jsx'));
const VisitorForm = lazy(() => import('./components/visitors/VisitorForm.jsx'));
const VisitorApproval = lazy(() => import('./components/visitors/VisitorApproval.jsx'));
const VisitorPass = lazy(() => import('./components/visitors/VisitorPass.jsx'));

// Maintenance components
const MaintenanceList = lazy(() => import('./components/maintenance/MaintenanceList.jsx'));
const MaintenanceForm = lazy(() => import('./components/maintenance/MaintenanceForm.jsx'));
const MaintenanceAssignment = lazy(() => import('./components/maintenance/MaintenanceAssignment.jsx'));

// Inventory components
const InventoryList = lazy(() => import('./components/inventory/InventoryList.jsx'));
const InventoryForm = lazy(() => import('./components/inventory/InventoryForm.jsx'));
const StockManager = lazy(() => import('./components/inventory/StockManagement.jsx'));

// Event components
const EventList = lazy(() => import('./components/events/EventList.jsx'));
const EventForm = lazy(() => import('./components/events/EventForm.jsx'));
const EventDetails = lazy(() => import('./components/events/EventDetails.jsx'));

// Notice components
const NoticeList = lazy(() => import('./components/notices/NoticeList.jsx'));
const NoticeForm = lazy(() => import('./components/notices/NoticeForm.jsx'));
const NoticeDetails = lazy(() => import('./components/notices/NoticeDetails.jsx'));

// Report components
const Reports = lazy(() => import('./components/reports/Reports.jsx'));
const ReportsAttendanceReport = lazy(() => import('./components/reports/AttendanceReport.jsx'));
const FeeReport = lazy(() => import('./components/reports/FeeReport.jsx'));
const StudentReport = lazy(() => import('./components/reports/StudentReport.jsx'));

// Settings components
const Settings = lazy(() => import('./components/settings/Settings.jsx'));
const ProfileSettings = lazy(() => import('./components/settings/ProfileSettings.jsx'));

const LoadingFallback = () => (
  <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }}>
    <CircularProgress />
  </Box>
);

function App() {
  return (
    <AuthProvider>
      <Suspense fallback={<LoadingFallback />}>
        <Routes>
          {/* Public Routes */}
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/forgot-password" element={<ForgotPassword />} />
          <Route path="/reset-password/:token" element={<ResetPassword />} />

          {/* Protected Routes */}
          <Route path="/" element={<PrivateRoute><Layout /></PrivateRoute>}>
            <Route index element={<Navigate to="/dashboard" replace />} />
            <Route path="dashboard" element={<Dashboard />} />

            {/* Student Routes */}
            <Route path="students">
              <Route index element={<StudentList />} />
              <Route path="new" element={<StudentForm />} />
              <Route path=":id" element={<StudentDetails />} />
              <Route path=":id/edit" element={<StudentForm />} />
              <Route path="profile" element={<StudentProfile />} />
              <Route path="transfer" element={<RoomTransfer />} />
            </Route>

            {/* Hostel Routes */}
            <Route path="hostels">
              <Route index element={<HostelList />} />
              <Route path="new" element={<HostelForm />} />
              <Route path=":id" element={<HostelDetails />} />
              <Route path=":id/edit" element={<HostelForm />} />
              <Route path="search" element={<HostelSearch />} />
            </Route>

            {/* Room Routes */}
            <Route path="rooms">
              <Route index element={<RoomList />} />
              <Route path="new" element={<RoomForm />} />
              <Route path=":id" element={<RoomDetails />} />
              <Route path=":id/edit" element={<RoomForm />} />
              <Route path="allocate" element={<RoomAllocation />} />
              <Route path="beds" element={<BedManagement />} />
            </Route>

            {/* Attendance Routes */}
            <Route path="attendance">
              <Route index element={<AttendanceList />} />
              <Route path="mark" element={<MarkAttendance />} />
              <Route path="report" element={<AttendanceReport />} />
              <Route path="scan" element={<QRScanner />} />
            </Route>

            {/* Fee Routes */}
            <Route path="fees">
              <Route index element={<FeeList />} />
              <Route path="generate" element={<FeeForm />} />
              <Route path="pay" element={<PaymentForm />} />
              <Route path="pay/:id" element={<PaymentForm />} />
              <Route path="history" element={<PaymentHistory />} />
              <Route path="summary" element={<FeeSummary />} />
              <Route path="receipt/:id" element={<Receipt />} />
            </Route>

            {/* Complaint Routes */}
            <Route path="complaints">
              <Route index element={<ComplaintList />} />
              <Route path="new" element={<ComplaintForm />} />
              <Route path=":id" element={<ComplaintDetails />} />
              <Route path=":id/status" element={<ComplaintStatus />} />
            </Route>

            {/* Leave Routes */}
            <Route path="leaves">
              <Route index element={<LeaveList />} />
              <Route path="new" element={<LeaveForm />} />
              <Route path="approve" element={<LeaveApproval />} />
              <Route path="calendar" element={<LeaveCalendar />} />
              <Route path="requests" element={<LeaveRequests />} />
            </Route>

            {/* Visitor Routes */}
            <Route path="visitors">
              <Route index element={<VisitorList />} />
              <Route path="new" element={<VisitorForm />} />
              <Route path="approve" element={<VisitorApproval />} />
              <Route path="pass/:id" element={<VisitorPass />} />
            </Route>

            {/* Maintenance Routes */}
            <Route path="maintenance">
              <Route index element={<MaintenanceList />} />
              <Route path="new" element={<MaintenanceForm />} />
              <Route path=":id/assign" element={<MaintenanceAssignment />} />
            </Route>

            {/* Inventory Routes */}
            <Route path="inventory">
              <Route index element={<InventoryList />} />
              <Route path="new" element={<InventoryForm />} />
              <Route path=":id/edit" element={<InventoryForm />} />
              <Route path=":id/stock" element={<StockManager />} />
            </Route>

            {/* Event Routes */}
            <Route path="events">
              <Route index element={<EventList />} />
              <Route path="new" element={<EventForm />} />
              <Route path=":id" element={<EventDetails />} />
              <Route path=":id/edit" element={<EventForm />} />
            </Route>

            {/* Notice Routes */}
            <Route path="notices">
              <Route index element={<NoticeList />} />
              <Route path="new" element={<NoticeForm />} />
              <Route path=":id" element={<NoticeDetails />} />
              <Route path=":id/edit" element={<NoticeForm />} />
            </Route>

            {/* Report Routes */}
            <Route path="reports">
              <Route index element={<Reports />} />
              <Route path="attendance" element={<ReportsAttendanceReport />} />
              <Route path="fee" element={<FeeReport />} />
              <Route path="student" element={<StudentReport />} />
            </Route>

            {/* Settings Routes */}
            <Route path="settings">
              <Route index element={<Settings />} />
              <Route path="profile" element={<ProfileSettings />} />
            </Route>
          </Route>

          {/* 404 Not Found */}
          <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
      </Suspense>
    </AuthProvider>
  );
}

export default App;             