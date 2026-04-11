package com.example.blog_app.controller;

import com.example.blog_app.entity.User;
import com.example.blog_app.exceptions.ResourceNotFoundExcetion;
import com.example.blog_app.payloads.JwtRequest;
import com.example.blog_app.payloads.JwtResponse;
import com.example.blog_app.payloads.UserDto;
import com.example.blog_app.repository.UserRepo;
import com.example.blog_app.security.JwtUtil;
import com.example.blog_app.service.UserService;
import jakarta.validation.Valid;
import org.modelmapper.ModelMapper;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.AuthenticationManager;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authentication.UsernamePasswordAuthenticationToken;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.security.core.userdetails.UserDetailsService;
import org.springframework.web.bind.annotation.*;



@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthenticationManager authenticationManager;

    @Autowired
    private JwtUtil jwtUtil;

    @Autowired
    private UserDetailsService userDetailsService;

    @Autowired
    private UserService userService;

    @Autowired
    private UserRepo userRepo;

    @Autowired
    private ModelMapper modelMapper;

    @PostMapping("/login")
    public ResponseEntity<JwtResponse> login(@RequestBody JwtRequest request) {
        try {
            authenticationManager.authenticate(
                    new UsernamePasswordAuthenticationToken(request.getEmail(), request.getPassword())
            );
        } catch (BadCredentialsException e) {
            return ResponseEntity.status(HttpStatus.UNAUTHORIZED)
                    .body(null);
        }

        final UserDetails userDetails = userDetailsService.loadUserByUsername(request.getEmail());
        final String token = jwtUtil.generateToken(userDetails);

        User user = userRepo.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundExcetion("User", "email", 0));
        UserDto userDto = modelMapper.map(user, UserDto.class);
        userDto.setPassword(null); // never return password

        return ResponseEntity.ok(new JwtResponse(token, userDto));
    }

    @PostMapping("/register")
    public ResponseEntity<JwtResponse> register(@Valid @RequestBody UserDto userDto) {
        // Check if email already exists
        if (userRepo.findByEmail(userDto.getEmail()).isPresent()) {
            return ResponseEntity.status(HttpStatus.CONFLICT).body(null);
        }

        UserDto created = userService.createUser(userDto);

        // Auto-login after register
        final UserDetails userDetails = userDetailsService.loadUserByUsername(userDto.getEmail());
        final String token = jwtUtil.generateToken(userDetails);
        created.setPassword(null);

        return new ResponseEntity<>(new JwtResponse(token, created), HttpStatus.CREATED);
    }

    @GetMapping("/me")
    public ResponseEntity<UserDto> getCurrentUser(
            org.springframework.security.core.Authentication authentication) {
        String email = authentication.getName();
        User user = userRepo.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundExcetion("User", "email", 0));
        UserDto dto = modelMapper.map(user, UserDto.class);
        dto.setPassword(null);
        return ResponseEntity.ok(dto);
    }
}
