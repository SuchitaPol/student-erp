package com.example.studenterp.controller;

import com.example.studenterp.entity.Progress;
import com.example.studenterp.service.ProgressService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/progress")
public class ProgressController {
    @Autowired
    private ProgressService progressService;

    @PostMapping("/add")
    public ResponseEntity<Progress> addProgress(@RequestBody Progress progress) {
        return ResponseEntity.ok(progressService.addProgress(progress));
    }

    @GetMapping("/student/{id}")
    public ResponseEntity<List<Progress>> getStudentProgress(@PathVariable Long id) {
        return ResponseEntity.ok(progressService.getStudentProgress(id));
    }
}
