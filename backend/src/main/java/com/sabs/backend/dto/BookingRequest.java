package com.sabs.backend.dto;

import lombok.Getter;
import lombok.Setter;

import java.time.LocalDateTime;

@Getter
@Setter
public class BookingRequest {

    private Long providerId; // The ID of the User who is the provider
    private Long serviceId; // The ID of the Service being booked
    private LocalDateTime appointmentDateTime; // The exact date and time for the appointment

}
