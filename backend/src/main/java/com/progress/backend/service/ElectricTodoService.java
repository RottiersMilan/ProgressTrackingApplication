
package com.progress.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.progress.backend.dto.TodoElectricRequestDTO;
import com.progress.backend.dto.TodoElectricResponseDTO;
import com.progress.backend.entity.ElectricTodo;
import com.progress.backend.entity.Song;
import com.progress.backend.repository.ElectricTodoRepository;
import com.progress.backend.repository.SongRepository;

import jakarta.transaction.Transactional;

@Service
public class ElectricTodoService {

    private final ElectricTodoRepository electricTodoRepository;
    private final SongRepository songRepository;

    public ElectricTodoService(
            ElectricTodoRepository electricTodoRepository,
            SongRepository songRepository) {

        this.electricTodoRepository = electricTodoRepository;
        this.songRepository = songRepository;
    }

    private TodoElectricResponseDTO convertToDTO(ElectricTodo todo) {

        Song song = todo.getSong();

        return new TodoElectricResponseDTO(
            todo.getId(),
            song.getId(),
            song.getTitle(),
            song.getArtist(),
            todo.getLink()
        );
    }

    public List<TodoElectricResponseDTO> getAllTodos() {

        return electricTodoRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    @Transactional
    public TodoElectricResponseDTO createTodo(TodoElectricRequestDTO dto) {

        Song song = songRepository.findById(dto.getSongId())
                .orElseThrow(() -> new RuntimeException("Song not found"));

        song.setHasElectric(true);

        ElectricTodo todo = new ElectricTodo(song, dto.getLink());

        ElectricTodo savedTodo = electricTodoRepository.save(todo);

        return convertToDTO(savedTodo);
    }

    @Transactional
    public void deleteTodo(Long id) {

        ElectricTodo todo = electricTodoRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Electric todo not found"));

        Song song = todo.getSong();

        song.setHasElectric(false);

        electricTodoRepository.delete(todo);
    }
}
