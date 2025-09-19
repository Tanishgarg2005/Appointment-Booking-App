package com.sabs.backend.dto;

import com.sabs.backend.model.Service;
import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@AllArgsConstructor // A Lombok annotation to create a constructor with all fields
public class ProviderDetailDTO {

    private ProviderProfileResponse profile;
    private List<Service> services;

}
