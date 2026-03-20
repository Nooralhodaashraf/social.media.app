import { Component, inject, OnInit } from '@angular/core';
import { PostsService } from '../../core/services/posts.service';
import { NotificationsIn } from './notifications.interface';
import { DatePipe } from '@angular/common';

@Component({
  selector: 'app-notification',
  imports: [DatePipe],
  templateUrl: './notification.component.html',
  styleUrl: './notification.component.css',
})
export class NotificationComponent implements OnInit {
  unReadNum: number = 0;
  private readonly postsService = inject(PostsService);
  notificationsItems: NotificationsIn[] = [];
  ngOnInit(): void {
    this.getAllNotification();
    this.unreadCount();
  }
  getAllNotification(): void {
    this.postsService.getNotifications(true, 1, 40).subscribe({
      next: (res) => {
        console.log(res.data.notifications, res);
        this.notificationsItems = res.data.notifications;
      },
    });
  }

  markAllRead(): void {
    this.postsService.markNotRead();
  }
  markSingleNote(noteId: string): void {
    this.postsService.markSinglNot(noteId);
  }
  unreadCount(): void {
    this.postsService.getUnreadCount().subscribe({
      next: (res) => {
        this.unReadNum = res.data.unreadCount;
      },
    });
  }
}
