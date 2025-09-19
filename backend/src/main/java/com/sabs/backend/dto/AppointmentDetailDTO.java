package com.sabs.backend.dto;

import com.sabs.backend.model.Appointment;
import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;

@Getter
@Setter
public class AppointmentDetailDTO {

    private Long id;
    private LocalDateTime appointmentDateTime;
    private Appointment.AppointmentStatus status;
    private BigDecimal priceAtBooking;
    private int durationAtBooking;

    private String serviceName;
    private String customerFullName;
    private String customerEmail;

    // This constructor makes it easy to convert an Appointment entity to our DTO
    public AppointmentDetailDTO(Appointment appointment) {
        this.id = appointment.getId();
        this.appointmentDateTime = appointment.getAppointmentDateTime();
        this.status = appointment.getStatus();
        this.priceAtBooking = appointment.getPriceAtBooking();
        this.durationAtBooking = appointment.getDurationAtBooking();

        // Safely get related data
        if (appointment.getService() != null) {
            this.serviceName = appointment.getService().getServiceName();
        }
        if (appointment.getCustomer() != null) {
            this.customerFullName = appointment.getCustomer().getFullName();
            this.customerEmail = appointment.getCustomer().getEmail();
        }
    }
}

