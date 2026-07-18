import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import PrivateRoute from './components/auth/PrivateRoute';
import Layout from './components/common/Layout';

// Lazy load components
const Login = React.lazy(() => import('./components/auth/Login'));
const Register = React.lazy(() => import('./components/auth/Register'));
const ForgotPassword = React.lazy(() => import('./components/auth/ForgotPassword'));
const ResetPassword = React.lazy(() => import('./components/auth/ResetPassword'));
const Dashboard = React.lazy(() => import('./components/dashboard/Dashboard'));

// Additional pages
const Reports = React.lazy(() => import('./components/reports/Reports'));
const Profile = React.lazy(() => import('./components/profile/Profile'));
const Settings = React.lazy(() => import('./components/settings/Settings'));

// Student components
const StudentList = React.lazy(() => import('./components/students/StudentList'));
const StudentForm = React.lazy(() => import('./components/students/StudentForm'));
const StudentDetails = React.lazy(() => import('./components/students/StudentDetails'));
const StudentProfile = React.lazy(() => import('./components/students/StudentProfile'));

// Hostel components
const HostelList = React.lazy(() => import('./components/hostels/HostelList.jsx'));
const HostelForm = React.lazy(() => import('./components/hostels/HostelForm'));
const HostelDetails = React.lazy(() => import('./components/hostels/HostelDetails'));

// Room components
const RoomList = React.lazy(() => import('./components/rooms/RoomList'));
const RoomForm = React.lazy(() => import('./components/rooms/RoomForm'));
const RoomDetails = React.lazy(() => import('./components/rooms/RoomDetails'));
const RoomAllocation = React.lazy(() => import('./components/rooms/RoomAllocation'));

// Attendance components
const AttendanceList = React.lazy(() => import('./components/attendance/AttendanceList'));
const MarkAttendance = React.lazy(() => import('./components/attendance/MarkAttendance'));
const AttendanceReport = React.lazy(() => import('./components/attendance/AttendanceReport'));

// Fee components
const FeeList = React.lazy(() => import('./components/fees/FeeList'));
const PaymentForm = React.lazy(() => import('./components/fees/PaymentForm'));
const PaymentHistory = React.lazy(() => import('./components/fees/PaymentHistory'));
const FeeSummary = React.lazy(() => import('./components/fees/FeeSummary'));

// Complaint components
const ComplaintList = React.lazy(() => import('./components/complaints/ComplaintList'));
const ComplaintForm = React.lazy(() => import('./components/complaints/ComplaintForm'));
const ComplaintDetails = React.lazy(() => import('./components/complaints/ComplaintDetails'));

// Leave components
const LeaveList = React.lazy(() => import('./components/leaves/LeaveList'));
const LeaveForm = React.lazy(() => import('./components/leaves/LeaveForm'));
const LeaveApproval = React.lazy(() => import('./components/leaves/LeaveApproval'));

// Visitor components
const VisitorList = React.lazy(() => import('./components/visitors/VisitorList'));
const VisitorForm = React.lazy(() => import('./components/visitors/VisitorForm'));
const VisitorApproval = React.lazy(() => import('./components/visitors/VisitorApproval'));

// Maintenance components
const MaintenanceList = React.lazy(() => import('./components/maintenance/MaintenanceList'));
const MaintenanceForm = React.lazy(() => import('./components/maintenance/MaintenanceForm'));

// Inventory components
const InventoryList = React.lazy(() => import('./components/inventory/InventoryList'));
const InventoryForm = React.lazy(() => import('./components/inventory/InventoryForm'));

// Event components
const EventList = React.lazy(() => import('./components/events/EventList'));
const EventForm = React.lazy(() => import('./components/events/EventForm'));

// Notice components
const NoticeList = React.lazy(() => import('./components/notices/NoticeList'));
const NoticeForm = React.lazy(() => import('./components/notices/NoticeForm'));

const AppRoutes = () => {
    return (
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
                </Route>

                {/* Hostel Routes */}
                <Route path="hostels">
                    <Route index element={<HostelList />} />
                    <Route path="new" element={<HostelForm />} />
                    <Route path=":id" element={<HostelDetails />} />
                    <Route path=":id/edit" element={<HostelForm />} />
                </Route>

                {/* Room Routes */}
                <Route path="rooms">
                    <Route index element={<RoomList />} />
                    <Route path="new" element={<RoomForm />} />
                    <Route path=":id" element={<RoomDetails />} />
                    <Route path=":id/edit" element={<RoomForm />} />
                    <Route path="allocate" element={<RoomAllocation />} />
                </Route>

                {/* Attendance Routes */}
                <Route path="attendance">
                    <Route index element={<AttendanceList />} />
                    <Route path="mark" element={<MarkAttendance />} />
                    <Route path="report" element={<AttendanceReport />} />
                </Route>

                {/* Fee Routes */}
                <Route path="fees">
                    <Route index element={<FeeList />} />
                    <Route path="pay" element={<PaymentForm />} />
                    <Route path="history" element={<PaymentHistory />} />
                    <Route path="summary" element={<FeeSummary />} />
                </Route>

                {/* Complaint Routes */}
                <Route path="complaints">
                    <Route index element={<ComplaintList />} />
                    <Route path="new" element={<ComplaintForm />} />
                    <Route path=":id" element={<ComplaintDetails />} />
                </Route>

                {/* Leave Routes */}
                <Route path="leaves">
                    <Route index element={<LeaveList />} />
                    <Route path="new" element={<LeaveForm />} />
                    <Route path="approve" element={<LeaveApproval />} />
                </Route>

                {/* Visitor Routes */}
                <Route path="visitors">
                    <Route index element={<VisitorList />} />
                    <Route path="new" element={<VisitorForm />} />
                    <Route path="approve" element={<VisitorApproval />} />
                </Route>

                {/* Maintenance Routes */}
                <Route path="maintenance">
                    <Route index element={<MaintenanceList />} />
                    <Route path="new" element={<MaintenanceForm />} />
                </Route>

                {/* Inventory Routes */}
                <Route path="inventory">
                    <Route index element={<InventoryList />} />
                    <Route path="new" element={<InventoryForm />} />
                </Route>

                {/* Event Routes */}
                <Route path="events">
                    <Route index element={<EventList />} />
                    <Route path="new" element={<EventForm />} />
                </Route>

                {/* Notice Routes */}
                <Route path="notices">
                    <Route index element={<NoticeList />} />
                    <Route path="new" element={<NoticeForm />} />
                </Route>
                {/* Reports / Profile / Settings */}
                <Route path="reports" element={<Reports />} />
                <Route path="profile" element={<Profile />} />
                <Route path="settings" element={<Settings />} />
            </Route>

            {/* 404 Not Found */}
            <Route path="*" element={<Navigate to="/dashboard" replace />} />
        </Routes>
    );
};

export default AppRoutes;