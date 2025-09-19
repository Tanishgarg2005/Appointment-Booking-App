package com.sabs.backend.dto;

import com.sabs.backend.model.ProviderProfile;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProviderProfileResponse {

    private Long id;
    private String businessName;
    private String specialization;
    private String location;
    private String contactNumber;
    private String bio;
    private String websiteUrl;
    private int yearsOfExperience;
    private double averageRating;
    private boolean isVerified;
    private Long userId; // This is the new, crucial field

    public ProviderProfileResponse(ProviderProfile profile) {
        this.id = profile.getId();
        this.businessName = profile.getBusinessName();
        this.specialization = profile.getSpecialization();
        this.location = profile.getLocation();
        this.contactNumber = profile.getContactNumber(); // We still fetch it, but won't show it publicly
        this.bio = profile.getBio();
        this.websiteUrl = profile.getWebsiteUrl();
        this.yearsOfExperience = profile.getYearsOfExperience();
        this.averageRating = profile.getAverageRating();
        this.isVerified = profile.isVerified();
        
        if (profile.getUser() != null) {
            this.userId = profile.getUser().getId();
        }
    }
}

