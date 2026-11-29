import { AdasaData, Post } from '../../models/Adasa-model';
import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-latest-articles',
  imports: [],
  templateUrl: './latest-articles.html',
  styleUrl: './latest-articles.css',
})
export class LatestArticles {
  @Input() adasaData!: AdasaData;
  get latest(): Post[] {
    return [...this.adasaData.posts]
      .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
      .slice(0, 3);
  }
}
