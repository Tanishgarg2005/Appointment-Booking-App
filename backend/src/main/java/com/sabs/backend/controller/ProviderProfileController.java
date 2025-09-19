package com.sabs.backend.controller;

import com.sabs.backend.dto.ProviderProfileRequest;
import com.sabs.backend.dto.ProviderProfileResponse;
import com.sabs.backend.service.ProviderProfileService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import java.util.Optional;

@RestController
@RequestMapping("/api/provider/profile")
public class ProviderProfileController {

    @Autowired
    private ProviderProfileService providerProfileService;

    @PostMapping("/me")
    public ResponseEntity<?> createOrUpdateProfile(
            @Valid @RequestBody ProviderProfileRequest request,
            @AuthenticationPrincipal UserDetails userDetails) {
        
        if (userDetails == null) {
            return ResponseEntity.status(401).body("User not authenticated");
        }
        
        try {
            ProviderProfileResponse profileResponse = providerProfileService.createOrUpdateProfile(request, userDetails.getUsername());
            return ResponseEntity.ok(profileResponse);
        } catch (IllegalStateException e) {
            return ResponseEntity.badRequest().body(e.getMessage());
        }
    }

    @GetMapping("/me")
    public ResponseEntity<?> getMyProfile(@AuthenticationPrincipal UserDetails userDetails) {
        if (userDetails == null) {
            return ResponseEntity.status(401).body("User not authenticated");
        }

        Optional<ProviderProfileResponse> profileOpt = providerProfileService.getProfileByUserEmail(userDetails.getUsername());

        return profileOpt.<ResponseEntity<?>>map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}

