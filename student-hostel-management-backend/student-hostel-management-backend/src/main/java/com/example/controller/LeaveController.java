package com.example.controller;

import com.example.dto.request.LeaveRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.LeaveResponse;
import com.example.service.LeaveService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/leaves")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class LeaveController {

    private final LeaveService leaveService;
    public LeaveController(LeaveService leaveService) {
    	this.leaveService = leaveService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STUDENT')")
    public ResponseEntity<LeaveResponse> applyLeave(@Valid @RequestBody LeaveRequest request) {
        return ResponseEntity.ok(leaveService.applyLeave(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<LeaveResponse> getLeaveById(@PathVariable Long id) {
        return ResponseEntity.ok(leaveService.getLeaveById(id));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<Page<LeaveResponse>> getStudentLeaves(@PathVariable Long studentId, Pageable pageable) {
        return ResponseEntity.ok(leaveService.getStudentLeaves(studentId, pageable));
    }

    @GetMapping("/pending")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<LeaveResponse>> getPendingLeaves(Pageable pageable) {
        return ResponseEntity.ok(leaveService.getPendingLeaves(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STUDENT')")
    public ResponseEntity<LeaveResponse> updateLeave(@PathVariable Long id, @Valid @RequestBody LeaveRequest request) {
        return ResponseEntity.ok(leaveService.updateLeave(id, request));
    }

    @PatchMapping("/{id}/approve")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<LeaveResponse> approveLeave(@PathVariable Long id, @RequestParam String comments) {
        return ResponseEntity.ok(leaveService.approveLeave(id, comments));
    }

    @PatchMapping("/{id}/reject")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<LeaveResponse> rejectLeave(@PathVariable Long id, @RequestParam String reason) {
        return ResponseEntity.ok(leaveService.rejectLeave(id, reason));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STUDENT')")
    public ResponseEntity<ApiResponse> deleteLeave(@PathVariable Long id) {
        return ResponseEntity.ok(leaveService.deleteLeave(id));
    }
}