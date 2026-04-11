package com.example.blog_app.service.Impl;

import com.example.blog_app.entity.Comment;
import com.example.blog_app.entity.Post;
import com.example.blog_app.entity.User;
import com.example.blog_app.exceptions.ResourceNotFoundExcetion;
import com.example.blog_app.payloads.CommentDto;
import com.example.blog_app.payloads.UserDto;
import com.example.blog_app.repository.CommentRepo;
import com.example.blog_app.repository.PostRepo;
import com.example.blog_app.repository.UserRepo;
import com.example.blog_app.service.CommentService;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.stream.Collectors;

@Service
public class CommentServiceImpl implements CommentService {

    @Autowired
    private CommentRepo commentRepo;

    @Autowired
    private PostRepo postRepo;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ModelMapper modelMapper;

    @Override
    public CommentDto createComment(CommentDto commentDto, Integer postId, Integer userId) {
        Post post = postRepo.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundExcetion("Post", "id", postId));
        User user = userRepo.findById(userId)
                .orElseThrow(() -> new ResourceNotFoundExcetion("User", "id", userId));

        Comment comment = new Comment();
        comment.setContent(commentDto.getContent());
        comment.setPost(post);
        comment.setUser(user);

        Comment saved = commentRepo.save(comment);
        CommentDto result = new CommentDto();
        result.setId(saved.getId());
        result.setContent(saved.getContent());
        result.setCreatedAt(saved.getCreatedAt());
        result.setUser(modelMapper.map(user, UserDto.class));
        return result;
    }

    @Override
    public void deleteComment(Integer commentId) {
        Comment comment = commentRepo.findById(commentId)
                .orElseThrow(() -> new ResourceNotFoundExcetion("Comment", "id", commentId));
        commentRepo.delete(comment);
    }

    @Override
    public List<CommentDto> getCommentsByPost(Integer postId) {
        Post post = postRepo.findById(postId)
                .orElseThrow(() -> new ResourceNotFoundExcetion("Post", "id", postId));
        return commentRepo.findByPost(post).stream().map(comment -> {
            CommentDto dto = new CommentDto();
            dto.setId(comment.getId());
            dto.setContent(comment.getContent());
            dto.setCreatedAt(comment.getCreatedAt());
            dto.setUser(modelMapper.map(comment.getUser(), UserDto.class));
            return dto;
        }).collect(Collectors.toList());
    }
}
