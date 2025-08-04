import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './Components/navbar/navbar';
import { Home } from './Components/home/home';
import { About } from './Components/about/about';
import { Footer } from './Components/footer/footer';
import { Contact } from './Components/contact/contact';
import { Learning } from './Components/learning/learning';
import { Notfind } from './Components/notfind/notfind';
@Component({
  selector: 'app-root',
  imports: [
    RouterOutlet,
    Navbar,
    Home,
    About,
    Footer,
    Contact,
    Learning,
    Notfind,
  ],
  templateUrl: './app.html',
  styleUrl: './app.css',
})
export class App {
  protected title = 'fristapp';
}
