package com.example.blog_app.payloads;

import com.example.blog_app.entity.Category;
import com.example.blog_app.entity.User;
import jakarta.validation.constraints.NotNull;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.Date;
@Getter
@Setter
@NoArgsConstructor
public class PostDto {
    private Integer postid;
    private String title;

    private String content;

    private String imageName;

    private Date addeddate;

    private UserDto user;
    @NotNull
    private CategoryDto category;


}
