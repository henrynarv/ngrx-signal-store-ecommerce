import { computed } from '@angular/core';
import { patchState, signalStore, withComputed, withMethods, withState } from '@ngrx/signals';


export interface CounterState {
  count: number;
}

const initialCounterState: CounterState = {
  count: 0
};



export const CounterStore = signalStore(
  withState(initialCounterState),
  withComputed(({ count }) => {
    return {
      doubleCount: computed(() => count() * 2)
    }
  }),
  withMethods(({ count, ...store }) => ({

    increment() {
      patchState(store, { count: count() + 1 })
    },
    decrement() {
      patchState(store, count() > 0 ? { count: count() - 1 } : { count: 0 })
    },
    reset() {
      patchState(store, { count: 0 })
    }
  }))




)
