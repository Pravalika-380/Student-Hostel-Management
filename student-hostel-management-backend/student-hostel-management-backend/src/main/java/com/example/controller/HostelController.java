package com.example.controller;

import com.example.dto.request.HostelRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.HostelResponse;
import com.example.service.HostelService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/hostels")
@CrossOrigin(origins = "*", maxAge = 3600)
public class HostelController {

    private final HostelService host;

    public HostelController(HostelService host) {
        this.host = host;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HostelResponse> createHostel(@Valid @RequestBody HostelRequest request) {
        return ResponseEntity.ok(host.createHostel(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<HostelResponse> getHostelById(@PathVariable Long id) {
        return ResponseEntity.ok(host.getHostelById(id));
    }

    @GetMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF')")
    public ResponseEntity<Page<HostelResponse>> getAllHostels(Pageable pageable) {
        return ResponseEntity.ok(host.getAllHostels(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<HostelResponse> updateHostel(@PathVariable Long id, @Valid @RequestBody HostelRequest request) {
        return ResponseEntity.ok(host.updateHostel(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteHostel(@PathVariable Long id) {
        return ResponseEntity.ok(host.deleteHostel(id));
    }
}