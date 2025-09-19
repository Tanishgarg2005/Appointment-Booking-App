package com.sabs.backend.service;

import com.sabs.backend.dto.ServiceRequest;
import com.sabs.backend.model.ProviderProfile;
import com.sabs.backend.model.Service;
import com.sabs.backend.model.User;
import com.sabs.backend.repository.ProviderProfileRepository;
import com.sabs.backend.repository.ServiceRepository;
import com.sabs.backend.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Component;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Component
public class ServiceService {

    @Autowired
    private ServiceRepository serviceRepository;

    @Autowired
    private ProviderProfileRepository providerProfileRepository;

    @Autowired
    private UserRepository userRepository;

    @Transactional
    public Service addServiceToProfile(ServiceRequest request, String userEmail) {
        ProviderProfile profile = findProviderProfileByUserEmail(userEmail);
        Service newService = new Service();
        mapRequestToService(request, newService); // Use helper method
        newService.setProviderProfile(profile);
        return serviceRepository.save(newService);
    }

    @Transactional(readOnly = true)
    public List<Service> getServicesForProvider(String userEmail) {
        ProviderProfile profile = findProviderProfileByUserEmail(userEmail);
        return serviceRepository.findAllByProviderProfileId(profile.getId());
    }

    // --- THIS IS THE NEW UPDATE METHOD ---
    @Transactional
    public Service updateService(Long serviceId, ServiceRequest request, String userEmail) {
        ProviderProfile profile = findProviderProfileByUserEmail(userEmail);
        Service serviceToUpdate = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new IllegalStateException("Service not found with ID: " + serviceId));

        // Security Check: Ensure the service belongs to the logged-in provider
        if (!serviceToUpdate.getProviderProfile().getId().equals(profile.getId())) {
            throw new SecurityException("You are not authorized to update this service.");
        }

        mapRequestToService(request, serviceToUpdate); // Use helper method to update fields
        return serviceRepository.save(serviceToUpdate);
    }

    // --- THIS IS THE NEW DELETE METHOD ---
    @Transactional
    public void deleteService(Long serviceId, String userEmail) {
        ProviderProfile profile = findProviderProfileByUserEmail(userEmail);
        Service serviceToDelete = serviceRepository.findById(serviceId)
                .orElseThrow(() -> new IllegalStateException("Service not found with ID: " + serviceId));

        // Security Check: Ensure the service belongs to the logged-in provider
        if (!serviceToDelete.getProviderProfile().getId().equals(profile.getId())) {
            throw new SecurityException("You are not authorized to delete this service.");
        }

        serviceRepository.delete(serviceToDelete);
    }
    
    // Helper method to map DTO to Entity, reducing code duplication
    private void mapRequestToService(ServiceRequest request, Service service) {
        service.setServiceName(request.getServiceName());
        service.setDescription(request.getDescription());
        service.setPrice(request.getPrice());
        service.setDurationInMinutes(request.getDurationInMinutes());
    }

    private ProviderProfile findProviderProfileByUserEmail(String userEmail) {
        User user = userRepository.findByEmail(userEmail)
                .orElseThrow(() -> new IllegalStateException("Authenticated user not found."));

        return providerProfileRepository.findByUserId(user.getId())
                .orElseThrow(() -> new IllegalStateException("Provider profile not found for this user."));
    }
}