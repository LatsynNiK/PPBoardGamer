import { Component, inject } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { TagModule } from 'primeng/tag';
import { DividerModule } from 'primeng/divider';
import { getGameById } from '../../data/mock-games';
import { CATEGORY_LABELS, Game } from '../../models/game';
import { RatingStarsComponent } from '../../components/rating-stars/rating-stars.component';
import { ComplexityBarComponent } from '../../components/complexity-bar/complexity-bar.component';

@Component({
  selector: 'app-game-detail',
  standalone: true,
  imports: [
    RouterLink,
    ButtonModule,
    TagModule,
    DividerModule,
    RatingStarsComponent,
    ComplexityBarComponent,
  ],
  templateUrl: './game-detail.component.html',
  styleUrl: './game-detail.component.css',
})
export class GameDetailComponent {
  private readonly route = inject(ActivatedRoute);

  readonly categoryLabels = CATEGORY_LABELS;

  get game(): Game | undefined {
    const id = this.route.snapshot.paramMap.get('id');
    return id ? getGameById(id) : undefined;
  }

  get playersLabel(): string {
    if (!this.game) return '';
    return this.game.minPlayers === this.game.maxPlayers
      ? `${this.game.minPlayers}`
      : `${this.game.minPlayers}–${this.game.maxPlayers}`;
  }

  get coverGradient(): string {
    if (!this.game) return '';
    return `linear-gradient(160deg, ${this.game.imageColor}, #1a1612)`;
  }
}
