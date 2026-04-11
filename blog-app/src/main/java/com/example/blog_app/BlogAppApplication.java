package com.example.blog_app;

import com.example.blog_app.entity.Post;
import com.example.blog_app.payloads.PostDto;
import org.modelmapper.ModelMapper;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.context.annotation.Bean;

@SpringBootApplication
public class BlogAppApplication {

	public static void main(String[] args) {
		SpringApplication.run(BlogAppApplication.class, args);
	}

	@Bean
	public ModelMapper modelMapper() {
		ModelMapper modelMapper = new ModelMapper();
		modelMapper.typeMap(Post.class, PostDto.class).addMappings(mapper -> {
			mapper.map(Post::getPostId, PostDto::setPostid);
			mapper.map(Post::getAddedDate, PostDto::setAddeddate);
		});
		modelMapper.typeMap(PostDto.class, Post.class).addMappings(mapper -> {
			mapper.map(PostDto::getPostid, Post::setPostId);
			mapper.map(PostDto::getAddeddate, Post::setAddedDate);
		});
		return modelMapper;
	}
}
