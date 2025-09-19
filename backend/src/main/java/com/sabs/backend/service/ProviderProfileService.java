package com.sabs.backend.service;

import com.sabs.backend.dto.ProviderProfileRequest;
import com.sabs.backend.dto.ProviderProfileResponse;
import com.sabs.backend.model.ProviderProfile;
import com.sabs.backend.model.Role;
import com.sabs.backend.model.User;
import com.sabs.backend.repository.ProviderProfileRepository;
import com.sabs.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
public class ProviderProfileService {

    @Autowired
    private ProviderProfileRepository providerProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public ProviderProfileResponse createOrUpdateProfile(ProviderProfileRequest request, String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalStateException("User not found with email: " + userEmail));

        if (user.getRole() != Role.PROVIDER) {
            throw new IllegalStateException("Only users with the PROVIDER role can create a profile.");
        }

        ProviderProfile profile = providerProfileRepository.findByUserId(user.getId())
                .orElse(new ProviderProfile());

        profile.setUser(user);
        profile.setBusinessName(request.getBusinessName());
        profile.setSpecialization(request.getSpecialization());
        profile.setLocation(request.getLocation());
        profile.setContactNumber(request.getContactNumber());
        profile.setBio(request.getBio());
        profile.setWebsiteUrl(request.getWebsiteUrl());
        profile.setYearsOfExperience(request.getYearsOfExperience());
        
        ProviderProfile savedProfile = providerProfileRepository.save(profile);
        
        // This is the key change: we return the clean DTO, not the database entity
        return new ProviderProfileResponse(savedProfile);
    }

    @Transactional(readOnly = true)
    public Optional<ProviderProfileResponse> getProfileByUserEmail(String userEmail) {
        return userRepository.findByEmail(userEmail)
                .flatMap(user -> providerProfileRepository.findByUserId(user.getId()))
                .map(ProviderProfileResponse::new); // Convert the found profile to our clean DTO
    }
}

