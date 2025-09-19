package com.sabs.backend.dto;

import org.hibernate.validator.constraints.URL;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.Setter;

@Getter
@Setter
public class ProviderProfileRequest {

    @NotBlank(message = "Business name is required")
    @Size(min = 2, max = 100, message = "Business name must be between 2 and 100 characters")
    private String businessName;

    @NotBlank(message = "Specialization is required")
    private String specialization;

    @NotBlank(message = "Location is required")
    private String location;

    @NotBlank(message = "Contact number is required")
    @Pattern(regexp = "^\\d{10}$", message = "Contact number must be exactly 10 digits")
    private String contactNumber;

    @NotBlank(message = "Bio is required")
    @Size(max = 1000, message = "Bio can be a maximum of 1000 characters")
    private String bio;

    @URL(message = "Please provide a valid URL")
    private String websiteUrl;

    @Min(value = 0, message = "Years of experience cannot be negative")
    private int yearsOfExperience;
}

