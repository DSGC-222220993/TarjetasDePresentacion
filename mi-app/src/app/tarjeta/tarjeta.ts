import { Component, Input, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

interface TarjetaVoteState {
  likes: number;
  dislikes: number;
  userVote: 'like' | 'dislike' | null;
}

@Component({
  selector: 'app-tarjeta',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tarjeta.html',
  styleUrl: './tarjeta.css'
})
export class TarjetaComponent implements OnInit {
  @Input() nombre: string = '';
  @Input() edad: number = 0;
  @Input() especie: string = '';
  @Input() imagenUrl: string = 'https://via.placeholder.com/400x300.png?text=Sin+Imagen';

  likes: number = 0;
  dislikes: number = 0;
  userVote: 'like' | 'dislike' | null = null;

  ngOnInit() {
    this.loadVoteState();
  }

  get voteKey(): string {
    const safeName = this.nombre.trim().toLowerCase().replace(/\s+/g, '-');
    return `tarjeta-vote-${safeName}`;
  }

  darLike() {
    if (this.userVote === 'like') {
      this.likes--;
      this.userVote = null;
    } else {
      if (this.userVote === 'dislike') {
        this.dislikes--;
      }
      this.likes++;
      this.userVote = 'like';
    }
    this.saveVoteState();
  }

  darDislike() {
    if (this.userVote === 'dislike') {
      this.dislikes--;
      this.userVote = null;
    } else {
      if (this.userVote === 'like') {
        this.likes--;
      }
      this.dislikes++;
      this.userVote = 'dislike';
    }
    this.saveVoteState();
  }

  private loadVoteState() {
    if (!this.nombre) {
      return;
    }

    const saved = localStorage.getItem(this.voteKey);
    if (!saved) {
      return;
    }

    try {
      const state: TarjetaVoteState = JSON.parse(saved);
      this.likes = state.likes ?? 0;
      this.dislikes = state.dislikes ?? 0;
      this.userVote = state.userVote ?? null;
    } catch {
      localStorage.removeItem(this.voteKey);
    }
  }

  private saveVoteState() {
    const state: TarjetaVoteState = {
      likes: this.likes,
      dislikes: this.dislikes,
      userVote: this.userVote,
    };

    localStorage.setItem(this.voteKey, JSON.stringify(state));
  }
}