package com.example.studenterp.service;

import com.example.studenterp.entity.Progress;
import com.example.studenterp.repository.ProgressRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import java.util.List;

@Service
public class ProgressService {
    @Autowired
    private ProgressRepository progressRepository;

    public Progress addProgress(Progress progress) {
        return progressRepository.save(progress);
    }

    public List<Progress> getStudentProgress(Long studentId) {
        return progressRepository.findByStudentId(studentId);
    }
}
