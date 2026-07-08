package com.example.studenterp.service;

import com.example.studenterp.entity.Attendance;
import com.example.studenterp.repository.AttendanceRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;
import java.util.Optional;

@Service
public class AttendanceService {
    @Autowired
    private AttendanceRepository attendanceRepository;

    public Attendance markAttendance(Attendance attendance) {
        if (attendance.getDate() == null) {
            attendance.setDate(java.time.LocalDate.now());
        }
        if (attendanceRepository.findByStudentIdAndDate(attendance.getStudentId(), attendance.getDate()).isPresent()) {
            throw new RuntimeException("Attendance already marked for this student on " + attendance.getDate());
        }
        return attendanceRepository.save(attendance);
    }

    public List<Attendance> markBulkAttendance(List<Attendance> attendanceList) {
        for (Attendance attendance : attendanceList) {
            if (attendance.getDate() == null) {
                attendance.setDate(java.time.LocalDate.now());
            }
            Optional<Attendance> existing = attendanceRepository.findByStudentIdAndDate(attendance.getStudentId(), attendance.getDate());
            if (existing.isPresent()) {
                // UPDATE if already exists
                Attendance current = existing.get();
                current.setStatus(attendance.getStatus());
                current.setStudentName(attendance.getStudentName());
                current.setClassName(attendance.getClassName());
                current.setTeacherId(attendance.getTeacherId());
                attendanceRepository.save(current);
            } else {
                // SAVE new if doesn't exist
                attendanceRepository.save(attendance);
            }
        }
        return attendanceList;
    }

    public List<Attendance> getAttendanceByDateAndClass(java.time.LocalDate date, String className) {
        return attendanceRepository.findByDateAndClassName(date, className);
    }


    public List<Attendance> getStudentAttendance(Long studentId) {
        return attendanceRepository.findByStudentId(studentId);
    }

    public double calculateAttendancePercentage(Long studentId) {
        List<Attendance> records = attendanceRepository.findByStudentId(studentId);
        if (records.isEmpty()) return 0.0;
        
        long presentDays = records.stream()
                .filter(a -> "Present".equalsIgnoreCase(a.getStatus()))
                .count();
        
        return (double) presentDays / records.size() * 100;
    }

    public List<Attendance> getAllAttendance() {
        return attendanceRepository.findAllByOrderByDateDesc();
    }
}
