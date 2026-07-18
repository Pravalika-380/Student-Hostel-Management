package com.example.controller;

import com.example.dto.request.VisitorLogRequest;
import com.example.dto.request.VisitorRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.VisitorLogResponse;
import com.example.dto.response.VisitorResponse;
import com.example.service.VisitorService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/visitors")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class VisitorController {

    private final VisitorService visitorService;
    public VisitorController(VisitorService visitorService) {
    	this.visitorService = visitorService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<VisitorResponse> createVisitor(@Valid @RequestBody VisitorRequest request) {
        return ResponseEntity.ok(visitorService.createVisitor(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<VisitorResponse> getVisitorById(@PathVariable Long id) {
        return ResponseEntity.ok(visitorService.getVisitorById(id));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<VisitorResponse>> getAllVisitors(Pageable pageable) {
        return ResponseEntity.ok(visitorService.getAllVisitors(pageable));
    }

    @PostMapping("/log")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<VisitorLogResponse> logVisitorEntry(@Valid @RequestBody VisitorLogRequest request) {
        return ResponseEntity.ok(visitorService.logVisitorEntry(request));
    }

    @PatchMapping("/log/{logId}/checkout")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<VisitorLogResponse> checkOutVisitor(@PathVariable Long logId) {
        return ResponseEntity.ok(visitorService.checkOutVisitor(logId));
    }

    @GetMapping("/log/active")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<VisitorLogResponse>> getActiveVisitors(Pageable pageable) {
        return ResponseEntity.ok(visitorService.getActiveVisitors(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<VisitorResponse> updateVisitor(@PathVariable Long id, @Valid @RequestBody VisitorRequest request) {
        return ResponseEntity.ok(visitorService.updateVisitor(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteVisitor(@PathVariable Long id) {
        return ResponseEntity.ok(visitorService.deleteVisitor(id));
    }
}