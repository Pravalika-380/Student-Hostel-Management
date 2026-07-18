package com.example.service.impl;

import com.example.dto.response.DashboardResponse;
import com.example.repository.*;
import com.example.service.DashboardService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;

@Service
@RequiredArgsConstructor
public class DashboardServiceImpl implements DashboardService {

    private final StudentRepository studentRepository;
    private final HostelRepository hostelRepository;
    private final RoomRepository roomRepository;
    private final FeeRepository feeRepository;
    private final AttendanceRepository attendanceRepository;
    private final ComplaintRepository complaintRepository;

    @Override
    public DashboardResponse getAdminDashboardStats() {
        long totalStudents = studentRepository.count();
        long totalHostels = hostelRepository.count();
        long totalRooms = roomRepository.count();
        long availableRooms = roomRepository.countAvailableRooms();
        long pendingFees = feeRepository.countPendingFees();
        long todayPresent = attendanceRepository.countPresentToday();
        long pendingComplaints = complaintRepository.countPending();

        return DashboardResponse.builder()
                .totalStudents(totalStudents)
                .totalHostels(totalHostels)
                .totalRooms(totalRooms)
                .availableRooms(availableRooms)
                .occupancyRate(calculateOccupancyRate(totalRooms, availableRooms))
                .pendingFees(pendingFees)
                .todayPresent(todayPresent)
                .todayAbsent(totalStudents - todayPresent)
                .pendingComplaints(pendingComplaints)
                .build();
    }

    @Override
    public DashboardResponse getWardenDashboardStats() {
        // Similar to admin but with hostel-specific data
        return getAdminDashboardStats();
    }

    @Override
    public DashboardResponse getStudentDashboardStats(Long studentId) {
        long pendingFees = feeRepository.countPendingByStudent(studentId);
        long activeLeaves = 0; // LeaveRepository.countActiveByStudent(studentId);
        long openComplaints = complaintRepository.countOpenByStudent(studentId);
        long attendancePercentage = attendanceRepository.getAttendancePercentage(studentId, LocalDate.now().minusDays(30), LocalDate.now());

        return DashboardResponse.builder()
                .pendingFees(pendingFees)
                .activeLeaves(activeLeaves)
                .openComplaints(openComplaints)
                .attendancePercentage(attendancePercentage)
                .build();
    }

    private double calculateOccupancyRate(long totalRooms, long availableRooms) {
        if (totalRooms == 0) return 0.0;
        return ((double) (totalRooms - availableRooms) / totalRooms) * 100;
    }
}