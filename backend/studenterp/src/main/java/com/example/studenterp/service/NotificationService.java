package com.example.studenterp.service;

import com.example.studenterp.entity.Notification;
import com.example.studenterp.repository.NotificationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class NotificationService {
    @Autowired
    private NotificationRepository notificationRepository;

    public Notification addNotification(Notification notification) {
        try {
            if (notification.getDate() == null) {
                notification.setDate(java.time.LocalDate.now());
            }
            System.out.println("Attempting to save notification: " + notification.getTitle());
            return notificationRepository.save(notification);
        } catch (Exception e) {
            System.err.println("Error saving notification: " + e.getMessage());
            e.printStackTrace();
            throw e;
        }
    }

    public List<Notification> getStudentNotifications(Long studentId) {
        return notificationRepository.findByStudentId(studentId);
    }

    public List<Notification> getNotificationsByClass(String className) {
        return notificationRepository.findByClassName(className);
    }

    public List<Notification> getAllNotifications() {
        return notificationRepository.findAllByOrderByDateDesc();
    }
}
