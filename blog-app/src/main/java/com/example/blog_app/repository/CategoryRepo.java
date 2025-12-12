package com.example.blog_app.repository;



import org.springframework.data.jpa.repository.JpaRepository;
import com.example.blog_app.entity.Category;


public interface CategoryRepo extends JpaRepository<Category, Integer> {


}
