export const ROLES = {
    ADMIN: 'ADMIN',
    WARDEN: 'WARDEN',
    STAFF: 'STAFF',
    STUDENT: 'STUDENT',
};

export const GENDER = {
    MALE: 'MALE',
    FEMALE: 'FEMALE',
    OTHER: 'OTHER',
};

export const HOSTEL_TYPES = {
    BOYS: 'BOYS',
    GIRLS: 'GIRLS',
    MIXED: 'MIXED',
};

export const ROOM_STATUS = {
    AVAILABLE: 'AVAILABLE',
    OCCUPIED: 'OCCUPIED',
    MAINTENANCE: 'MAINTENANCE',
    RESERVED: 'RESERVED',
};

export const BED_STATUS = {
    AVAILABLE: 'AVAILABLE',
    OCCUPIED: 'OCCUPIED',
    MAINTENANCE: 'MAINTENANCE',
    RESERVED: 'RESERVED',
};

export const ATTENDANCE_STATUS = {
    PRESENT: 'PRESENT',
    ABSENT: 'ABSENT',
    LATE: 'LATE',
    LEAVE: 'LEAVE',
    HOLIDAY: 'HOLIDAY',
};

export const PAYMENT_STATUS = {
    PENDING: 'PENDING',
    COMPLETED: 'COMPLETED',
    FAILED: 'FAILED',
    REFUNDED: 'REFUNDED',
};

export const PAYMENT_MODE = {
    CASH: 'CASH',
    ONLINE: 'ONLINE',
    CARD: 'CARD',
    UPI: 'UPI',
    CHEQUE: 'CHEQUE',
};

export const COMPLAINT_STATUS = {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    RESOLVED: 'RESOLVED',
    REJECTED: 'REJECTED',
};

export const COMPLAINT_PRIORITY = {
    LOW: 'LOW',
    MEDIUM: 'MEDIUM',
    HIGH: 'HIGH',
    URGENT: 'URGENT',
};

export const LEAVE_STATUS = {
    PENDING: 'PENDING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    CANCELLED: 'CANCELLED',
};

export const LEAVE_TYPE = {
    CASUAL: 'CASUAL',
    SICK: 'SICK',
    EMERGENCY: 'EMERGENCY',
    WEEKEND: 'WEEKEND',
    OTHER: 'OTHER',
};

export const VISITOR_STATUS = {
    WAITING: 'WAITING',
    APPROVED: 'APPROVED',
    REJECTED: 'REJECTED',
    CHECKED_IN: 'CHECKED_IN',
    CHECKED_OUT: 'CHECKED_OUT',
};

export const MAINTENANCE_STATUS = {
    PENDING: 'PENDING',
    IN_PROGRESS: 'IN_PROGRESS',
    COMPLETED: 'COMPLETED',
    CANCELLED: 'CANCELLED',
};

export const NOTIFICATION_TYPES = {
    EMAIL: 'EMAIL',
    SMS: 'SMS',
    PUSH: 'PUSH',
    IN_APP: 'IN_APP',
};

export const API_ENDPOINTS = {
    AUTH: {
        LOGIN: '/auth/login',
        REGISTER: '/auth/register',
        REFRESH: '/auth/refresh',
        LOGOUT: '/auth/logout',
        FORGOT_PASSWORD: '/auth/forgot-password',
        RESET_PASSWORD: '/auth/reset-password',
    },
    STUDENTS: '/students',
    HOSTELS: '/hostels',
    ROOMS: '/rooms',
    ATTENDANCE: '/attendance',
    FEES: '/fees',
    PAYMENTS: '/payments',
    COMPLAINTS: '/complaints',
    LEAVES: '/leaves',
    VISITORS: '/visitors',
    MAINTENANCE: '/maintenance',
    INVENTORY: '/inventory',
    EVENTS: '/events',
    NOTICES: '/notices',
    DASHBOARD: '/dashboard',
};