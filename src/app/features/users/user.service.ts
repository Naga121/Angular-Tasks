import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { Observable, tap } from 'rxjs';
import { IApiResponse } from '../../core/models/api-response.interface';
import { IPost } from '../../core/models/user.interface';

@Injectable({
  providedIn: 'root'
})
export class UserService {

  private http = inject(HttpClient);

  private baseUrl = 'https://jsonplaceholder.typicode.com';

  constructor() { }

  // GET Request (Returns list of Posts)
  getUsers(): Observable<IApiResponse<IPost[]>> {
    const url = `${this.baseUrl}/users`;

    // We explicitly cast the response type here
    return this.http.get<IApiResponse<IPost[]>>(url).pipe(
      tap({
        next: (res) => res, 
        error: (err) => err
      })
    )
  }

  // POST Request (Creates a Post)
  createPost(data:Omit<IPost, 'id'>):Observable<IApiResponse<IPost>>{
    const url = `${this.baseUrl}/users`;

    // POST is configured in the interceptor to NOT retry
    return this.http.post<IApiResponse<IPost>>(url, data).pipe(
      tap({
        next: (response) => response,
        error : (err) => err 
      })
    )
  }

  // DELETE Request (Deletes a Post)
  deletePost(id: number): Observable<IApiResponse<{}>> {
    const url = `${this.baseUrl}/posts/${id}`;
    return this.http.delete<IApiResponse<{}>>(url).pipe(
      tap({
        next: (response)=> response,
        error: (err)=> err
      })
    )
  }



}
