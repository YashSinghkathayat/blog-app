package com.example.blog_app.service;

import com.example.blog_app.entity.Post;
import com.example.blog_app.payloads.PostDto;

import java.util.List;

public interface PostService {
    //create
    PostDto createPost(PostDto postDto,Integer userId,Integer categoryId);

    Post createPost(PostDto postDto);

    //update
    PostDto updatePost(PostDto postDto,Integer postId);

    //delete
    void deletePost(Integer postid);

    //getallpost
    List<PostDto> getAllPost();

    //getsinglepost
    PostDto getPostById(Integer postId);

    //Get all posts by category
    List<PostDto> getPostByCategory(Integer categoryId);

    //Get all posts by user
    List<PostDto> getPostByUser(Integer userId);

    //Search
    List<Post> searchPosts(String keyword);


}
