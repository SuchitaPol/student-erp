package com.example.studenterp.service;

import com.example.studenterp.entity.User;
import com.example.studenterp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class StudentService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> getAllStudents() {
        return userRepository.findByRoleIgnoreCase("student");
    }

    public List<User> getStudentsByClass(String className) {
        return userRepository.findByRoleIgnoreCaseAndClassNameIgnoreCase("student", className);
    }

    public User addStudent(User student) throws Exception {
        if (student.getEmail() != null) {
            student.setEmail(student.getEmail().trim());
        }
        
        Optional<User> existing = userRepository.findByEmail(student.getEmail());
        if (existing.isPresent()) {
            User u = existing.get();
            if (!"student".equalsIgnoreCase(u.getRole())) {
                throw new Exception("Email is registered with a different role.");
            }
            // Update existing student's class and status
            u.setClassName(student.getClassName());
            u.setStatus("Active");
            return userRepository.save(u);
        }

        student.setRole("student");
        // Ensure a password exists
        if (student.getPassword() == null || student.getPassword().isEmpty()) {
            student.setPassword(passwordEncoder.encode("student123"));
        } else {
            student.setPassword(passwordEncoder.encode(student.getPassword()));
        }
        return userRepository.save(student);
    }

    public User updateStudent(Long id, User studentDetails) {
        Optional<User> studentOptional = userRepository.findById(id);
        if (studentOptional.isPresent()) {
            User student = studentOptional.get();
            student.setName(studentDetails.getName());
            student.setEmail(studentDetails.getEmail());
            student.setClassName(studentDetails.getClassName());
            student.setStatus(studentDetails.getStatus());
            // Only update password if provided
            if (studentDetails.getPassword() != null && !studentDetails.getPassword().isEmpty()) {
                student.setPassword(passwordEncoder.encode(studentDetails.getPassword()));
            }
            return userRepository.save(student);
        }
        return null;
    }

    public void deleteStudent(Long id) {
        userRepository.deleteById(id);
    }
}
