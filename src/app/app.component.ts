import { Component, inject } from '@angular/core';
import { RouterLink, RouterOutlet } from '@angular/router';
import { CounterComponent } from "./counter/counter.component";
import { Observable } from 'rxjs';
import { AppState } from './states/app.state';
import { Store } from '@ngrx/store';
import { selectCount } from './states/counter/counter.selector';
import { AsyncPipe } from '@angular/common';
import { ProductsComponent } from "./products/products.component";
import { IProduct } from './shared/models/product.interface';
import { selectCartProducts } from './states/cart/cart.selector';
import { CartStore } from './store/cart.store';
@Component({
  selector: 'app-root',
  imports: [RouterLink, AsyncPipe, RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {
  title = 'ngRx';

  count$: Observable<number>;

  cartStore = inject(CartStore);

  products$: Observable<IProduct[]>

  private store = inject(Store<AppState>);

  constructor() {
    this.count$ = this.store.select(selectCount);
    this.products$ = this.store.select(selectCartProducts);
  }
}
