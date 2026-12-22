import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Navbar } from './components/navbar/navbar';
import { MasterProducts } from './components/master-products/master-products';


@Component({
  imports: [RouterOutlet, Navbar, MasterProducts],
  selector: 'app-root',
  styleUrl: './app.css',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('E-Commerce');
}
