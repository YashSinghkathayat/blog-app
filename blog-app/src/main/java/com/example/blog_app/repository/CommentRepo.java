package com.example.blog_app.repository;

import com.example.blog_app.entity.Comment;
import com.example.blog_app.entity.Post;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface CommentRepo extends JpaRepository<Comment, Integer> {
    List<Comment> findByPost(Post post);
}
