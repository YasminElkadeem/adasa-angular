import { adasaData } from './../../data/Adasa-data';
import { Component, Input } from '@angular/core';
import { AdasaData, Post } from '../../models/Adasa-model';

@Component({
  selector: 'app-authors-card',
  imports: [],
  templateUrl: './authors-card.html',
  styleUrl: './authors-card.css',
})
export class AuthorsCard {
  @Input() adasaData!:Post

}
