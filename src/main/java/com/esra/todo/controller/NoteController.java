package com.esra.todo.controller;

import com.esra.todo.model.Note;
import com.esra.todo.service.NoteService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@CrossOrigin(origins = "http://localhost:8080")
public class NoteController {

    @Autowired
    NoteService service;

    @GetMapping("/notes")
    public List<Note> getNotes() {
        return service.getNotes();
    }

    @GetMapping("/notes/{noteId}")
    public Note getNoteById(@PathVariable int noteId) {
        return service.getNoteById(noteId);
    }

    @PostMapping("/notes")
    public void addNote(@RequestBody Note note) {
        service.addNote(note);
    }

    @PutMapping("/notes")
    public void updateNote(@RequestBody Note note) {
        service.updateNote(note);
    }

    @DeleteMapping("/notes/{noteId}")
    public void deleteNote(@PathVariable int noteId) {
        service.deleteNote(noteId);
    }

}
