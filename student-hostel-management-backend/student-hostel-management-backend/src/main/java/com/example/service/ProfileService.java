package com.example.service;

import com.example.dto.request.ChangePasswordRequest;
import com.example.dto.request.ProfileUpdateRequest;
import com.example.dto.response.ApiResponse;
import com.example.dto.response.ProfileResponse;
import org.springframework.web.multipart.MultipartFile;

public interface ProfileService {
    ProfileResponse getMyProfile();
    ProfileResponse updateMyProfile(ProfileUpdateRequest request);
    ApiResponse changePassword(ChangePasswordRequest request);
    ProfileResponse uploadProfilePhoto(MultipartFile file);
    ProfileResponse getUserProfile(Long userId);
}