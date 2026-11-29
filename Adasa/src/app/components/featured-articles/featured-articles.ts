import { Component, Input, input } from '@angular/core';
import { AdasaData } from '../../models/Adasa-model';
import { RouterLink } from '@angular/router';
import { TitleStyle } from '../title-style/title-style';
@Component({
  selector: 'app-featured-articles',
  imports: [RouterLink, TitleStyle],
  templateUrl: './featured-articles.html',
  styleUrl: './featured-articles.css',
})
export class FeaturedArticles {
  @Input() adasaData!:AdasaData;
}
