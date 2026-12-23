import { Component, OnInit, inject } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  imports: [],
  selector: 'app-product',
  styleUrl: './product.css',
  templateUrl: './product.html',
})
export class Product implements OnInit {
  id: number = 0;
  private active = inject(ActivatedRoute);

  getId(): number {
    return (this.id = Number(this.active.snapshot.paramMap.get('id')));
  }

  ngOnInit(): void {
    this.getId();
  }
}
