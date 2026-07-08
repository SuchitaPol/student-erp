package com.example.studenterp.repository;

import com.example.studenterp.entity.CounselingNote;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface CounselingNoteRepository extends JpaRepository<CounselingNote, Long> {
    List<CounselingNote> findAllByOrderByDateDesc();
}
