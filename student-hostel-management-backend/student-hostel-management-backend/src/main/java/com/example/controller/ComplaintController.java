package com.example.controller;

import com.example.dto.request.ComplaintRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.ComplaintResponse;
import com.example.service.ComplaintService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/complaints")
@CrossOrigin(origins = "*", maxAge = 3600)
// REMOVED @RequiredArgsConstructor to prevent Lombok compiler breaks
public class ComplaintController {

    private final ComplaintService complaintService;

    // Explicit constructor injection ensures stable runtime compilation
    public ComplaintController(ComplaintService complaintService) {
        this.complaintService = complaintService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STUDENT')")
    public ResponseEntity<ComplaintResponse> createComplaint(@Valid @RequestBody ComplaintRequest request) {
        return ResponseEntity.ok(complaintService.createComplaint(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<ComplaintResponse> getComplaintById(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.getComplaintById(id));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<Page<ComplaintResponse>> getStudentComplaints(@PathVariable Long studentId, Pageable pageable) {
        return ResponseEntity.ok(complaintService.getStudentComplaints(studentId, pageable));
    }

    @GetMapping("/active")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<ComplaintResponse>> getActiveComplaints(Pageable pageable) {
        return ResponseEntity.ok(complaintService.getActiveComplaints(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<ComplaintResponse> updateComplaint(@PathVariable Long id, @Valid @RequestBody ComplaintRequest request) {
        return ResponseEntity.ok(complaintService.updateComplaint(id, request));
    }

    @PatchMapping("/{id}/resolve")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<ComplaintResponse> resolveComplaint(@PathVariable Long id, @RequestParam String resolution) {
        return ResponseEntity.ok(complaintService.resolveComplaint(id, resolution));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<ApiResponse> deleteComplaint(@PathVariable Long id) {
        return ResponseEntity.ok(complaintService.deleteComplaint(id));
    }
}
