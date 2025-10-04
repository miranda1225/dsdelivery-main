package com.devsuperior.controllers;

import com.devsuperior.entities.Order;
import com.devsuperior.repositories.OrderRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.time.Instant;
import java.util.List;

@CrossOrigin(origins = "http://localhost:3000")
@RestController
@RequestMapping("/orders")
public class OrderController {

    @Autowired
    private OrderRepository repository;

    // 获取所有订单
    @GetMapping
    public List<Order> findAll() {
        return repository.findAll();
    }

    // 创建新订单
    @PostMapping
    public Order create(@RequestBody Order order) {
        order.setMoment(Instant.now());
        order.setStatus(0); // 新订单默认状态 0
        return repository.save(order);
    }

    // 更新订单状态为已送达
    @PutMapping("/{id}/delivered")
    public Order setDelivered(@PathVariable Long id) {
        Order order = repository.findById(id).orElseThrow();
        order.setStatus(1); // 1 表示已送达
        return repository.save(order);
    }
}

