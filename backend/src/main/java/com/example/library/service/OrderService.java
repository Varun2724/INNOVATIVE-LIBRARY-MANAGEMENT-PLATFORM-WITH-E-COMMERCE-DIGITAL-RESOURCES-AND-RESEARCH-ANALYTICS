package com.example.library.service;

import com.example.library.model.Order;
import java.math.BigDecimal;
import java.util.List;

public interface OrderService {
    Order createOrder(Order order);
    List<Order> findAll();
    BigDecimal getTotalRevenue();
}
