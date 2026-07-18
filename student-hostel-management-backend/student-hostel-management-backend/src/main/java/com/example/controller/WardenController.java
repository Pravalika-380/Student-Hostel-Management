package com.example.controller;

import com.example.dto.request.WardenRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.WardenResponse;
import com.example.service.WardenService;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/wardens")
@RequiredArgsConstructor
@CrossOrigin(origins = "*", maxAge = 3600)
public class WardenController {

    private final WardenService wardenService;
    public WardenController(WardenService wardhenService) {
    	this.wardenService= wardhenService;
    }

    @PostMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<WardenResponse> createWarden(@Valid @RequestBody WardenRequest request) {
        return ResponseEntity.ok(wardenService.createWarden(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<WardenResponse> getWardenById(@PathVariable Long id) {
        return ResponseEntity.ok(wardenService.getWardenById(id));
    }

    @GetMapping
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<Page<WardenResponse>> getAllWardens(Pageable pageable) {
        return ResponseEntity.ok(wardenService.getAllWardens(pageable));
    }

    @PutMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<WardenResponse> updateWarden(@PathVariable Long id, @Valid @RequestBody WardenRequest request) {
        return ResponseEntity.ok(wardenService.updateWarden(id, request));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteWarden(@PathVariable Long id) {
        return ResponseEntity.ok(wardenService.deleteWarden(id));
    }
}