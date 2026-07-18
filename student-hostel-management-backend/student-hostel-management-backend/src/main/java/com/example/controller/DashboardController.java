package com.example.controller;

import com.example.dto.response.DashboardResponse;
import com.example.service.DashboardService;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService das;

    // Explicit constructor injection solves Lombok IDE issues
    public DashboardController(DashboardService das) {
        this.das = das;
    }

    @GetMapping("/admin")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<DashboardResponse> getAdminDashboard() {
        return ResponseEntity.ok(das.getAdminDashboardStats());
    }

    @GetMapping("/warden")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<DashboardResponse> getWardenDashboard() {
        return ResponseEntity.ok(das.getWardenDashboardStats());
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STUDENT')")
    public ResponseEntity<DashboardResponse> getStudentDashboard(@PathVariable Long studentId) {
        return ResponseEntity.ok(das.getStudentDashboardStats(studentId));
    }
}
