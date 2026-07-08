package com.example.studenterp.service;

import com.example.studenterp.entity.ClassRoom;
import com.example.studenterp.entity.User;
import com.example.studenterp.repository.ClassRoomRepository;
import com.example.studenterp.repository.UserRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class ClassRoomService {

    @Autowired
    private ClassRoomRepository classRoomRepository;

    @Autowired
    private UserRepository userRepository;

    public List<ClassRoom> getAllClasses() {
        return classRoomRepository.findAll();
    }

    public ClassRoom addClass(ClassRoom classRoom) {
        return classRoomRepository.save(classRoom);
    }

    public ClassRoom updateClass(Long id, ClassRoom classDetails) {
        Optional<ClassRoom> classOptional = classRoomRepository.findById(id);
        if (classOptional.isPresent()) {
            ClassRoom classRoom = classOptional.get();
            classRoom.setName(classDetails.getName());
            classRoom.setDescription(classDetails.getDescription());
            if (classDetails.getTeacher() != null) {
                classRoom.setTeacher(classDetails.getTeacher());
            }
            return classRoomRepository.save(classRoom);
        }
        return null;
    }

    public void deleteClass(Long id) {
        classRoomRepository.deleteById(id);
    }

    public ClassRoom assignTeacher(Long classId, Long teacherId) {
        Optional<ClassRoom> classOptional = classRoomRepository.findById(classId);
        Optional<User> teacherOptional = userRepository.findById(teacherId);
        
        if (classOptional.isPresent() && teacherOptional.isPresent()) {
            ClassRoom classRoom = classOptional.get();
            User teacher = teacherOptional.get();
            if ("teacher".equalsIgnoreCase(teacher.getRole())) {
                // Update ClassRoom entity
                classRoom.setTeacher(teacher);
                
                // CRITICAL SYNC: Also update teacher's profile with the assigned class name
                // This ensures the teacher sees the correct students in their portal
                teacher.setClassName(classRoom.getName());
                userRepository.save(teacher);
                
                return classRoomRepository.save(classRoom);
            }
        }
        return null;
    }
}
