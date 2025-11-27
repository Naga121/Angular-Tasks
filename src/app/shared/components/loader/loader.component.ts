import { NgIf } from '@angular/common';
import { Component, computed, inject } from '@angular/core'; 
import { LoaderService } from '../../../core/services/loader.service';

@Component({
  selector: 'app-loader',
  standalone: true,
  imports: [NgIf],
  template: `
  <div *ngIf="isLoading()" class="loader-overlay">
    <div class="spinner"></div>
  </div>
  `,
  styles: [`
    .loader-overlay {
      position: fixed;
      inset: 0;
      background: rgba(0,0,0,.25);
      display: flex;
      justify-content: center;
      align-items: center;
      z-index: 9999;
    }
    .spinner {
      width: 32px;
      height: 32px;
      border: 4px solid #ddd;
      border-top-color: #1976d2;
      border-radius: 50%;
      animation: spin .7s linear infinite;
    }
    @keyframes spin { to { transform: rotate(360deg); } }
  `]
})
export class LoaderComponent {

  private loader = inject(LoaderService);

  public isLoading = computed(() => this.loader.isLoading());

}
