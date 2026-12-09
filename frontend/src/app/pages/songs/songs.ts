
import { Component, OnInit } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { SongResponse } from '../../models/models';
import { SongService } from '../../services/SongService/song';
import { HostBinding } from '@angular/core';
import { AcousticTodoService } from '../../services/AcousticTodoService/acoustic-todo';
import { ElectricTodo } from '../../services/ElectricTodoService/electric-todo';

@Component({
  selector: 'app-songs',
  imports: [FormsModule],
  templateUrl: './songs.html',
  styleUrl: './songs.scss',
})
export class Songs implements OnInit {

  songs: SongResponse[] = [];
  IsAdding: boolean = false;
  IsAddingAcoustic: boolean = false;
  IsAddingElectric: boolean = false;

  AddingTodoID: number = 0;

  title: string = '';
  artist: string = '';
  tutorialLink: string = '';

  constructor(private songService: SongService, private acousticTodoService: AcousticTodoService, private elecetricTodoService: ElectricTodo) { }

  ngOnInit(): void {
    this.songService.getAllSongs().subscribe({
      next: (data) => {
        this.songs = data;
      },
      error: (error) => console.error('Error fetching songs:', error)
    });
  }

  StartAdding() {
    this.IsAdding = true;
  }

  StartAddingAcousticTodo(id: number) {
    this.IsAddingAcoustic = true;
    this.AddingTodoID = id;
  }

  StartAddingElectricTodo(id: number) {
    this.IsAddingElectric = true;
    this.AddingTodoID = id;
  }

  deleteSong(id: number) {
    if (confirm('Ben je zeker dat je dit liedje wilt verwijderen?')) {
      this.songService.deleteSong(id).subscribe({
        next: () => {
          this.songs = this.songs.filter(song => song.id !== id);
        },
        error: (error) => console.error('Error deleting song:', error)
      });
    }
  }

  addSong() {
    if (!this.title.trim() || !this.artist.trim()) {
      alert('Vul minstens een titel en artiest in!');
      return;
    }

    this.songService.addSong(
      this.title,
      this.artist,
      false,
      false
    ).subscribe({
      next: (song) => {
        this.songs.push(song);

        this.title = '';
        this.artist = '';
        this.tutorialLink = '';

        this.IsAdding = false;
      },
      error: (error) => console.error('Error adding song:', error)
    });
  }

  AddTodoAcoustic(link: string) {
    this.acousticTodoService.addTodo(this.AddingTodoID, link).subscribe({
      next: () => {
        const song = this.songs.find(s => s.id === this.AddingTodoID);
        if (song) {
          song.hasAcoustic = true;
        }
        this.IsAddingAcoustic = false;
        this.tutorialLink = '';
      },
      error: (error) => console.error('Error adding todo:', error)
    });
  }

  AddTodoElectric(link: string) {
    this.elecetricTodoService.addTodo(this.AddingTodoID, link).subscribe({
      next: () => {
        const song = this.songs.find(s => s.id === this.AddingTodoID);
        if (song) {
          song.hasElectric = true;
        }
        this.IsAddingElectric = false;
        this.tutorialLink = '';
      },
      error: (error) => console.error('Error adding todo:', error)
    });
  }


  @HostBinding('class.no-scroll')
  get noScroll() {
    return this.IsAdding;
  }

  GoToAcoustic(id: number) {
    const song = this.songs.find(s => s.id === id);
    if (song) {
      song.hasAcoustic = !song.hasAcoustic;
    }
  }

  GoToElectricElectric(id: number) {
    const song = this.songs.find(s => s.id === id);
    if (song) {
      song.hasElectric = !song.hasElectric;
    }
  }
}
