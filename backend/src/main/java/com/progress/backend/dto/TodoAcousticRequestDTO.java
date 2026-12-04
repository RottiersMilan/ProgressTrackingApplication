package com.progress.backend.dto;

public class TodoAcousticRequestDTO {

    private Long songId;
    private String link;

    public TodoAcousticRequestDTO() {}

    public Long getSongId() {
        return songId;
    }

    public void setSongId(Long songId) {
        this.songId = songId;
    }

    public String getLink() {
        return link;
    }

    public void setLink(String link) {
        this.link = link;
    }
}