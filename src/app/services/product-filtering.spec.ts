import { TestBed } from '@angular/core/testing';
import { ProductFiltering } from './product-filtering';

describe('ProductFiltering', () => {
  let service: ProductFiltering;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProductFiltering);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
