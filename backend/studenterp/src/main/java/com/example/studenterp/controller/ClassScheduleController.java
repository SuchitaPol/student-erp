package com.example.studenterp.controller;

import com.example.studenterp.entity.ClassSchedule;
import com.example.studenterp.service.ClassScheduleService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/schedules")
public class ClassScheduleController {
    @Autowired
    private ClassScheduleService service;

    @PostMapping("/submit")
    public ResponseEntity<ClassSchedule> submitSchedule(@RequestBody ClassSchedule schedule) {
        return ResponseEntity.ok(service.submitSchedule(schedule));
    }

    @GetMapping("/all")
    public ResponseEntity<List<ClassSchedule>> getAllSchedules() {
        return ResponseEntity.ok(service.getAllSchedules());
    }

    @GetMapping("/teacher/{email}")
    public ResponseEntity<List<ClassSchedule>> getTeacherSchedules(@PathVariable String email) {
        return ResponseEntity.ok(service.getTeacherSchedules(email));
    }
}
