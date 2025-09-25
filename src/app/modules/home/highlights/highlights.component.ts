import { Component } from '@angular/core';
import { NgIf } from '@angular/common';

@Component({
  selector: 'app-highlights',
  imports: [
    NgIf
  ],
  templateUrl: './highlights.component.html',
  styleUrl: './highlights.component.scss'
})
export class HighlightsComponent {
  selected: number = 0;

  select(index: number) {
    this.selected = index;
  }
}
