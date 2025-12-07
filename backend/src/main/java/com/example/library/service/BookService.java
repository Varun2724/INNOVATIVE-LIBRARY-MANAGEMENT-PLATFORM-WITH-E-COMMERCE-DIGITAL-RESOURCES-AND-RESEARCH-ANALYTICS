package com.example.library.service;

import com.example.library.model.Book;
import java.util.List;

public interface BookService {
    List<Book> findAll();
    Book findById(Long id);
    Book save(Book book);
    void delete(Long id);
    List<Book> search(String query);
    List<Book> trending();
}
