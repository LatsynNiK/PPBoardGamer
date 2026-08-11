import { Component, Input } from '@angular/core';
import { DecimalPipe } from '@angular/common';
import { RatingModule } from 'primeng/rating';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-rating-stars',
  standalone: true,
  imports: [RatingModule, FormsModule, DecimalPipe],
  templateUrl: './rating-stars.component.html',
  styleUrl: './rating-stars.component.css',
})
export class RatingStarsComponent {
  @Input({ required: true }) rating!: number;
  @Input() size: 'sm' | 'md' = 'md';

  get starsValue(): number {
    return this.rating;
  }
}
