export interface SongResponse {
  id: number;
  title: string;
  artist: string;
  hasAcoustic: boolean;
  hasElectric: boolean;
  acousticTodoId: number;
  electricTodoId: number;
}

export interface SongRequest {
  title: string;
  artist: string;
  hasAcoustic: boolean;
  hasElectric: boolean;
}

export interface AcousticTodoRequest {
  songId: number;
  link: string;
}

export interface AcousticTodoResponse {
  id: number;
  songId: number;
  title: string;
  artist: string;
  link: string;
}

export interface ElectricTodoRequest {
  songId: number;
  link: string;
}

export interface ElectricTodoResponse {
  id: number;
  songId: number;
  title: string;
  artist: string;
  link: string;
}