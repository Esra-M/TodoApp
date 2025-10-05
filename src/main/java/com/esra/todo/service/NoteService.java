package com.esra.todo.service;

import com.esra.todo.model.Note;
import com.esra.todo.repository.NoteRepo;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class NoteService {

    @Autowired
    NoteRepo noteRepo;

    public List<Note> getNotes() {
        return noteRepo.findAll();
    }

    public Note getNoteById(int noteId) {
        return noteRepo.findById(noteId).orElse(new Note());
    }

    public void addNote(Note note) {
        noteRepo.save(note);
    }

    public void updateNote(Note note) {
        noteRepo.save(note);
    }

    public void deleteNote(int noteId) {
        noteRepo.deleteById(noteId);
    }

}
