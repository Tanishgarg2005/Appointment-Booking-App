package com.sabs.backend.service;

import com.sabs.backend.dto.AppointmentDetailDTO;
import com.sabs.backend.dto.BookingRequest;
import com.sabs.backend.model.*;
import com.sabs.backend.repository.*;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDate;
import java.time.LocalDateTime;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.stream.Collectors;

@Component
public class AppointmentService {

    @Autowired
    private AppointmentRepository appointmentRepository;
    @Autowired
    private UserRepository userRepository;
    @Autowired
    private ServiceRepository serviceRepository;
    @Autowired
    private ProviderProfileRepository providerProfileRepository;

    @Transactional
    public Appointment createAppointment(BookingRequest bookingRequest, String customerEmail) {
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new IllegalStateException("Customer not found with email: " + customerEmail));
        User provider = userRepository.findById(bookingRequest.getProviderId())
                .orElseThrow(() -> new IllegalStateException("Provider not found with ID: " + bookingRequest.getProviderId()));
        if (provider.getRole() != Role.PROVIDER) {
            throw new IllegalStateException("The selected user is not a valid provider.");
        }
        Service service = serviceRepository.findById(bookingRequest.getServiceId())
                .orElseThrow(() -> new IllegalStateException("Service not found with ID: " + bookingRequest.getServiceId()));
        if (!service.getProviderProfile().getUser().getId().equals(provider.getId())) {
            throw new IllegalStateException("This service does not belong to the selected provider.");
        }
        Appointment newAppointment = new Appointment();
        newAppointment.setCustomer(customer);
        newAppointment.setProvider(provider);
        newAppointment.setService(service);
        newAppointment.setAppointmentDateTime(bookingRequest.getAppointmentDateTime());
        newAppointment.setStatus(Appointment.AppointmentStatus.PENDING);
        newAppointment.setPriceAtBooking(service.getPrice());
        newAppointment.setDurationAtBooking(service.getDurationInMinutes());
        return appointmentRepository.save(newAppointment);
    }

    @Transactional(readOnly = true)
    public List<LocalTime> getAvailableSlots(Long providerId, Long serviceId, LocalDate date) {
        User provider = userRepository.findById(providerId)
                .orElseThrow(() -> new IllegalStateException("Provider not found."));
        Service service = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new IllegalStateException("Service not found."));
        ProviderProfile providerProfile = providerProfileRepository.findByUserId(provider.getId())
                .orElseThrow(() -> new IllegalStateException("Provider profile not found for user ID: " + provider.getId()));
        
        Availability dayAvailability = providerProfile.getAvailabilities().stream()
                .filter(a -> a.getDayOfWeek() == date.getDayOfWeek() && a.getIsAvailable())
                .findFirst()
                .orElse(null);

        if (dayAvailability == null) {
            return new ArrayList<>();
        }
        
        LocalTime startTime = dayAvailability.getStartTime();
        LocalTime endTime = dayAvailability.getEndTime();
        int serviceDuration = service.getDurationInMinutes();
        LocalDateTime dayStart = date.atStartOfDay();
        LocalDateTime dayEnd = date.atTime(LocalTime.MAX);
        List<Appointment> existingAppointments = appointmentRepository
                .findAllByProviderIdAndAppointmentDateTimeBetween(providerId, dayStart, dayEnd);

        List<LocalTime> availableSlots = new ArrayList<>();
        LocalTime currentSlotTime = startTime;
        while (currentSlotTime.plusMinutes(serviceDuration).isBefore(endTime) || currentSlotTime.plusMinutes(serviceDuration).equals(endTime)) {
            final LocalTime slotToCheck = currentSlotTime;
            boolean isBooked = existingAppointments.stream().anyMatch(appointment -> {
                LocalDateTime appointmentStart = appointment.getAppointmentDateTime();
                LocalDateTime appointmentEnd = appointmentStart.plusMinutes(appointment.getDurationAtBooking());
                LocalDateTime slotStart = slotToCheck.atDate(date);
                LocalDateTime slotEnd = slotStart.plusMinutes(serviceDuration);
                return slotStart.isBefore(appointmentEnd) && slotEnd.isAfter(appointmentStart);
            });
            if (!isBooked) {
                availableSlots.add(slotToCheck);
            }
            currentSlotTime = currentSlotTime.plusMinutes(serviceDuration);
        }
        return availableSlots;
    }

    @Transactional(readOnly = true)
    public List<AppointmentDetailDTO> getAppointmentsForProvider(String providerEmail) {
        User provider = userRepository.findByEmail(providerEmail)
                .orElseThrow(() -> new IllegalStateException("Provider not found with email: " + providerEmail));
        
        // We are now calling the new repository method that eagerly fetches details.
        List<Appointment> appointments = appointmentRepository.findAllByProviderIdWithDetails(provider.getId());

        return appointments.stream()
                .map(AppointmentDetailDTO::new)
                .collect(Collectors.toList());
    }
    
    @Transactional
    public AppointmentDetailDTO updateAppointmentStatus(Long appointmentId, Appointment.AppointmentStatus newStatus, String providerEmail) {
        User provider = userRepository.findByEmail(providerEmail)
                .orElseThrow(() -> new IllegalStateException("Provider not found with email: " + providerEmail));
        Appointment appointment = appointmentRepository.findById(appointmentId)
                .orElseThrow(() -> new IllegalStateException("Appointment not found with ID: " + appointmentId));

        if (!appointment.getProvider().getId().equals(provider.getId())) {
            throw new SecurityException("You are not authorized to update this appointment.");
        }
        
        appointment.setStatus(newStatus);
        Appointment updatedAppointment = appointmentRepository.save(appointment);
        
        return new AppointmentDetailDTO(updatedAppointment);
    }

    @Transactional(readOnly = true)
    public List<AppointmentDetailDTO> getAppointmentsForCustomer(String customerEmail) {
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new IllegalStateException("Customer not found with email: " + customerEmail));

        List<Appointment> appointments = appointmentRepository.findAllByCustomerId(customer.getId());

        return appointments.stream()
                .map(AppointmentDetailDTO::new)
                .collect(Collectors.toList());
    }

    @Transactional
    public void clearAppointmentHistoryForCustomer(String customerEmail) {
        User customer = userRepository.findByEmail(customerEmail)
                .orElseThrow(() -> new IllegalStateException("Customer not found with email: " + customerEmail));
        
        appointmentRepository.deleteAllByCustomerId(customer.getId());
    }
}
