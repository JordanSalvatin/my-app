import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navi } from './comps/navi/navi';
import { Login } from './comps/login/login';

@Component({
  selector: 'app-root',
  templateUrl: './app.html',
  styleUrl: './app.css',
    imports: [Navi, Login]
})
export class App {
  protected readonly title = signal('my-app');
}
