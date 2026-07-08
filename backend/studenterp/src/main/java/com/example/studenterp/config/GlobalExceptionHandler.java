package com.example.studenterp.config;

import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ControllerAdvice;
import org.springframework.web.bind.annotation.ExceptionHandler;

import java.util.HashMap;
import java.util.Map;

@ControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(DataIntegrityViolationException.class)
    public ResponseEntity<?> handleDataIntegrityViolation(DataIntegrityViolationException e) {
        System.err.println("Data Integrity Error: " + e.getMessage());
        Map<String, String> error = new HashMap<>();
        if (e.getMessage().contains("Duplicate entry") || e.getMessage().contains("UK6dotkott2kjsp8vw4d0m25fb7")) {
            error.put("error", "Email already registered. Please use a different email or login.");
        } else {
            error.put("error", "Database error: " + e.getMostSpecificCause().getMessage());
        }
        return ResponseEntity.status(400).body(error);
    }

    @ExceptionHandler(Exception.class)
    public ResponseEntity<?> handleGeneralException(Exception e) {
        System.err.println("General Error: " + e.getMessage());
        e.printStackTrace();
        Map<String, String> error = new HashMap<>();
        error.put("error", e.getMessage());
        return ResponseEntity.status(400).body(error);
    }
}
