import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';
import { GameCardComponent } from '../../components/game-card/game-card.component';
import { getFeaturedGames } from '../../data/mock-games';
import { ALL_CATEGORIES, CATEGORY_LABELS, GameCategory } from '../../models/game';

@Component({
  selector: 'app-homepage',
  standalone: true,
  imports: [RouterLink, ButtonModule, SearchBarComponent, GameCardComponent],
  templateUrl: './homepage.component.html',
  styleUrl: './homepage.component.css',
})
export class HomepageComponent {
  readonly featured = getFeaturedGames();
  readonly categories = ALL_CATEGORIES;
  readonly categoryLabels = CATEGORY_LABELS;

  categoryQueryParams(cat: GameCategory): { category: string } {
    return { category: cat };
  }
}
