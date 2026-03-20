import { Component, inject, OnInit } from '@angular/core';
import { ActivatedRoute, RouterLink } from '@angular/router';
import { PostsService } from '../../core/services/posts.service';
import { Posts } from '../../core/models/posts.interface';
import { CommentsComponent } from '../feed/components/posts/comments/comments.component';

@Component({
  selector: 'app-details',
  imports: [RouterLink, CommentsComponent],
  templateUrl: './details.component.html',
  styleUrl: './details.component.css',
})
export class DetailsComponent implements OnInit {
  private readonly activatedRoute = inject(ActivatedRoute);
  private readonly postsService = inject(PostsService);
  id: string = '';
  postDetails: Posts = {} as Posts;
  ngOnInit(): void {
    this.activatedRoute.paramMap.subscribe((param) => {
      console.log(param.get('id'));
      this.id = param.get('id')!;
    });
    this.getPostDetails();
  }

  getPostDetails(): void {
    this.postsService.getSinglePost(this.id).subscribe({
      next: (res) => {
        console.log(res.data.post);
        this.postDetails = res.data.post;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
