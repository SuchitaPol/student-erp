package com.example.studenterp.repository;

import com.example.studenterp.entity.User;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.Optional;
import java.util.List;

public interface UserRepository extends JpaRepository<User, Long> {
    Optional<User> findByEmail(String email);
    List<User> findByRoleIgnoreCase(String role);
    List<User> findByRoleIgnoreCaseAndClassNameIgnoreCase(String role, String className);
    List<User> findByRoleAndClassNameIgnoreCase(String role, String className);
    List<User> findByRoleAndClassName(String role, String className);
}
