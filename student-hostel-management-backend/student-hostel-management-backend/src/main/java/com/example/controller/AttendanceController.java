package com.example.controller;

import com.example.dto.request.AttendanceRequest;
import com.example.dto.response.AttendanceResponse;
import com.example.service.AttendanceService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;

@RestController
@RequestMapping("/api/attendance")
@CrossOrigin(origins = "*", maxAge = 3600)
public class AttendanceController {

    private final AttendanceService attendanceService;

    // Standard constructor dependency injection bypasses Lombok compiler bugs
    public AttendanceController(AttendanceService attendanceService) {
        this.attendanceService = attendanceService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<AttendanceResponse> markAttendance(@Valid @RequestBody AttendanceRequest request) {
        return ResponseEntity.ok(attendanceService.markAttendance(request));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<Page<AttendanceResponse>> getStudentAttendance(
            @PathVariable Long studentId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate endDate,
            Pageable pageable) {
        return ResponseEntity.ok(attendanceService.getStudentAttendance(studentId, startDate, endDate, pageable));
    }

    @GetMapping("/today")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<AttendanceResponse>> getTodayAttendance(Pageable pageable) {
        return ResponseEntity.ok(attendanceService.getTodayAttendance(pageable));
    }

    @GetMapping("/absent")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<AttendanceResponse>> getAbsentStudents(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date,
            Pageable pageable) {
        return ResponseEntity.ok(attendanceService.getAbsentStudents(date, pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<AttendanceResponse> updateAttendance(@PathVariable Long id, @Valid @RequestBody AttendanceRequest request) {
        return ResponseEntity.ok(attendanceService.updateAttendance(id, request));
    }
}
