package com.example.studenterp.service;

import com.example.studenterp.entity.Feedback;
import com.example.studenterp.repository.FeedbackRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class FeedbackService {
    @Autowired
    private FeedbackRepository feedbackRepository;

    public Feedback addFeedback(Feedback feedback) {
        return feedbackRepository.save(feedback);
    }

    public List<Feedback> getStudentFeedback(Long studentId) {
        return feedbackRepository.findByStudentId(studentId);
    }

    public List<Feedback> getFeedbackByTeacher(String teacherName) {
        return feedbackRepository.findByTeacherName(teacherName);
    }

    public List<Feedback> getAllFeedback() {
        return feedbackRepository.findAll();
    }
}
