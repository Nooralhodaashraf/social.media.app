import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../../../core/services/posts.service';
import { Suggestions } from './suggestions.interface';

@Component({
  selector: 'app-suggestions',
  imports: [],
  templateUrl: './suggestions.component.html',
  styleUrl: './suggestions.component.css',
})
export class SuggestionsComponent implements OnInit {
  private readonly postsService = inject(PostsService);

  ngOnInit(): void {
    this.getSuggFriends();
  }
  suggList: Suggestions[] = [];

  getSuggFriends(): void {
    this.postsService.getSugg().subscribe({
      next: (res) => {
      this.suggList= res.data.suggestions;
      },
    });
  }
}
