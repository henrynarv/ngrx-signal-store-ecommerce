import { Component, inject } from '@angular/core';
import { AppState } from '../states/app.state';
import { Store } from '@ngrx/store';
import { selectCartProducts, selectTotal } from '../states/cart/cart.selector';
import { CommonModule } from '@angular/common';
import { decrementProduct, incrementProduct, removeItems } from '../states/cart/cart.action';
import { increment, decrement } from '../states/counter/counter.actions';
import { calculateTotalPrice } from '../states/cart/cart.reducer';
import { IProduct } from '../shared/models/product.interface';
import { CartStore } from '../store/cart.store';

@Component({
  selector: 'app-cart',
  imports: [CommonModule],
  templateUrl: './cart.component.html',
  styleUrl: './cart.component.scss'
})
export class CartComponent {

  private store = inject(Store<AppState>)

  cartItems$ = this.store.select(selectCartProducts);

  totalPrice$ = this.store.select(selectTotal)

  cartStore = inject(CartStore);


  // constructor(private store: Store<AppState>){
  // }

  increment(productId: number) {
    this.cartStore.increment(productId);
  }

  decrement(productId: number, quantity: number) {
    if (quantity === 1) {
      this.cartStore.removeItem(productId);
    } else {
      this.cartStore.decrement(productId);

    }
  }


  remove(productId: number) {
    this.cartStore.removeItem(productId);
  }



}
