package com.example.studenterp.controller;

import com.example.studenterp.entity.Feedback;
import com.example.studenterp.service.FeedbackService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/feedback")
public class FeedbackController {
    @Autowired
    private FeedbackService feedbackService;

    @PostMapping("/add")
    public ResponseEntity<Feedback> addFeedback(@RequestBody Feedback feedback) {
        return ResponseEntity.ok(feedbackService.addFeedback(feedback));
    }

    @GetMapping("/student/{id}")
    public ResponseEntity<List<Feedback>> getStudentFeedback(@PathVariable Long id) {
        return ResponseEntity.ok(feedbackService.getStudentFeedback(id));
    }

    @GetMapping("/teacher/{name}")
    public ResponseEntity<List<Feedback>> getTeacherFeedback(@PathVariable String name) {
        return ResponseEntity.ok(feedbackService.getFeedbackByTeacher(name));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Feedback>> getAllFeedback() {
        return ResponseEntity.ok(feedbackService.getAllFeedback());
    }
}
