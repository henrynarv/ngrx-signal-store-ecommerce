import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { IProduct } from '../models/product.interface';
import { map, Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class ProductApiService {

  http = inject(HttpClient);

  getProducts(): Observable<IProduct[]> {
    return this.http.get<IProduct[]>('https://fakestoreapi.com/products').pipe(
      map((products) => {
        return products.map((product) => {
          return { ...product, quantity: 1 }
        })
      })
    )
  }

  // generar buscar productos or id para usarlos en product detals
  getProductById(id: string): Observable<IProduct> {
    return this.http.get<IProduct>(`https://fakestoreapi.com/products/${id}`).pipe(
      map((product) => {
        return { ...product, quantity: 1 }
      })
    );
  }

  constructor() { }


}
