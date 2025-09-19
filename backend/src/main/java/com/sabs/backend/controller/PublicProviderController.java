package com.sabs.backend.controller;

import com.sabs.backend.dto.ProviderDetailDTO;
import com.sabs.backend.dto.ProviderProfileResponse;
import com.sabs.backend.model.ProviderProfile;
import com.sabs.backend.model.Service;
import com.sabs.backend.repository.ProviderProfileRepository;
import com.sabs.backend.repository.ServiceRepository;
import com.sabs.backend.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.time.LocalDate;
import java.time.LocalTime;
import java.util.List;
import java.util.stream.Collectors;

@RestController
@RequestMapping("/api/public/providers")
public class PublicProviderController {

    @Autowired
    private ProviderProfileRepository providerProfileRepository;
    @Autowired
    private ServiceRepository serviceRepository;
    @Autowired
    private AppointmentService appointmentService;

    // This endpoint now shows ALL providers, not just approved ones.
    @GetMapping
    public ResponseEntity<List<ProviderProfileResponse>> searchProviderProfiles(
            @RequestParam(required = false) String searchTerm
    ) {
        List<ProviderProfile> profiles;
        if (searchTerm != null && !searchTerm.trim().isEmpty()) {
            profiles = providerProfileRepository.searchByTerm(searchTerm);
        } else {
            profiles = providerProfileRepository.findAll();
        }
        List<ProviderProfileResponse> profileResponses = profiles.stream()
                .map(ProviderProfileResponse::new)
                .collect(Collectors.toList());
        return ResponseEntity.ok(profileResponses);
    }
    
    @GetMapping("/{id}")
    public ResponseEntity<?> getProviderById(@PathVariable Long id) {
        return providerProfileRepository.findById(id)
                .map(profile -> {
                    List<Service> services = serviceRepository.findAllByProviderProfileId(profile.getId());
                    ProviderProfileResponse profileResponse = new ProviderProfileResponse(profile);
                    ProviderDetailDTO detailDTO = new ProviderDetailDTO(profileResponse, services);
                    return ResponseEntity.ok(detailDTO);
                })
                .orElse(ResponseEntity.notFound().build());
    }

    @GetMapping("/{providerId}/slots")
    public ResponseEntity<List<LocalTime>> getAvailableSlots(
            @PathVariable Long providerId,
            @RequestParam Long serviceId,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) LocalDate date) {
        List<LocalTime> slots = appointmentService.getAvailableSlots(providerId, serviceId, date);
        return ResponseEntity.ok(slots);
    }
}
