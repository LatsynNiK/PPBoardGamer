import { Component, Input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { TagModule } from 'primeng/tag';
import { Game, CATEGORY_LABELS } from '../../models/game';
import { RatingStarsComponent } from '../rating-stars/rating-stars.component';

@Component({
  selector: 'app-game-card',
  standalone: true,
  imports: [RouterLink, TagModule, RatingStarsComponent],
  templateUrl: './game-card.component.html',
  styleUrl: './game-card.component.css',
})
export class GameCardComponent {
  @Input({ required: true }) game!: Game;

  readonly categoryLabels = CATEGORY_LABELS;

  get playersLabel(): string {
    return this.game.minPlayers === this.game.maxPlayers
      ? `${this.game.minPlayers}`
      : `${this.game.minPlayers}–${this.game.maxPlayers}`;
  }

  get coverGradient(): string {
    return `linear-gradient(135deg, ${this.game.imageColor}, #1a1612)`;
  }
}
