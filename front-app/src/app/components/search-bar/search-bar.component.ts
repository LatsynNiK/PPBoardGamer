import { Component, Input } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { IconFieldModule } from 'primeng/iconfield';
import { InputIconModule } from 'primeng/inputicon';

@Component({
  selector: 'app-search-bar',
  standalone: true,
  imports: [FormsModule, ButtonModule, InputTextModule, IconFieldModule, InputIconModule],
  templateUrl: './search-bar.component.html',
  styleUrl: './search-bar.component.css',
})
export class SearchBarComponent {
  @Input() placeholder = 'Найти игру...';
  @Input() large = false;

  query = '';

  constructor(private readonly router: Router) {}

  onSubmit(): void {
    const trimmed = this.query.trim();
    this.router.navigate(['/catalog'], {
      queryParams: trimmed ? { q: trimmed } : {},
    });
  }
}
