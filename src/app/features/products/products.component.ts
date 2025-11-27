import { CommonModule } from '@angular/common';
import { Component, inject } from '@angular/core';
import { ProductService } from '../services/product.service';
import { ProductStore } from '../store/product.store';

@Component({
  selector: 'app-products',
  imports: [CommonModule],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {

  private productService = inject(ProductService);
  private store = inject(ProductStore);

  // Selectors from the Store Service
  products$ = this.store.products$;
  isLoading$ = this.store.isLoading$;
  error$ = this.store.error$;

  constructor() { }

  ngOnInit(): void {
    this.productService.loadProducts();
  }

  onDelete(id: number): void {
    this.productService.deleteProduct(id);
  }

}
