import { Component } from '@angular/core';

@Component({
  selector: 'app-navbar',
  imports: [],
  template: `
    <div class="flex gap-2">
      <button class="btn" routerLink="demo1">demo 1</button>
      <button class="btn" routerLink="demo2">demo 2</button>
      <button class="btn" routerLink="demo3">demo 3</button>
    </div>
  `,
  styles: ``
})
export class Navbar {

}
