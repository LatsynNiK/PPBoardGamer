import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-complexity-bar',
  standalone: true,
  templateUrl: './complexity-bar.component.html',
  styleUrl: './complexity-bar.component.css',
})
export class ComplexityBarComponent {
  @Input({ required: true }) level!: number;

  readonly segments = [0, 1, 2, 3, 4];
}
