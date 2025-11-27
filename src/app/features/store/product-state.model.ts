export interface IProduct {
    id: number,
    name: string,
    price: number
}

export interface IProductsState {
    products: IProduct[];
    isLoading: boolean;
    error: string | null;
}

export const initialProductsState: IProductsState = {
    products: [],
    isLoading: false,
    error: null,
};


export type ProductsActionsType = | 'LOAD_PRODUCTS'
    | 'LOAD_PRODUCTS_SUCCESS' | 'LOAD_PRODUCTS_FAILURE'
    | 'ADD_PRODUCT' | 'ADD_PRODUCT_SUCCESS'
    | 'UPDATE_PRODUCT' | 'UPDATE_PRODUCT_SUCCESS'
    | 'PATCH_PRODUCT' | 'PATCH_PRODUCT_SUCCESS'
    | 'DELETE_PRODUCT' | 'DELETE_PRODUCT_SUCCESS';


export interface IProductsAction {
    type: ProductsActionsType;
    payload?: any;
}


