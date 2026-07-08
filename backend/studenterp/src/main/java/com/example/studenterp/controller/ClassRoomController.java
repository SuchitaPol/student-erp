package com.example.studenterp.controller;

import com.example.studenterp.entity.ClassRoom;
import com.example.studenterp.service.ClassRoomService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/classes")
public class ClassRoomController {

    @Autowired
    private ClassRoomService classRoomService;

    @GetMapping
    public ResponseEntity<List<ClassRoom>> getAllClasses() {
        return ResponseEntity.ok(classRoomService.getAllClasses());
    }

    @PostMapping
    public ResponseEntity<ClassRoom> addClass(@RequestBody ClassRoom classRoom) {
        return ResponseEntity.ok(classRoomService.addClass(classRoom));
    }

    @PutMapping("/{id}")
    public ResponseEntity<ClassRoom> updateClass(@PathVariable Long id, @RequestBody ClassRoom classRoom) {
        ClassRoom updatedClass = classRoomService.updateClass(id, classRoom);
        if (updatedClass != null) {
            return ResponseEntity.ok(updatedClass);
        }
        return ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteClass(@PathVariable Long id) {
        classRoomService.deleteClass(id);
        return ResponseEntity.ok().build();
    }

    @PostMapping("/{classId}/assign-teacher/{teacherId}")
    public ResponseEntity<ClassRoom> assignTeacher(@PathVariable Long classId, @PathVariable Long teacherId) {
        ClassRoom updatedClass = classRoomService.assignTeacher(classId, teacherId);
        if (updatedClass != null) {
            return ResponseEntity.ok(updatedClass);
        }
        return ResponseEntity.badRequest().build();
    }
}
