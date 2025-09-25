import { Component, OnInit } from '@angular/core';
import { HighlightsComponent } from './highlights/highlights.component';
import { VisualTechnologiesComponent } from './visual-technologies/visual-technologies.component';
import { RouterLink } from '@angular/router';

@Component({
  selector: 'app-home',
  imports: [
    HighlightsComponent,
    VisualTechnologiesComponent,
    RouterLink
  ],
  templateUrl: './home.component.html',
  styleUrl: './home.component.scss'
})
export class HomeComponent implements OnInit {
  fullText: string = "Hi, I'm Emilia";
  displayedText: string = '';
  typingSpeed: number = 100; // ms per character
  showCursor: boolean = true; // controls when the cursor is visible

  ngOnInit(): void {
    this.startTypingEffect();
    this.hideCursorAfterDelay(3000);
  }

  startTypingEffect(): void {
    let index = 0;
    const interval = setInterval(() => {
      this.displayedText += this.fullText[index];
      index++;
      if (index >= this.fullText.length) {
        clearInterval(interval);
      }
    }, this.typingSpeed);
  }

  hideCursorAfterDelay(ms: number): void {
    setTimeout(() => {
      this.showCursor = false;
    }, ms);
  }
}
