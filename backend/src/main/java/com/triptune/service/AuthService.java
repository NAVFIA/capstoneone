package com.triptune.service;

import com.triptune.dto.LoginRequest;
import com.triptune.dto.SignupRequest;
import com.triptune.entity.User;
import com.triptune.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.HashMap;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Transactional
    public Map<String, Object> signup(SignupRequest request) {
        // Check if email already exists
        if (userRepository.existsByEmail(request.getEmail())) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("message", "User already exists with email: " + request.getEmail());
            return errorResponse;
        }

        // Create and save new user
        User user = new User();
        user.setName(request.getName());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));

        userRepository.save(user);

        // Return success message
        Map<String, Object> response = new HashMap<>();
        response.put("message", "User registered successfully");
        return response;
    }

    public Map<String, Object> login(LoginRequest request) {
        // Find user by email
        User user = userRepository.findByEmail(request.getEmail()).orElse(null);

        if (user == null) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("message", "User not found with email: " + request.getEmail());
            return errorResponse;
        }

        // Check password match
        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            Map<String, Object> errorResponse = new HashMap<>();
            errorResponse.put("message", "Invalid password");
            return errorResponse;
        }

        // Return success message
        Map<String, Object> response = new HashMap<>();
        response.put("message", "Login successful");
        return response;
    }
}