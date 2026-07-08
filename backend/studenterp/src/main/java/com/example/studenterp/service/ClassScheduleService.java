package com.example.studenterp.service;

import com.example.studenterp.entity.ClassSchedule;
import com.example.studenterp.repository.ClassScheduleRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;

@Service
public class ClassScheduleService {
    @Autowired
    private ClassScheduleRepository repository;

    public ClassSchedule submitSchedule(ClassSchedule schedule) {
        if (schedule.getSubmissionDate() == null) {
            schedule.setSubmissionDate(LocalDateTime.now());
        }
        return repository.save(schedule);
    }

    public List<ClassSchedule> getAllSchedules() {
        return repository.findAllByOrderBySubmissionDateDesc();
    }

    public List<ClassSchedule> getTeacherSchedules(String email) {
        return repository.findByTeacherEmailOrderBySubmissionDateDesc(email);
    }
}
