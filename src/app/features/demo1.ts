import { Component } from '@angular/core';
import {Box} from '../shared/box';
import {Vspace} from '../shared/vspace';

@Component({
  selector: 'app-demo1',
  imports: [
    Box,
    Vspace
  ],
  template: `
    <app-box/>
    <app-vspace/>
  `,
  styles: ``
})
export default class Demo1 {

}
