import { Component, computed, inject, signal } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { Store } from '../../interfaces/store';
import { StoreService } from '../../services/store.service';
import { ProductService } from '../../services/product.service';
import { Product } from '../../interfaces/product';
import { NgOptimizedImage } from '@angular/common';
import { TuiButton } from '@taiga-ui/core';

@Component({
  selector: 'app-store',
  standalone: true,
  imports: [NgOptimizedImage, TuiButton],
  templateUrl: './store.component.html',
  styleUrl: './store.component.scss'
})
export default class StoreComponent {

  #activatedRoute = inject(ActivatedRoute);
  #storeService = inject(StoreService);
  #productService = inject(ProductService);
  #router = inject(Router);
  protected storeId = signal<number>(this.#activatedRoute.snapshot.params['id']);
  protected store = signal<Store>(this.#storeService.getStore(this.storeId()));
  protected productList = signal<Product[]>(this.#productService.getStoreProducts(this.storeId()));

  getScore = (score: number) => this.#storeService.getScore(score);

  goToDetail = (id: number) => this.#router.navigate([`/detail/${id}`]);

}