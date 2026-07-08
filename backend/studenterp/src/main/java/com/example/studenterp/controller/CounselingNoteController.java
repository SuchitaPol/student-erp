package com.example.studenterp.controller;

import com.example.studenterp.entity.CounselingNote;
import com.example.studenterp.service.CounselingNoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/counseling-notes")
public class CounselingNoteController {

    @Autowired
    private CounselingNoteService service;

    @GetMapping
    public ResponseEntity<List<CounselingNote>> getAllNotes() {
        return ResponseEntity.ok(service.getAllNotes());
    }

    @PostMapping
    public ResponseEntity<CounselingNote> addNote(@RequestBody CounselingNote note) {
        return ResponseEntity.ok(service.addNote(note));
    }

    @PutMapping("/{id}")
    public ResponseEntity<CounselingNote> updateNote(@PathVariable Long id, @RequestBody CounselingNote note) {
        CounselingNote updated = service.updateNote(id, note);
        return updated != null ? ResponseEntity.ok(updated) : ResponseEntity.notFound().build();
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteNote(@PathVariable Long id) {
        service.deleteNote(id);
        return ResponseEntity.ok().build();
    }
}
