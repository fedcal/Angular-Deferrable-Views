import {Component, signal} from '@angular/core';
import {Box} from '../shared/box';
import {Vspace} from '../shared/vspace';
import {BigList} from '../shared/big-list';

@Component({
  selector: 'app-demo1',
  imports: [
    Box,
    Vspace,
    BigList
  ],
  template: `
    <button class="btn" (click)="toggle()">{{isVisible()}}</button>

    @defer (when isVisible()) {
      <app-box />
    }

    @defer (on interaction) {
      <app-box />
    } @placeholder {
      <button class="btn">show</button>
    }

    <app-vspace height="1000" />

    @defer (on viewport) {
      <app-box />
    } @placeholder {
      <div>placeholder here!</div>
    }

    @defer (on viewport(footer)) {
      <app-box />
    } @placeholder {
      <div>placeholder here!</div>
    }

    <app-vspace height="1000" />

    <footer #footer>i'm a footer</footer>

    @defer (on timer(5000)) {
      <app-box />
    } @placeholder {
      <div>Loading...</div>
    }

    @defer (on interaction) {
      <app-big-list />
    } @placeholder {
      <button class="btn">Load List</button>
    } @loading {
      <div>Rendering ...</div>
    } @error {
      <div>Failed to load chunk</div>
    }

  `,
  styles: ``
})
export default class Demo1 {
  isVisible = signal(false)
  toggle() {
    this.isVisible.update(prev => !prev)
  }
}
