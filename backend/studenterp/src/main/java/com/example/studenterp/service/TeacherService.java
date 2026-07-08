package com.example.studenterp.service;

import com.example.studenterp.entity.User;
import com.example.studenterp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class TeacherService {

    @Autowired
    private UserRepository userRepository;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public List<User> getAllTeachers() {
        return userRepository.findByRoleIgnoreCase("teacher");
    }

    public User addTeacher(User teacher) throws Exception {
        if (teacher.getEmail() != null) {
            teacher.setEmail(teacher.getEmail().trim());
        }
        if (userRepository.findByEmail(teacher.getEmail()).isPresent()) {
            throw new Exception("Email already registered.");
        }
        teacher.setRole("teacher");
        teacher.setPassword(passwordEncoder.encode(teacher.getPassword()));
        return userRepository.save(teacher);
    }

    public User updateTeacher(Long id, User teacherDetails) {
        Optional<User> teacherOptional = userRepository.findById(id);
        if (teacherOptional.isPresent()) {
            User teacher = teacherOptional.get();
            teacher.setName(teacherDetails.getName());
            teacher.setEmail(teacherDetails.getEmail());
            teacher.setSubject(teacherDetails.getSubject());
            teacher.setClassName(teacherDetails.getClassName());
            teacher.setStatus(teacherDetails.getStatus());
            // Only update password if provided
            if (teacherDetails.getPassword() != null && !teacherDetails.getPassword().isEmpty()) {
                teacher.setPassword(passwordEncoder.encode(teacherDetails.getPassword()));
            }
            return userRepository.save(teacher);
        }
        return null;
    }

    public void deleteTeacher(Long id) {
        userRepository.deleteById(id);
    }
}
