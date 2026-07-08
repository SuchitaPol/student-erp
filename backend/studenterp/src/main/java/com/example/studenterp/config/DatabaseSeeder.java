package com.example.studenterp.config;

import com.example.studenterp.entity.User;
import com.example.studenterp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    @Value("${admin.email:admin@erp.com}")
    private String adminEmail;

    @Value("${admin.password:admin12345}")
    private String adminPassword;

    @Override
    public void run(String... args) throws Exception {
        if (userRepository.findByEmail(adminEmail).isEmpty()) {
            User admin = new User();
            admin.setName("System Administrator");
            admin.setEmail(adminEmail);
            // Hash the password for database storage
            admin.setPassword(passwordEncoder.encode(adminPassword));
            admin.setRole("admin");
            admin.setStatus("Active");
            userRepository.save(admin);
            System.out.println("Default admin user seeded in database: " + adminEmail);
        } else {
            System.out.println("Default admin user already exists in database: " + adminEmail);
        }
    }
}
