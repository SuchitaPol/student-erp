package com.example.studenterp.service;

import com.example.studenterp.entity.CounselingNote;
import com.example.studenterp.repository.CounselingNoteRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
public class CounselingNoteService {

    @Autowired
    private CounselingNoteRepository repository;

    public List<CounselingNote> getAllNotes() {
        return repository.findAllByOrderByDateDesc();
    }

    public CounselingNote addNote(CounselingNote note) {
        if (note.getDate() == null) {
            note.setDate(LocalDateTime.now());
        }
        return repository.save(note);
    }

    public CounselingNote updateNote(Long id, CounselingNote details) {
        Optional<CounselingNote> optional = repository.findById(id);
        if (optional.isPresent()) {
            CounselingNote note = optional.get();
            note.setTitle(details.getTitle());
            note.setDescription(details.getDescription());
            note.setStudentName(details.getStudentName());
            note.setStudentId(details.getStudentId());
            // Counselor name usually stays the same or can be updated
            note.setCounselorName(details.getCounselorName());
            return repository.save(note);
        }
        return null;
    }

    public void deleteNote(Long id) {
        repository.deleteById(id);
    }
}
