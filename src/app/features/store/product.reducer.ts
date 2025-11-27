import { IProduct, IProductsAction, IProductsState, ProductsActionsType } from "./product-state.model";

export function productReducer(state: IProductsState, action: IProductsAction): IProductsState {
    switch (action.type) {
        case 'LOAD_PRODUCTS':
        case 'ADD_PRODUCT':
        case 'UPDATE_PRODUCT':
        case 'PATCH_PRODUCT':
        case 'DELETE_PRODUCT':
            return {
                ...state,
                isLoading: true,
                error: null
            };
        case 'LOAD_PRODUCTS_SUCCESS':
            return {
                ...state,
                products: action.payload as IProduct[],
                isLoading: false
            };
        case 'LOAD_PRODUCTS_FAILURE':
            return {
                ...state,
                isLoading: false,
                error: action.payload as string
            };
        case 'ADD_PRODUCT_SUCCESS':
            const newProduct = action.payload as IProduct;
            return {
                ...state,
                products: [...state.products, newProduct],
                isLoading: false
            };
        case 'UPDATE_PRODUCT_SUCCESS':
            const updateProduct = action.payload as IProduct;
            return {
                ...state,
                products: state.products.map(product => product.id === updateProduct.id ? updateProduct : product),
                isLoading: false
            };
        case 'PATCH_PRODUCT_SUCCESS':
            const patchedProduct = action.payload as Partial<IProduct> & { id: number };
            return {
                ...state,
                products: state.products.map(product => product.id === patchedProduct.id ? { ...product, ...patchedProduct } : product),
                isLoading: false
            };
        case 'DELETE_PRODUCT_SUCCESS':
            const deletedProductId = action.payload as number;
            return {
                ...state,
                products: state.products.filter(product=> product.id !== deletedProductId),
                isLoading: false
            }
        default:
            return state;
    }
}