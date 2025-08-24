import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-big-list',
  imports: [CommonModule],
  template: `
    <div class="grid grid-cols-12">
      <div
        class="bg-sky-400 rounded-xl p-2 m-1 inline-block text-white text-xs text-center"
        *ngFor="let item of items; let i = index">{{i}}</div>
    </div>
  `,
  styles: `
    .item {
      @apply bg-sky-400
    }`
})
export class BigList {
  // 👉 ho inserito un valore più basso rispetto al video per evitare
  // problemi di performance del code playground con 40000 elementi
  items = new Array(50000)
}
