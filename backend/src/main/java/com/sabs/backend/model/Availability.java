package com.sabs.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.time.DayOfWeek;
import java.time.LocalTime;

@Entity
@Table(name = "availabilities")
@Getter
@Setter
public class Availability {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "provider_profile_id")
    @JsonIgnore
    private ProviderProfile providerProfile;

    @Enumerated(EnumType.STRING)
    private DayOfWeek dayOfWeek;

    private LocalTime startTime;
    private LocalTime endTime;
    
    // --- THIS IS THE CRITICAL FIX ---
    // Changed from primitive 'boolean' to the wrapper 'Boolean'.
    // This makes the field nullable and works more reliably with JSON mapping libraries.
    // We also explicitly name the column to match the database standard.
    @Column(name = "is_available")
    private Boolean isAvailable;

}