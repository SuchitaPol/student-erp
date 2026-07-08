package com.example.studenterp.controller;

import com.example.studenterp.entity.Notification;
import com.example.studenterp.service.NotificationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.List;

@RestController
@RequestMapping("/api/notifications")
public class NotificationController {
    @Autowired
    private NotificationService notificationService;

    @GetMapping("/test")
    public ResponseEntity<String> test() {
        return ResponseEntity.ok("Notification Controller is active");
    }

    @PostMapping("/add")
    public ResponseEntity<Notification> addNotification(@RequestBody Notification notification) {
        return ResponseEntity.ok(notificationService.addNotification(notification));
    }

    @GetMapping("/student/{id}")
    public ResponseEntity<List<Notification>> getStudentNotifications(@PathVariable Long id) {
        return ResponseEntity.ok(notificationService.getStudentNotifications(id));
    }

    @GetMapping("/class/{className}")
    public ResponseEntity<List<Notification>> getNotificationsByClass(@PathVariable String className) {
        return ResponseEntity.ok(notificationService.getNotificationsByClass(className));
    }

    @GetMapping("/all")
    public ResponseEntity<List<Notification>> getAllNotifications() {
        return ResponseEntity.ok(notificationService.getAllNotifications());
    }
}
