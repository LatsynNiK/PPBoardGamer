import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { SelectButtonModule } from 'primeng/selectbutton';
import { FormsModule } from '@angular/forms';
import { MessageModule } from 'primeng/message';
import { mockGames } from '../../data/mock-games';
import { ALL_CATEGORIES, CATEGORY_LABELS, Game, GameCategory } from '../../models/game';
import { GameCardComponent } from '../../components/game-card/game-card.component';
import { SearchBarComponent } from '../../components/search-bar/search-bar.component';

interface CategoryOption {
  label: string;
  value: GameCategory | '';
}

@Component({
  selector: 'app-catalog',
  standalone: true,
  imports: [SelectButtonModule, FormsModule, MessageModule, GameCardComponent, SearchBarComponent],
  templateUrl: './catalog.component.html',
  styleUrl: './catalog.component.css',
})
export class CatalogComponent implements OnInit {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  filteredGames: Game[] = mockGames;
  query = '';
  category: GameCategory | '' = '';

  readonly categoryOptions: CategoryOption[] = [
    { label: 'Все', value: '' },
    ...ALL_CATEGORIES.map((cat) => ({
      label: CATEGORY_LABELS[cat],
      value: cat,
    })),
  ];

  ngOnInit(): void {
    this.route.queryParamMap.subscribe((params) => {
      this.query = (params.get('q') ?? '').toLowerCase();
      this.category = (params.get('category') as GameCategory | null) ?? '';
      this.applyFilters();
    });
  }

  onCategoryChange(value: GameCategory | ''): void {
    this.router.navigate([], {
      relativeTo: this.route,
      queryParams: {
        q: this.route.snapshot.queryParamMap.get('q') || null,
        category: value || null,
      },
      queryParamsHandling: 'merge',
    });
  }

  get gamesCountLabel(): string {
    const count = this.filteredGames.length;
    if (count === 1) return 'игра';
    if (count < 5) return 'игры';
    return 'игр';
  }

  private applyFilters(): void {
    this.filteredGames = mockGames.filter((game) => {
      const matchesQuery =
        !this.query ||
        game.title.toLowerCase().includes(this.query) ||
        game.titleEn.toLowerCase().includes(this.query) ||
        game.description.toLowerCase().includes(this.query);

      const matchesCategory = !this.category || game.category === this.category;

      return matchesQuery && matchesCategory;
    });
  }
}
