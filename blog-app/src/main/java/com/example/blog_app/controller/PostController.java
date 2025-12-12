package com.example.blog_app.controller;

import com.example.blog_app.payloads.ApiResponse;
import com.example.blog_app.payloads.PostDto;
import com.example.blog_app.service.PostService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/")
public class PostController {

    @Autowired
    private PostService postService;

    //create
    @PostMapping("/user/{userId}/category/{categoryId}/posts")
    public ResponseEntity<PostDto> createPost(
            @RequestBody PostDto postDto,
            @PathVariable Integer userId,
            @PathVariable Integer categoryId
    )
    {
        PostDto createPost=this.postService.createPost(postDto, userId, categoryId);
        return new ResponseEntity<PostDto>(createPost, HttpStatus.CREATED);
    }
    //get by user
    @GetMapping("/user/{userId}/posts")
    public ResponseEntity<List<PostDto>> getPostByUser(@PathVariable Integer userId){
        List<PostDto> posts  = this.postService.getPostByUser(userId);
        return  new ResponseEntity<List<PostDto>>(posts, HttpStatus.OK);
    }


    //get by category
    @GetMapping("/category/{categoryId}/posts")
    public ResponseEntity<List<PostDto>> getPostsBycategory(@PathVariable Integer categoryId){
        List<PostDto> posts  = this.postService.getPostByCategory(categoryId);
        return  new ResponseEntity<List<PostDto>>(posts, HttpStatus.OK);
    }
    //get all posts
    @GetMapping("/posts")
    public ResponseEntity<List<PostDto>> getAllPost()
    {
        List<PostDto> allPost = this.postService.getAllPost();
        return  new ResponseEntity<List<PostDto>>(allPost,HttpStatus.OK);
    }
    @GetMapping("/posts/{postId}")
    public ResponseEntity<PostDto> getPostById(@PathVariable Integer postId) {
        PostDto postDto = this.postService.getPostById(postId);
        return ResponseEntity.ok(postDto);
    }


    //delete post
    @DeleteMapping("/posts/{postId}")
     public ApiResponse deletePost(@PathVariable Integer postId){
        this.postService.deletePost(postId);
        return  new ApiResponse("Post is successfully deleted !!", true);

     }

     //Update post
     @PutMapping("/posts/{postId}")
     public ResponseEntity<PostDto> deletePost(@RequestBody PostDto postDto,@PathVariable Integer postId){
         PostDto updatePost = this.postService.updatePost(postDto,postId);
         return new ResponseEntity<PostDto>(updatePost,HttpStatus.OK);
     }




}
