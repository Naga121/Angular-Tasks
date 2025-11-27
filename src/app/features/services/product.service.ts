import { HttpClient } from "@angular/common/http";
import { inject, Injectable } from "@angular/core";
import { ProductStore } from "../store/product.store";
import { IProduct } from "../store/product-state.model";
import { catchError, EMPTY, tap } from "rxjs";

@Injectable({
    providedIn: 'root'
})
export class ProductService {
    private http = inject(HttpClient);
    private store = inject(ProductStore);
    private apiUrl = '';

    constructor() { }

    // GET (Load Products)
    public loadProducts(): void {
        const url: string = `${this.apiUrl}/products`;
        this.store.dispatch({ type: 'LOAD_PRODUCTS' });
        this.http.get<IProduct>(url).pipe(
            tap(products => {
                this.store.dispatch({ type: 'LOAD_PRODUCTS_SUCCESS', payload: products })
            }),
            catchError(error => {
                this.store.dispatch({ type: 'LOAD_PRODUCTS_FAILURE', payload: error.message });
                return EMPTY;
            })
        ).subscribe();
    }

    // POST (Add Product)
    public addProduct(product: Omit<IProduct, 'id'>): void {
        const url: string = `${this.apiUrl}/products`;
        this.store.dispatch({ type: 'ADD_PRODUCT' });
        this.http.post<IProduct>(url, product).pipe(
            tap(product => {
                this.store.dispatch({ type: 'ADD_PRODUCT_SUCCESS', payload: product });
            }),
            catchError(error => {
                this.store.dispatch({ type: 'LOAD_PRODUCTS_FAILURE', payload: error.message });
                return EMPTY;
            })
        ).subscribe();
    }

    // PUT (Update Product)
    public updateProduct(product: IProduct): void {
        const url: string = `${this.apiUrl}/products/${product.id}`;
        this.store.dispatch({ type: 'UPDATE_PRODUCT' });
        this.http.put<IProduct>(url, product).pipe(
            tap(products => {
                this.store.dispatch({ type: 'UPDATE_PRODUCT_SUCCESS', payload: products })
            }),
            catchError(error => {
                this.store.dispatch({ type: 'LOAD_PRODUCTS_FAILURE', payload: error.message });
                return EMPTY;
            })
        ).subscribe();
    }

    // PATCH (Partially Update Product)
    public patchProdut(id: number, changes: Partial<IProduct>): void {
        const url: string = `${this.apiUrl}/products/${id}`;
        this.store.dispatch({ type: 'PATCH_PRODUCT' });
        this.http.patch<IProduct>(url, changes).pipe(
            tap(product => {
                this.store.dispatch({ type: 'PATCH_PRODUCT_SUCCESS', payload: product });
            }),
            catchError(error => {
                this.store.dispatch({ type: 'LOAD_PRODUCTS_FAILURE', payload: error.message });
                return EMPTY;
            })
        ).subscribe();
    }

    // DELETE (Delete Product)
    public deleteProduct(id: number): void {
        const url: string = `${this.apiUrl}/products/${id}`;
        this.store.dispatch({ type: 'DELETE_PRODUCT' });
        this.http.delete<IProduct>(url).pipe(
            tap(product => {
                this.store.dispatch({ type: 'DELETE_PRODUCT_SUCCESS', payload: product })
            }),
            catchError(error => {
                this.store.dispatch({ type: 'LOAD_PRODUCTS_FAILURE', payload: error.message });
                return EMPTY;
            })
        ).subscribe();
    }


}