import { Component, inject, Input, input, output } from '@angular/core';
import { IProduct } from '../../models/product.interface';
import { CurrencyPipe } from '@angular/common';
import { Router } from '@angular/router';

@Component({
  selector: 'app-product-card',
  imports: [CurrencyPipe],
  templateUrl: './product-card.component.html',
  styleUrl: './product-card.component.scss'
})
export class ProductCardComponent {



  private router = inject(Router);

  product = input.required<IProduct>();
  handleAdd = output<IProduct>();

  addToCart(product: IProduct) {
    this.handleAdd.emit(product);
  }

  viewProduct() {

    console.log('Hola Mundo', this.product().id);
    this.router.navigate(['/products', this.product().id]);

  }



}
