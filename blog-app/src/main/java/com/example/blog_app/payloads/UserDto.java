package com.example.blog_app.payloads;

import jakarta.validation.constraints.*;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.NonNull;
import lombok.Setter;

@NoArgsConstructor
@Getter
@Setter
public class UserDto {
    private int id;
    @NotBlank(message = "Name cannot be Blank")
    @Size(min=4,message = "Username must be min of 4 characters")
    private String name;
    @Email(message = "Email must be valid")
    @NotBlank(message = "Email can not be Blank")
    private String email;
    @NotBlank(message = "About can not be Blank")
    private String about;
    @NotBlank(message = "Password can not be blank")
    @Size(min=4,max = 10,message = "Username must be min of 4 characters and max of 10 chars")

    private String password;

}
