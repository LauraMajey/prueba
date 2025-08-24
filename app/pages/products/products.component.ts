import { Component, inject, OnInit, signal } from '@angular/core';
import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/product';
import { NgOptimizedImage } from '@angular/common';
import { TuiButton } from '@taiga-ui/core';
import { Router } from '@angular/router';

@Component({
  selector: 'app-products',
  standalone: true,
  imports: [NgOptimizedImage, TuiButton],
  templateUrl: './products.component.html',
  styleUrl: './products.component.scss'
})
export default class ProductsComponent implements OnInit {

  #productService = inject(ProductService);
  #router = inject(Router);

  protected productList = signal<Product[]>([]);
  protected productListFiltered = signal<Product[]>([]);

  max = 0;
  min = 0;

  ngOnInit(): void {
    this.getProducts();
  }

  getProducts() {
    this.productList.set(this.#productService.getProducts());
    this.productListFiltered.set(this.productList());
    this.filterValues();
  }

  filterProduct(event: any) {
    let value = event.target.value;
    if (value)
      this.productListFiltered.set(this.productList().filter(x => x.name.toLowerCase().includes(value.toLowerCase())));
    else
      this.productListFiltered.set(this.productList());
  }

  filterValues() {
    this.max = this.productList().reduce((prev, cur) =>
      cur.price > prev.price ? cur : prev
    ).price;

    this.min = this.productList().reduce((prev, cur) =>
      cur.price < prev.price ? cur : prev
    ).price;

    let lowerSlider: any = document.querySelector('#lower');
    let upperSlider: any = document.querySelector('#upper');
    let priceMax: any = document.querySelector('#price-max');
    let priceMin: any = document.querySelector('#price-min');
    let lowerVal = parseInt(lowerSlider.value);
    let upperVal = parseInt(upperSlider.value);

    upperSlider.oninput = function () {
      lowerVal = parseInt(lowerSlider.value);
      upperVal = parseInt(upperSlider.value);

      if (upperVal < lowerVal + 4) {
        lowerSlider.value = upperVal - 4;
        if (lowerVal == lowerSlider.min) {
          upperSlider.value = 4;
        }
      }
      priceMax.value = this.value;
    };

    lowerSlider.oninput = function () {
      lowerVal = parseInt(lowerSlider.value);
      upperVal = parseInt(upperSlider.value);
      if (lowerVal > upperVal - 4) {
        upperSlider.value = lowerVal + 4;
        if (upperVal == upperSlider.max) {
          lowerSlider.value = parseInt(upperSlider.max) - 4;
        }
      }
      priceMin.value = this.value;
    };
  }

  applyFilters() {
    let upper = document.getElementById('upper') as HTMLInputElement | null;
    let lower = document.getElementById('lower') as HTMLInputElement | null;
    const upperValue = upper?.value ?? '0';
    const lowerValue = lower?.value ?? '0';

    this.productListFiltered.set(this.productList().filter(x => x.price >= parseFloat(lowerValue) && x.price <= parseFloat(upperValue)));
  }

  goToDetail = (id: number) => this.#router.navigate([`/detail/${id}`]);

}