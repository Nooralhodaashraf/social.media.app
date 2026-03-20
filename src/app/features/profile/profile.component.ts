import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../core/services/posts.service';
import { Posts, User } from '../../core/models/posts.interface';
import { UserProfile } from './user-profile.interface';
import { CommentsComponent } from '../feed/components/posts/comments/comments.component';
import { RouterLink } from '@angular/router';
import { Observable } from 'rxjs';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-profile',
  imports: [CommentsComponent, RouterLink, ReactiveFormsModule],
  templateUrl: './profile.component.html',
  styleUrl: './profile.component.css',
})
export class ProfileComponent implements OnInit {
  private readonly postsService = inject(PostsService);
  userInfo!: UserProfile;
  postsList: Posts[] = [];

  ngOnInit(): void {
    this.profileInfo();
  }

  profileInfo(): void {
    this.postsService.myProfil().subscribe({
      next: (res) => {
        this.userInfo = res.data.user;
        console.log(this.userInfo);
        this.profilePosts();
      },
    });
  }

  profilePosts(): void {
    this.postsService.getAllaposts().subscribe({
      next: (res) => {
        console.log(res.data);
        this.postsList = res.data.posts.filter(
          (post: Posts) => post.user._id === this.userInfo._id,
        );
        console.log(this.postsList);
      },
    });
  }

  deleteOnePost(postId: string): void {
    console.log(postId);
    this.postsService.deletePost(postId).subscribe({
      next: (res) => {
        console.log(res);
        this.profilePosts();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
