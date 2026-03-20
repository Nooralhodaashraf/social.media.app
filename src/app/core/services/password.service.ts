import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../../environments/environment';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class PasswordService {
  private readonly httpClient = inject(HttpClient);

  changePassword(body:object):Observable<any>{
  return  this.httpClient.patch(environment.baseUrl+`/users/change-password`,body)
  }
}
