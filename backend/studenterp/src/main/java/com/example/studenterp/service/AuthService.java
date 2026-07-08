package com.example.studenterp.service;

import com.example.studenterp.entity.User;
import com.example.studenterp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import java.util.Optional;
import java.util.Map;

@Service
public class AuthService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${admin.email:admin@erp.com}")
    private String adminEmail;

    @Value("${admin.password:admin12345}")
    private String adminPassword;

    // Fixed credentials constants
    private static final String COUNSELOR_EMAIL = "counselor@gmail.com";
    private static final String COUNSELOR_PASS = "counselor123";

    public User register(User user) throws Exception {
        if (user.getEmail() != null) {
            user.setEmail(user.getEmail().trim());
        }
        if (userRepository.findByEmail(user.getEmail()).isPresent()) {
            throw new Exception("Email already registered. Please use a different email or login.");
        }
        // Encrypt password before saving to DB
        user.setPassword(passwordEncoder.encode(user.getPassword()));
        return userRepository.save(user);
    }

    public User login(String email, String password) throws Exception {
        if (email == null || password == null) {
            throw new Exception("Email and password are required.");
        }

        String cleanEmail = email.trim().toLowerCase();
        System.out.println("Login attempt for: " + cleanEmail);

        // 1. Check for Fixed Admin Credentials
        if (adminEmail.equalsIgnoreCase(cleanEmail) || "admin".equalsIgnoreCase(cleanEmail)) {
            if (adminPassword.equals(password)) {
                User admin = new User();
                admin.setId(-1L);
                admin.setName("System Administrator");
                admin.setEmail(adminEmail);
                admin.setRole("admin");
                return admin;
            } else {
                throw new Exception("Invalid password for Administrator.");
            }
        }

        // 2. Check for Fixed Counselor Credentials
        if (COUNSELOR_EMAIL.equalsIgnoreCase(cleanEmail) || "counselor".equalsIgnoreCase(cleanEmail)) {
            if (COUNSELOR_PASS.equals(password)) {
                User counselor = new User();
                counselor.setId(-2L);
                counselor.setName("Head Counselor");
                counselor.setEmail(COUNSELOR_EMAIL);
                counselor.setRole("counselor");
                return counselor;
            } else {
                throw new Exception("Invalid password for Counselor.");
            }
        }

        // 3. Regular Database Login for all other roles (Student, Teacher, etc.)
        Optional<User> userOptional = userRepository.findByEmail(cleanEmail);
        
        if (userOptional.isEmpty()) {
            throw new Exception("User not registered. Please register first.");
        }
        
        User user = userOptional.get();
        
        if (!passwordEncoder.matches(password, user.getPassword())) {
            throw new Exception("Invalid email or password.");
        }
        
        return user;
    }
}
