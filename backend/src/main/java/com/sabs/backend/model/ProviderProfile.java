package com.sabs.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "provider_profiles")
@Getter
@Setter
public class ProviderProfile {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // The 'status' field has been removed. All providers are considered active.

    private String businessName;
    private String specialization;
    private String location;
    private String contactNumber;

    @Column(columnDefinition = "TEXT")
    private String bio;
    private String websiteUrl;
    private int yearsOfExperience;

    private String profileImageUrl;
    private String coverImageUrl;

    private double averageRating = 0.0;
    private boolean isVerified = false;

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "user_id", referencedColumnName = "id", unique = true)
    @JsonIgnore
    private User user;

    @OneToMany(mappedBy = "providerProfile", cascade = CascadeType.ALL, orphanRemoval = true, fetch = FetchType.EAGER)
    private List<Availability> availabilities = new ArrayList<>();

    public void addAvailability(Availability availability) {
        this.availabilities.add(availability);
        availability.setProviderProfile(this);
    }
}
