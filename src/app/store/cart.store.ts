import { signalStore, withMethods, withState, patchState, withComputed } from '@ngrx/signals';
import { IProduct } from "../shared/models/product.interface";
import { addToCart } from "../states/cart/cart.action";
import { computed, inject, Injectable } from '@angular/core';
import { ProductApiService } from '../shared/services/product-api.service';
import { Observable, switchMap, tap } from 'rxjs';

import { rxMethod } from "@ngrx/signals/rxjs-interop";

export interface CartState {
  products: IProduct[];
  cartItems: IProduct[],
  selectProduct: IProduct | null; // producto seleccionad para el detalle
  quantityTemp: number; //cantidad temporal
  errorMessage: string | null;
}

const initialCartState: CartState = {
  products: [],
  cartItems: [],
  selectProduct: null,
  quantityTemp: 1,
  errorMessage: ''
}

function calculateTotalPrice(products: IProduct[]) {
  return products.reduce((acc, product) => acc + product.price * product.quantity, 0);
}

export const CartStore = signalStore(
  { providedIn: 'root' },
  withState(initialCartState),

  withComputed(({ products }) => ({
    totalPrice: computed(() => calculateTotalPrice(products()))
  })

  ),

  withMethods(({ cartItems, products, ...store }, productService = inject(ProductApiService)) => ({

    loadProducts: rxMethod<void>(

      switchMap(() =>
        productService.getProducts().pipe(
          tap({
            next: (product: IProduct[]) => {
              patchState(store, { cartItems: product })
            },
            error: (error) => {
              patchState(store, { errorMessage: `${error.message} Ocurrio un error al cagargar productos ` })
            }
          })

        )
      )
    ),
    // Seleccionar un producto y reiniciar cantidad temporal
    selectProduct(product: IProduct) {
      patchState(store, { selectProduct: product, quantityTemp: 1 })
    },

    addToCart(product: IProduct) {
      const currentCart = products();
      const existingItem = currentCart.find((item) => item.id === product.id);

      if (existingItem) {
        return;
      }
      const upadtedProduct = [...products(), product];
      patchState(store, { products: upadtedProduct })
      // const upadtedProduct = [...products(), product];
      // patchState(store, { products: upadtedProduct })
    },
    removeItem(id: number) {
      const updatedProduct = products().filter((product) => product.id !== id);
      patchState(store, { products: updatedProduct })
    },
    increment(id: number) {
      const upadtedProduct = products().map((product) =>
        product.id === id ? { ...product, quantity: product.quantity + 1 } : product
      );
      patchState(store, { products: upadtedProduct })
    },
    decrement(id: number) {
      const updatedProduct = products().map((product) =>
        product.id === id ? { ...product, quantity: product.quantity - 1 } : product
        // product.id === id ? { ...product, quantity: product.quantity > 1 ? product.quantity - 1 : 1 } : product
      );
      patchState(store, { products: updatedProduct })
    },
  }))
)
