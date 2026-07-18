package com.example.service;

import com.example.dto.request.LoginRequest;
import com.example.dto.request.RegisterRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.JwtResponse;

public interface AuthService {
    JwtResponse authenticateUser(LoginRequest loginRequest);
    ApiResponse registerUser(RegisterRequest registerRequest);
    JwtResponse refreshToken(String refreshToken);
    ApiResponse logoutUser(String token);
}