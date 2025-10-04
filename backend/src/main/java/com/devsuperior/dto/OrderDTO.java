package com.devsuperior.dto;

import com.devsuperior.entities.Order;
import com.devsuperior.entities.Product;

import java.time.Instant;
import java.util.Set;
import java.util.stream.Collectors;

public class OrderDTO {
    private Long id;
    private Integer status;
    private Double latitude;
    private Double longitude;
    private String address;
    private Instant moment;
    private Set<ProductDTO> products;

    public OrderDTO() {}

    public OrderDTO(Order entity) {
        id = entity.getId();
        status = entity.getStatus();
        latitude = entity.getLatitude();
        longitude = entity.getLongitude();
        address = entity.getAddress();
        moment = entity.getMoment();
        products = 
entity.getProducts().stream().map(ProductDTO::new).collect(Collectors.toSet());
    }

    public Long getId() { return id; }
    public Integer getStatus() { return status; }
    public Double getLatitude() { return latitude; }
    public Double getLongitude() { return longitude; }
    public String getAddress() { return address; }
    public Instant getMoment() { return moment; }
    public Set<ProductDTO> getProducts() { return products; }
}

