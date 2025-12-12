package com.example.blog_app.service;
import java.util.List;
import com.example.blog_app.entity.User;
import com.example.blog_app.payloads.UserDto;

public interface UserService {
    UserDto createUser(UserDto user);
    UserDto updateUser(UserDto user,Integer userId);
    UserDto getUserById(Integer userId);
    List<UserDto> getAllUsers();

    void deleteUser(Integer userId);

}
