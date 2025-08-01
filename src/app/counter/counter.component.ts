import { Component, computed, inject, signal } from '@angular/core';
import { Store } from '@ngrx/store';
import { Observable } from 'rxjs';
import { AppState } from '../states/app.state';
import { selectCount } from '../states/counter/counter.selector';
import { AsyncPipe } from '@angular/common';
import { decrement, increment, reset } from '../states/counter/counter.actions';
import { CounterStore } from '../store/counter.store';




@Component({
  selector: 'app-counter',
  imports: [AsyncPipe],
  templateUrl: './counter.component.html',
  styleUrl: './counter.component.scss',
  providers: [CounterStore]

})
export class CounterComponent {

  count$: Observable<number>;

  counterStore = inject(CounterStore)

  private store = inject(Store<AppState>);



  constructor() {
    this.count$ = this.store.select(selectCount)
  }




}
