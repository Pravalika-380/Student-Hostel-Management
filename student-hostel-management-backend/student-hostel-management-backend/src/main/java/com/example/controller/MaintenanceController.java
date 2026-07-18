package com.example.controller;

import com.example.dto.request.MaintenanceRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.MaintenanceResponse;
import com.example.service.MaintenanceService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/maintenance")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class MaintenanceController {

    private final MaintenanceService maintenanceService;
    public MaintenanceController(MaintenanceService maintenanceService) {
    	this.maintenanceService = maintenanceService;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<MaintenanceResponse> createMaintenanceRequest(@Valid @RequestBody MaintenanceRequest request) {
        return ResponseEntity.ok(maintenanceService.createMaintenanceRequest(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<MaintenanceResponse> getMaintenanceById(@PathVariable Long id) {
        return ResponseEntity.ok(maintenanceService.getMaintenanceById(id));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<MaintenanceResponse>> getAllMaintenanceRequests(Pageable pageable) {
        return ResponseEntity.ok(maintenanceService.getAllMaintenanceRequests(pageable));
    }

    @GetMapping("/pending")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<MaintenanceResponse>> getPendingRequests(Pageable pageable) {
        return ResponseEntity.ok(maintenanceService.getPendingRequests(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<MaintenanceResponse> updateMaintenanceRequest(@PathVariable Long id, @Valid @RequestBody MaintenanceRequest request) {
        return ResponseEntity.ok(maintenanceService.updateMaintenanceRequest(id, request));
    }

    @PatchMapping("/{id}/assign")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<MaintenanceResponse> assignStaff(@PathVariable Long id, @RequestParam Long staffId) {
        return ResponseEntity.ok(maintenanceService.assignStaff(id, staffId));
    }

    @PatchMapping("/{id}/complete")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<MaintenanceResponse> completeMaintenance(@PathVariable Long id, @RequestParam String resolutionNotes) {
        return ResponseEntity.ok(maintenanceService.completeMaintenance(id, resolutionNotes));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteMaintenanceRequest(@PathVariable Long id) {
        return ResponseEntity.ok(maintenanceService.deleteMaintenanceRequest(id));
    }
}