package com.progress.backend.dto;

public class SongResponseDTO {

    private Long id;
    private String title;
    private String artist;

    private boolean hasAcoustic;
    private boolean hasElectric;

    private Long acousticTodoId;
    private Long electricTodoId;

    public SongResponseDTO(
        Long id,
        String title,
        String artist,
        boolean hasAcoustic,
        boolean hasElectric,
        Long acousticTodoId,
        Long electricTodoId
    ) {
        this.id = id;
        this.title = title;
        this.artist = artist;
        this.hasAcoustic = hasAcoustic;
        this.hasElectric = hasElectric;
        this.acousticTodoId = acousticTodoId;
        this.electricTodoId = electricTodoId;
    }

    // Getters

    public Long getId() {
        return id;
    }

    public String getTitle() {
        return title;
    }

    public String getArtist() {
        return artist;
    }

    public boolean isHasAcoustic() {
        return hasAcoustic;
    }

    public boolean isHasElectric() {
        return hasElectric;
    }

    public Long getAcousticTodoId() {
        return acousticTodoId;
    }

    public Long getElectricTodoId() {
        return electricTodoId;
    }

    // Setters

    public void setId(Long id) {
        this.id = id;
    }

    public void setTitle(String title) {
        this.title = title;
    }

    public void setArtist(String artist) {
        this.artist = artist;
    }

    public void setHasAcoustic(boolean hasAcoustic) {
        this.hasAcoustic = hasAcoustic;
    }

    public void setHasElectric(boolean hasElectric) {
        this.hasElectric = hasElectric;
    }

    public void setAcousticTodoId(Long acousticTodoId) {
        this.acousticTodoId = acousticTodoId;
    }

    public void setElectricTodoId(Long electricTodoId) {
        this.electricTodoId = electricTodoId;
    }
}