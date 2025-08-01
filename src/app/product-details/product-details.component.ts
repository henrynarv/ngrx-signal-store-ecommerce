import { Component, effect, inject, input, Input, linkedSignal, signal } from '@angular/core';
import { ProductApiService } from '../shared/services/product-api.service';
import { loadProduct } from '../states/product/product.action';
import { IProduct } from '../shared/models/product.interface';
import { CommonModule, CurrencyPipe } from '@angular/common';
import { CartStore } from '../store/cart.store';
import { addToCart } from '../states/cart/cart.action';
import { Router } from '@angular/router';
import { increment } from '../states/counter/counter.actions';

@Component({
  selector: 'app-product-details',
  imports: [CurrencyPipe, CommonModule],
  templateUrl: './product-details.component.html',
  styleUrl: './product-details.component.scss'
})
export class ProductDetailsComponent {

  id = input.required<string>();

  router = inject(Router);

  cartStore = inject(CartStore);

  product = signal<IProduct | null>(null);
  // product: IProduct | null = null;
  private producService = inject(ProductApiService);

  service = linkedSignal(() => this.producService);

  ngOnInit(): void {
    console.log(this.id());
    loadProduct()

  }

  // cargar product usand el servicio que bsuca un producto por id
  loadProduct() {
    this.service().getProductById(this.id()).subscribe({
      next: (data) => this.product.set(data),
      // next: (data) => this.product = data,
      error: (err) => 'Error cargando producto'
    })
  }
  constructor() {
    effect(() => {

      this.loadProduct();
    }
    );
  }

  increment(productId: number) {
    this.cartStore.increment(productId);
  }

  addToCart(product: IProduct) {
    this.cartStore.addToCart(product)
    this.router.navigate(['/cart']);
  }
}
