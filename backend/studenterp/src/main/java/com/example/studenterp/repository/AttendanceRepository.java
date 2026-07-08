package com.example.studenterp.repository;

import com.example.studenterp.entity.Attendance;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

import java.time.LocalDate;
import java.util.Optional;

public interface AttendanceRepository extends JpaRepository<Attendance, Long> {
    List<Attendance> findByStudentId(Long studentId);
    Optional<Attendance> findByStudentIdAndDate(Long studentId, LocalDate date);
    List<Attendance> findAllByOrderByDateDesc();
    List<Attendance> findByDateAndClassName(LocalDate date, String className);

}
