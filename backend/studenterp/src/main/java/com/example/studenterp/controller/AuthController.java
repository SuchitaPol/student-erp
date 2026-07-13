package com.example.studenterp.controller;

import com.example.studenterp.entity.User;
import com.example.studenterp.service.AuthService;
import com.example.studenterp.config.JwtUtil;
import com.example.studenterp.dto.LoginResponse;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    @Autowired
    private AuthService authService;

    @Autowired
    private JwtUtil jwtUtil;

    @PostMapping("/register")
    public ResponseEntity<?> register(@RequestBody User user) throws Exception {
        return ResponseEntity.ok(authService.register(user));
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(@RequestBody User loginRequest) throws Exception {
        User user = authService.login(loginRequest.getEmail(), loginRequest.getPassword());
        
        String rawRole = user.getRole();
        String role = rawRole != null ? rawRole.toUpperCase() : "";
        if ("COUNSELOR".equals(role)) {
            role = "COUNSELLOR";
        }
        
        String token = jwtUtil.generateToken(user.getId(), user.getName(), user.getEmail(), role);
        
        LoginResponse response = new LoginResponse(token, role, user.getName(), user.getEmail());
        return ResponseEntity.ok(response);
    }
}
