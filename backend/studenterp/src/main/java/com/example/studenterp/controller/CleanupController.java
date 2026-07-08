package com.example.studenterp.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.*;
import org.springframework.http.ResponseEntity;

@RestController
@RequestMapping("/api/admin/cleanup")
public class CleanupController {

    @Autowired
    private JdbcTemplate jdbcTemplate;

    @PostMapping("/reset-student-data")
    public ResponseEntity<String> resetData() {
        try {
            jdbcTemplate.execute("SET FOREIGN_KEY_CHECKS = 0");
            jdbcTemplate.execute("TRUNCATE TABLE attendance");
            jdbcTemplate.execute("TRUNCATE TABLE feedback");
            jdbcTemplate.execute("TRUNCATE TABLE progress");
            jdbcTemplate.execute("TRUNCATE TABLE notifications");
            jdbcTemplate.execute("TRUNCATE TABLE class_schedules");
            jdbcTemplate.execute("TRUNCATE TABLE counseling_notes");
            jdbcTemplate.execute("DELETE FROM users WHERE role NOT IN ('admin', 'counselor')");
            jdbcTemplate.execute("SET FOREIGN_KEY_CHECKS = 1");
            return ResponseEntity.ok("Database reset successful.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error resetting data: " + e.getMessage());
        }
    }

    @PostMapping("/repair-schema")
    public ResponseEntity<String> repairSchema() {
        try {
            jdbcTemplate.execute("SET FOREIGN_KEY_CHECKS = 0");
            
            // Drop and recreate notifications with correct columns
            jdbcTemplate.execute("DROP TABLE IF EXISTS notifications");
            jdbcTemplate.execute("CREATE TABLE notifications (" +
                "id BIGINT AUTO_INCREMENT PRIMARY KEY, " +
                "student_id BIGINT, " +
                "class_name VARCHAR(100), " +
                "title VARCHAR(255), " +
                "message TEXT, " +
                "type VARCHAR(50), " +
                "date DATE)");

            // Drop and recreate class_schedules just in case
            jdbcTemplate.execute("DROP TABLE IF EXISTS class_schedules");
            jdbcTemplate.execute("CREATE TABLE class_schedules (" +
                "id BIGINT AUTO_INCREMENT PRIMARY KEY, " +
                "teacher_name VARCHAR(255), " +
                "teacher_email VARCHAR(255), " +
                "subject VARCHAR(255), " +
                "class_name VARCHAR(100), " +
                "timing VARCHAR(255), " +
                "target_students VARCHAR(255), " +
                "submission_date DATETIME)");

            jdbcTemplate.execute("SET FOREIGN_KEY_CHECKS = 1");
            return ResponseEntity.ok("Schema repair successful. Notifications and Schedules tables recreated.");
        } catch (Exception e) {
            return ResponseEntity.status(500).body("Error repairing schema: " + e.getMessage());
        }
    }
}
