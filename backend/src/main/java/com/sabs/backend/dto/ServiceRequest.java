package com.sabs.backend.dto;

import lombok.Getter;
import lombok.Setter;

import java.math.BigDecimal;

@Getter
@Setter
public class ServiceRequest {

    private String serviceName;
    private String description;
    private BigDecimal price;
    private int durationInMinutes;

}
