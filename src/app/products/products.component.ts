import { AsyncPipe, JsonPipe } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ProductCardComponent } from "../shared/components/product-card/product-card.component";
import { IProduct } from '../shared/models/product.interface';
import { ProductApiService } from '../shared/services/product-api.service';
import { Store } from '@ngrx/store';
import { addToCart } from '../states/cart/cart.action';
import * as ProductActions from '../states/product/product.action';
import * as ProductSelectors from '../states/product/product.selector';
import { CartStore } from '../store/cart.store';

@Component({
  selector: 'app-products',
  imports: [AsyncPipe, ProductCardComponent],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export class ProductsComponent {
  http = inject(HttpClient);

  productApi = inject(ProductApiService);

  cartStore = inject(CartStore);

  private store = inject(Store<{ cart: { products: IProduct[] } }>);

  // products$ = this.http.get('https://fakestoreapi.com/products') as Observable<IProduct[]>;

  // products$ = this.productApi.getProducts() as Observable<IProduct[]>;

  error!: Observable<string | null>;

  products$!: Observable<IProduct[]>;



  constructor() {
    // this.products$.subscribe({
    //   next: (data) => console.log('data', data)
    // });


    // this.store.dispatch(ProductActions.loadProduct());
    // this.products$ = this.store.select(ProductSelectors.selectProducts);
    // this.error = this.store.select(ProductSelectors.selectProductError);
    // this.cartStore.loadProducts();
    console.log('Hola Mundo', this.cartStore.loadProducts());

  }

  ngOnInit() {
    // this.productApi.getProducts().subscribe(
    //   res => console.log(res)
    // )
    // this.cartStore.loadProducts();
    // console.log(this.cartStore.products());
  }

  addItemToCart(product: IProduct) {
    // this.store.dispatch(addToCart({ product }));
    this.cartStore.addToCart(product);
  }

}

