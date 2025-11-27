import { Injectable } from "@angular/core";
import { BehaviorSubject, map, Observable } from "rxjs"; 
import { initialProductsState, IProduct, IProductsAction, IProductsState } from "./product-state.model";
import { productReducer } from "./product.reducer";


@Injectable({
    providedIn: 'root'
})
export class ProductStore {

    private state$$ = new BehaviorSubject<IProductsState>(initialProductsState);

    // Selector for the entire state (private)
    private readonly state$ = this.state$$.asObservable();

    // Public Selectors (Memoized/Derived State)
    public readonly products$: Observable<IProduct[]> = this.state$.pipe(map(state => state.products));
    public readonly isLoading$: Observable<boolean> = this.state$.pipe(map(state => state.isLoading));
    public readonly error$: Observable<string | null> = this.state$.pipe(map(state => state.error));

    constructor() { }

    // The central dispatch function
    public dispatch(action: IProductsAction): void {
        const currentState = this.state$$.getValue();
        const newState = productReducer(currentState, action);
        this.state$$.next(newState);
    }

}