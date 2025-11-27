import { CommonModule } from '@angular/common';
import { HttpErrorResponse } from '@angular/common/http';
import { Component, signal } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { CardComponent } from '../../shared/components/card/card.component';
import { UserService } from './user.service';
import { IPost } from '../../core/models/user.interface';
import { IApiResponse } from '../../core/models/api-response.interface';

@Component({
  selector: 'app-users',
  imports: [CommonModule, ReactiveFormsModule, CardComponent],
  templateUrl: './users.component.html',
  styleUrl: './users.component.scss'
})
export class UsersComponent {

  posts = signal<IPost[]>([]);
  message = signal<string>('');
  isSuccess = signal<boolean>(true);

  constructor(private userService: UserService) { }

  ngOnInit(): void {
    //Called after the constructor, initializing input properties, and the first call to ngOnChanges.
    //Add 'implements OnInit' to the class.
    this.loadPosts();
  }

  loadPosts(): void {
    this.message.set('Fetching users...');
    this.isSuccess.set(true);
    this.userService.getUsers().subscribe({
      next: (response: IApiResponse<any[]>) => {
        if (response.status) {
          this.posts.set(response.data);
          this.message.set(response.message || `Successfully loaded ${response.data.length} posts.`);
        } else {
          this.posts.set([]);
          this.isSuccess.set(false);
          this.message.set(response.message || 'API reported failure.');
        }
      },
      error: (httpError: HttpErrorResponse) => {
        this.posts.set([]);
        this.isSuccess.set(false);
        this.message.set(`Network/Server Error: ${httpError.message} (Status: ${httpError.status}). Retries exhausted.`);
      }
    });
  }

  onSubmitPost(): void {
    this.message.set('Submitting new post...');
    this.isSuccess.set(true);
    const postObj = {
      title: 'New Post Title',
      body: 'This post was created via the Angular service.',
      userId: 1
    };
    this.userService.createPost(postObj).subscribe({
      next: (response: IApiResponse<IPost>) => {
        if (response.status) {
          this.posts.update(posts => [response.data, ...posts]);
          this.message.set(response.message || `Post created successfully with ID: ${response.data.id}`);
        } else {
          this.isSuccess.set(false);
          this.message.set(response.message || 'API reported submission failure.');
        }
      },
      error: (httpError: HttpErrorResponse) => {
        this.isSuccess.set(false);
        this.message.set(`Submission Failed: ${httpError.message} (Status: ${httpError.status}).`);
      }
    })
  }



}
