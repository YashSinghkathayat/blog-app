package com.example.blog_app.service;

import com.example.blog_app.payloads.CommentDto;
import java.util.List;

public interface CommentService {
    CommentDto createComment(CommentDto commentDto, Integer postId, Integer userId);
    void deleteComment(Integer commentId);
    List<CommentDto> getCommentsByPost(Integer postId);
}
