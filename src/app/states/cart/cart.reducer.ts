import { createReducer, on } from "@ngrx/store";
import { IProduct } from "../../shared/models/product.interface";
// import { addToCart, incrementProduct } from "./cart.action";
import * as CartActions from './cart.action'


export interface CartState {
  products: IProduct[];
  totalPrice: number,
}

export const initialCartState: CartState = {
  products: [],
  totalPrice: 0

}

export function calculateTotalPrice(products: IProduct[]) {
  return products.reduce((total, product) => total + (product.price * product.quantity), 0);
}

export const cartReducer = createReducer(
  initialCartState,



  on(CartActions.addToCart, (state, { product }) => {
    const updateProduct = [...state.products, product];
    return {
      ...state,
      products: updateProduct,
      totalPrice: calculateTotalPrice(updateProduct)
    }
  }),

  on(CartActions.removeItems, (state, { productId }) => {
    const updateProducts = state.products.filter(
      (product) => product.id !== productId
    );
    return {
      ...state,
      products: updateProducts,
      totalPrice: calculateTotalPrice(updateProducts)
    }
  }),

  on(CartActions.incrementProduct, (state, { productId }) => {
    const updateProduct = state.products.map((product) => product.id === productId ?
      { ...product, quantity: product.quantity + 1 } : product,
    );
    return {
      ...state,
      products: updateProduct,
      totalPrice: calculateTotalPrice(updateProduct)
    }
  }),

  on(CartActions.decrementProduct, (state, { productId }) => {
    const updateProduct = state.products.map((product) => {
      if (product.id === productId) {
        const newQuantity = product.quantity - 1;
        return { ...product, quantity: newQuantity < 1 ? 1 : newQuantity };
      }
      return product;
    });
    return {
      ...state,
      products: updateProduct,
      totalPrice: calculateTotalPrice(updateProduct)
    }
  })
)
