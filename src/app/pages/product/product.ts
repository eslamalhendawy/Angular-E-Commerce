import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {
  ngOnInit(): void {
    throw new Error('Method not implemented.');
  }
  id: number = 0;
  private active = inject(ActivatedRoute);
}
