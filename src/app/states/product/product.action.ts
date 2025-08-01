
import { createAction, props } from "@ngrx/store"
import { IProduct } from '../../shared/models/product.interface';

export const loadProduct = createAction('[Product Component] loadProduct');

export const loadProductSuccess = createAction('[Product Component] loadProductSuccess', props<{ products: IProduct[] }>());

export const loadProducFailure = createAction('[Product Component] loadProductFailre', props<{ errorMessage: string }>());
