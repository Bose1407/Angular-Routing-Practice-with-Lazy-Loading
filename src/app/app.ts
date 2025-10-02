import { Component, signal } from '@angular/core';
import { RouterLink, RouterLinkActive, RouterOutlet } from '@angular/router';
import { Home } from './home/home';
import { Signin } from './signin/signin';
import { Signup } from './signup/signup';
import { About } from './about/about';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet,Home,Signin,Signup,About,RouterLink,RouterLinkActive],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('Router_Example');
}
