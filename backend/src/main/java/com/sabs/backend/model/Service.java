package com.sabs.backend.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Entity
@Table(name = "services")
@Getter
@Setter
public class Service {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String serviceName;

    @Column(columnDefinition = "TEXT")
    private String description;

    private BigDecimal price; // Using BigDecimal is best practice for currency

    private int durationInMinutes; // Crucial for scheduling

    // This creates the many-to-one link. Many services can belong to one profile.
    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "provider_profile_id")
    @JsonIgnore // Prevents infinite loops when sending data as JSON
    private ProviderProfile providerProfile;
}
