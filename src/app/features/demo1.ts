import {Component, signal} from '@angular/core';
import {Box} from '../shared/box';
import {Vspace} from '../shared/vspace';

@Component({
  selector: 'app-demo1',
  imports: [
    Box,
    Vspace
  ],
  template: `
    <button class="btn" (click)="toggle()">{{isVisible()}}</button>

    @defer (when isVisible()) {
      <app-box />
    }
    <app-vspace/>
  `,
  styles: ``
})
export default class Demo1 {
  isVisible = signal(false)
  toggle() {
    this.isVisible.update(prev => !prev)
  }
}
