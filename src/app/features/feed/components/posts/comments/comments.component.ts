import { Component, inject, Input, OnInit } from '@angular/core';
import { CommentsService } from './comments.service';
import { FormControl, ReactiveFormsModule } from '@angular/forms';
import { Comment } from './comment.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-comments',
  imports: [ReactiveFormsModule, DatePipe, ReactiveFormsModule],
  templateUrl: './comments.component.html',
  styleUrl: './comments.component.css',
})
export class CommentsComponent implements OnInit {
  content: FormControl<any> = new FormControl('');
  savedFile!: File;
  imgUrl: string | ArrayBuffer | null | undefined;
  @Input() postId: string = '';
  commentList: Comment[] = [];
  private readonly commentsService = inject(CommentsService);
  ngOnInit(): void {
    this.getCommentPost();
  }
  getCommentPost(): void {
    this.commentsService.getAllComments(this.postId).subscribe({
      next: (res) => {
        console.log(res);
        this.commentList = res.data.comments;
      },
      error: (err) => {
        console.log(err);
        console.log(this.postId);
      },
    });
  }

  // changeImgeComment(e: Event): void {
  //   const input = e.target as HTMLInputElement;
  //   if (input.files && input.files.length > 0) {
  //     console.log(input.files[0]);
  //     this.savedFile = input.files[0];
  //     const fileReader = new FileReader();
  //     fileReader.readAsDataURL(this.savedFile);
  //     fileReader.onload = (e: ProgressEvent<FileReader>) => {
  //       this.imgUrl = e.target?.result;
  //     };
  //   }
  // }
  // closeImgeComment(): void {
  //   this.imgUrl = '';
  //   this.savedFile = null as any;
  // }
  submitFormComment(e: Event, form: HTMLFormElement): void {
    e.preventDefault();

    const formData = new FormData();
    if (this.content) {
      formData.append('content', this.content.value);
    }
    if (this.savedFile) {
      formData.append('image', this.savedFile);
    }

    this.commentsService.createComments(this.postId, formData).subscribe({
      next: (res) => {
        console.log(res);
        if (res.success) {
          form.reset();
          this.getCommentPost();
        }
      },
      error: (err) => {
        console.log(err);
      },
    });
  }
}
