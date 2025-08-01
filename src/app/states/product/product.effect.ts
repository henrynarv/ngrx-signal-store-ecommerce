import { inject, Injectable } from "@angular/core";
import { ProductApiService } from "../../shared/services/product-api.service";
import { Actions, createEffect, ofType } from "@ngrx/effects";
import * as ProductActions from "./product.action";
import { catchError, map, of, switchMap } from "rxjs";
import { IProduct } from "../../shared/models/product.interface";

@Injectable()

export class ProductEffects {
  private api = inject(ProductApiService);

  actions$ = inject(Actions);

  loadProducts$ = createEffect(() =>
    this.actions$.pipe(
      ofType(ProductActions.loadProduct),
      switchMap(() =>
        this.api.getProducts().pipe(
          map((res: IProduct[]) => ProductActions.loadProductSuccess({ products: res })),
          catchError((error: { message: string }) => of(
            ProductActions.loadProducFailure({ errorMessage: 'Error al cargar productos' })
          ))
        )
      )
    )
  )
}
