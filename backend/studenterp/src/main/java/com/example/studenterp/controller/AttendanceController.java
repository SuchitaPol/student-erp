package com.example.studenterp.controller;

import com.example.studenterp.entity.Attendance;
import com.example.studenterp.service.AttendanceService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/attendance")
public class AttendanceController {
    @Autowired
    private AttendanceService attendanceService;

    @PostMapping("/mark")
    public ResponseEntity<Attendance> markAttendance(@RequestBody Attendance attendance) {
        return ResponseEntity.ok(attendanceService.markAttendance(attendance));
    }

    @PostMapping("/mark-bulk")
    public ResponseEntity<List<Attendance>> markBulkAttendance(@RequestBody List<Attendance> attendanceList) {
        return ResponseEntity.ok(attendanceService.markBulkAttendance(attendanceList));
    }

    @GetMapping("/stats/{studentId}")
    public ResponseEntity<Double> getAttendanceStats(@PathVariable Long studentId) {
        return ResponseEntity.ok(attendanceService.calculateAttendancePercentage(studentId));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Attendance>> getAllAttendance() {
        return ResponseEntity.ok(attendanceService.getAllAttendance());
    }

    @GetMapping("/check-today/{studentId}")
    public ResponseEntity<Boolean> checkTodayAttendance(@PathVariable Long studentId) {
        java.time.LocalDate today = java.time.LocalDate.now();
        boolean exists = attendanceService.getStudentAttendance(studentId).stream()
                .anyMatch(a -> a.getDate().equals(today));
        return ResponseEntity.ok(exists);
    }

    @GetMapping("/student/{id}")
    public ResponseEntity<List<Attendance>> getStudentAttendance(@PathVariable Long id) {
        return ResponseEntity.ok(attendanceService.getStudentAttendance(id));
    }

    @GetMapping("/filter")
    public ResponseEntity<List<Attendance>> getAttendanceByDateAndClass(
            @RequestParam String date,
            @RequestParam String className) {
        java.time.LocalDate localDate = java.time.LocalDate.parse(date);
        return ResponseEntity.ok(attendanceService.getAttendanceByDateAndClass(localDate, className));
    }

}
