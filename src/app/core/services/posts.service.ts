import { environment } from './../../../environments/environment';
import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PostsService {
  private readonly httpClient = inject(HttpClient);
  header: object = {
    headers: {
      AUTHORIZATION: `Bearer ${localStorage.getItem('socialToken')}`,
    },
  };
  getAllaposts(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts`);
  }
  createPost(data: object): Observable<any> {
    return this.httpClient.post(environment.baseUrl + `/posts`, data);
  }
  getSinglePost(postId: string): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/posts/${postId}`);
  }
  deletePost(postId: string): Observable<any> {
    return this.httpClient.delete(environment.baseUrl + `/posts/${postId}`);
  }
  myProfil(): Observable<any> {
    return this.httpClient.get(environment.baseUrl + `/users/profile-data`);
  }

  getBookmarks(): Observable<any> {
    return this.httpClient.get(
      environment.baseUrl +
        `/users/bookmarks
`,
    );
  }
  getNotifications(unread: boolean, page: number, limit: number): Observable<any> {
    return this.httpClient.get(
      `${environment.baseUrl}/notifications?unread=${unread}&page=${page}&limit=${limit}`,
    );
  }

  markNotRead(): void {
    this.httpClient.patch(environment.baseUrl + `/notifications/read-all`, {});
  }
  markSinglNot(notId: string): void {
    this.httpClient.patch(environment.baseUrl + `/notifications/${notId}/read`, {});
  }
  getUnreadCount(): Observable<any> {
   return this.httpClient.get( environment.baseUrl + `/notifications/unread-count`);
  }


  getSugg():Observable<any>{
  return  this.httpClient.get(environment.baseUrl+`/users/suggestions?limit=10`)
  }
}
