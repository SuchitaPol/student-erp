package com.example.studenterp.repository;

import com.example.studenterp.entity.ClassSchedule;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface ClassScheduleRepository extends JpaRepository<ClassSchedule, Long> {
    List<ClassSchedule> findAllByOrderBySubmissionDateDesc();
    List<ClassSchedule> findByTeacherEmailOrderBySubmissionDateDesc(String email);
}
