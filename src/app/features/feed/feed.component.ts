import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet, RouterLinkWithHref } from '@angular/router';
import { SidebarComponent } from './components/sidebar/sidebar.component';
import { PostsComponent } from './components/posts/posts.component';
import { SuggestionsComponent } from './components/suggestions/suggestions.component';

@Component({
  selector: 'app-feed',
  imports: [SuggestionsComponent, RouterOutlet, RouterLinkWithHref, RouterLinkActive],
  templateUrl: './feed.component.html',
  styleUrl: './feed.component.css',
})
export class FeedComponent {
  submitForm($event: SubmitEvent, _t31: HTMLFormElement) {
    throw new Error('Method not implemented.');
  }
  currentUser: any;
  privacy: any;
  content: any;
  imgUrl: any;
  savedFile: any;
  closeImge() {
    throw new Error('Method not implemented.');
  }
  changeImge($event: Event) {
    throw new Error('Method not implemented.');
  }
}
