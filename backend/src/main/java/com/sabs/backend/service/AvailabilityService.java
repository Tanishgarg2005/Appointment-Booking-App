package com.sabs.backend.service;

import com.sabs.backend.model.Availability;
import com.sabs.backend.model.ProviderProfile;
import com.sabs.backend.model.User;
import com.sabs.backend.repository.ProviderProfileRepository;
import com.sabs.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.ArrayList;
import java.util.List;

@Service
public class AvailabilityService {

    @Autowired
    private ProviderProfileRepository providerProfileRepository;
    @Autowired
    private UserRepository userRepository;

    @Transactional(readOnly = true)
    public List<Availability> getAvailabilityForProvider(String userEmail) {
        ProviderProfile profile = findProviderProfileByUserEmail(userEmail);
        return new ArrayList<>(profile.getAvailabilities());
    }

    // --- THIS IS THE FIX ---
    // The method signature is changed from 'void' to 'List<Availability>'
    // It now returns the updated list of availabilities after saving.
    @Transactional
    public List<Availability> saveAvailability(List<Availability> updatedAvailabilities, String userEmail) {
        ProviderProfile profile = findProviderProfileByUserEmail(userEmail);

        // Clear the existing list. 'orphanRemoval=true' will delete the old records from the DB.
        profile.getAvailabilities().clear();

        // Add the new availability rules using the helper method.
        for (Availability av : updatedAvailabilities) {
            profile.addAvailability(av);
        }
        
        // Saving the profile cascades all the changes.
        ProviderProfile savedProfile = providerProfileRepository.save(profile);
        return new ArrayList<>(savedProfile.getAvailabilities());
    }

    private ProviderProfile findProviderProfileByUserEmail(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalStateException("Authenticated user not found."));

        return providerProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalStateException("Provider profile not found for this user."));
    }
}

