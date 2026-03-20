import { FormControl, isFormControl, ReactiveFormsModule } from '@angular/forms';
import { Posts } from '../../../../core/models/posts.interface';
import { PostsService } from './../../../../core/services/posts.service';
import { Component, ElementRef, inject, Input, input, OnInit, ViewChild } from '@angular/core';
import { User } from './user.interface';
import { CommentsComponent } from './comments/comments.component';
import { RouterLink } from '@angular/router';
import { DatePipe } from '@angular/common';
// import { FilterationPipe } from '../../../../shared/pipes/filteration-pipe';
import { SidebarComponent } from '../sidebar/sidebar.component';

@Component({
  selector: 'app-posts',
  imports: [ReactiveFormsModule, CommentsComponent, RouterLink, DatePipe],
  templateUrl: './posts.component.html',
  styleUrl: './posts.component.css',
})
export class PostsComponent implements OnInit {
  //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
  //Add 'implements OnInit' to the class.
  private readonly postsService = inject(PostsService);
  selectedFilter: string = '';
  ngOnInit(): void {
    this.getAllPostsData();
    this.socialUSer = JSON.parse(localStorage.getItem('userData')!)?._id;
    this.currentUser = JSON.parse(localStorage.getItem('userData')!);
  }

  // getfilterationvalue(): void {
  //   this.selectedFilter = this.sidebarComponent.selectedFilter;
  // }
  content: FormControl<any> = new FormControl('');
  privacy: FormControl<any> = new FormControl('public');

  postsList: Posts[] = [];
  socialUSer: string = '';
  currentUser!: User;
  savedFile!: File;
  imgUrl: string | ArrayBuffer | null | undefined;
  getAllPostsData(): void {
    this.postsService.getAllaposts().subscribe({
      next: (res) => {
        this.postsList = res.data.posts;
      },
      error: (err) => {
        console.log(err);
      },
    });
  }

  changeImge(e: Event): void {
    const input = e.target as HTMLInputElement;
    if (input.files && input.files.length > 0) {
      console.log(input.files[0]);
      this.savedFile = input.files[0];
      const fileReader = new FileReader();
      fileReader.readAsDataURL(this.savedFile);
      fileReader.onload = (e: ProgressEvent<FileReader>) => {
        this.imgUrl = e.target?.result;
      };
    }
  }
  closeImge(): void {
    this.imgUrl = '';
    this.savedFile = null as any;
  }
  submitForm(e: Event, form: HTMLFormElement): void {
    e.preventDefault();

    const formData = new FormData();
    if (this.content) {
      formData.append('body', this.content.value);
    }
    if (this.savedFile) {
      formData.append('image', this.savedFile);
    }
    if (this.privacy.value) {
      formData.append('privacy', this.privacy.value);
    }

    this.postsService.createPost(formData).subscribe({
      next: (res) => {
        console.log(res);
        if (res.success) {
          form.reset();
          this.imgUrl = '';
          this.getAllPostsData();
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
  deleteOnePost(postId: string): void {
    console.log(postId);
    this.postsService.deletePost(postId).subscribe({
      next: (res) => {
        console.log(res);
        this.getAllPostsData();
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
