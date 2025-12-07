package com.example.library.controller;

import com.example.library.model.Book;
import com.example.library.service.BookService;
import jakarta.validation.Valid;
import org.springframework.web.bind.annotation.*;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/books")
public class BookController {

    private final BookService bookService;

    public BookController(BookService bookService) {
        this.bookService = bookService;
    }

    @GetMapping
    public List<Book> getAll() {
        return bookService.findAll();
    }

    @GetMapping("/{id}")
    public Book getById(@PathVariable Long id) {
        return bookService.findById(id);
    }

    @PostMapping
    public Book create(@Valid @RequestBody Book book) {
        return bookService.save(book);
    }

    @PutMapping("/{id}")
    public Book update(@PathVariable Long id, @Valid @RequestBody Book book) {
        Book existing = bookService.findById(id);
        existing.setTitle(book.getTitle());
        existing.setAuthor(book.getAuthor());
        existing.setCategory(book.getCategory());
        existing.setDescription(book.getDescription());
        existing.setPrice(book.getPrice());
        existing.setStock(book.getStock());
        existing.setBorrowCount(book.getBorrowCount());
        existing.setRating(book.getRating());
        existing.setCoverUrl(book.getCoverUrl());
        return bookService.save(existing);
    }

    @DeleteMapping("/{id}")
    public Map<String, String> delete(@PathVariable Long id) {
        bookService.delete(id);
        Map<String, String> res = new HashMap<>();
        res.put("status", "deleted");
        return res;
    }

    @GetMapping("/search")
    public List<Book> search(@RequestParam String q) {
        return bookService.search(q);
    }

    @GetMapping("/trending")
    public List<Book> trending() {
        return bookService.trending();
    }
}
