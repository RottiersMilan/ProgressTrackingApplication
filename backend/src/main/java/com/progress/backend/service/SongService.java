package com.progress.backend.service;

import java.util.List;

import org.springframework.stereotype.Service;

import com.progress.backend.dto.SongRequestDTO;
import com.progress.backend.dto.SongResponseDTO;
import com.progress.backend.entity.Song;
import com.progress.backend.repository.AcousticTodoRepository;
import com.progress.backend.repository.ElectricTodoRepository;
import com.progress.backend.repository.SongRepository;

@Service
public class SongService {

    private final SongRepository songRepository;
    private final AcousticTodoRepository acousticTodoRepository;
    private final ElectricTodoRepository electricTodoRepository;

    public SongService(
        SongRepository songRepository,
        AcousticTodoRepository acousticTodoRepository,
        ElectricTodoRepository electricTodoRepository
    ) {
        this.songRepository = songRepository;
        this.acousticTodoRepository = acousticTodoRepository;
        this.electricTodoRepository = electricTodoRepository;
    }

    private SongResponseDTO convertToDTO(Song song) {

        Long acousticTodoId = acousticTodoRepository
            .findBySongId(song.getId())
            .stream()
            .findFirst()
            .map(todo -> todo.getId())
            .orElse(null);

        Long electricTodoId = electricTodoRepository
                .findBySongId(song.getId())
                .stream()
                .findFirst()
                .map(todo -> todo.getId())
                .orElse(null);

        return new SongResponseDTO(
                song.getId(),
                song.getTitle(),
                song.getArtist(),
                song.getHasAcoustic(),
                song.getHasElectric(),
                acousticTodoId,
                electricTodoId);
    }

    public List<SongResponseDTO> getAllSongs() {
        return songRepository.findAll()
                .stream()
                .map(this::convertToDTO)
                .toList();
    }

    public List<SongResponseDTO> getSongByTitle(String title) {
        return songRepository.findByTitleContainingIgnoreCase(title)
            .stream()
            .map(this::convertToDTO)
            .toList();
    }

    public SongResponseDTO createSong(SongRequestDTO dto) {

        Song song = new Song(
            dto.getTitle(),
            dto.getArtist(),
            dto.getHasAcoustic(),
            dto.getHasElectric()
        );

        Song savedSong = songRepository.save(song);

        return convertToDTO(savedSong);
    }

    public void deleteSong(Long id) {
        songRepository.deleteById(id);
    }
}