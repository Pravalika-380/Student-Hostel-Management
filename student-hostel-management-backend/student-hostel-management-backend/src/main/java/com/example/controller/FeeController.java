package com.example.controller;

import com.example.dto.request.FeeRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.FeeResponse;
import com.example.service.FeeService;
import jakarta.validation.Valid;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/fees")
@CrossOrigin(origins = "*", maxAge = 3600)
public class FeeController {

    private final FeeService fee;

    // Explicit constructor injection bypasses Lombok IDE configuration errors
    public FeeController(FeeService fee) {
        this.fee = fee;
    }

    @PostMapping
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<FeeResponse> createFee(@Valid @RequestBody FeeRequest request) {
        return ResponseEntity.ok(fee.createFee(request));
    }

    @GetMapping("/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<FeeResponse> getFeeById(@PathVariable Long id) {
        return ResponseEntity.ok(fee.getFeeById(id));
    }

    @GetMapping("/student/{studentId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<Page<FeeResponse>> getStudentFees(@PathVariable Long studentId, Pageable pageable) {
        return ResponseEntity.ok(fee.getStudentFees(studentId, pageable));
    }

    @GetMapping("/student/{studentId}/unpaid")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STAFF', 'STUDENT')")
    public ResponseEntity<Page<FeeResponse>> getUnpaidFees(@PathVariable Long studentId, Pageable pageable) {
        return ResponseEntity.ok(fee.getUnpaidFees(studentId, pageable));
    }

    @GetMapping("/overdue")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN')")
    public ResponseEntity<Page<FeeResponse>> getOverdueFees(Pageable pageable) {
        return ResponseEntity.ok(fee.getOverdueFees(pageable));
    }

    @PostMapping("/{id}/pay")
    @PreAuthorize("hasAnyRole('ADMIN', 'WARDEN', 'STUDENT')")
    public ResponseEntity<FeeResponse> payFee(@PathVariable Long id, @RequestParam String paymentMethod) {
        return ResponseEntity.ok(fee.payFee(id, paymentMethod));
    }

    @DeleteMapping("/{id}")
    @PreAuthorize("hasRole('ADMIN')")
    public ResponseEntity<ApiResponse> deleteFee(@PathVariable Long id) {
        return ResponseEntity.ok(fee.deleteFee(id));
    }
}
