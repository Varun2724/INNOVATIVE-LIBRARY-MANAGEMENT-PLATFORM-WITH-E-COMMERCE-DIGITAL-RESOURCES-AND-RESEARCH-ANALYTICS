package com.example.library.controller;

import com.example.library.repository.BookRepository;
import com.example.library.repository.ProductRepository;
import com.example.library.service.OrderService;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.math.BigDecimal;
import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/analytics")
public class AnalyticsController {

    private final BookRepository bookRepository;
    private final ProductRepository productRepository;
    private final OrderService orderService;

    public AnalyticsController(BookRepository bookRepository,
                               ProductRepository productRepository,
                               OrderService orderService) {
        this.bookRepository = bookRepository;
        this.productRepository = productRepository;
        this.orderService = orderService;
    }

    @GetMapping("/overview")
    public Map<String, Object> overview() {
        Map<String, Object> map = new HashMap<>();
        map.put("totalBooks", bookRepository.count());
        map.put("totalProducts", productRepository.count());
        BigDecimal revenue = orderService.getTotalRevenue();
        map.put("totalRevenue", revenue);
        map.put("currency", "INR");
        map.put("note", "Sample analytics for Innovative Library Platform");
        return map;
    }
}
