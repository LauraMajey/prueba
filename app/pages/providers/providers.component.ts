import { Component, computed, inject, signal } from '@angular/core';
import { StoreService } from '../../services/store.service';
import { Store } from '../../interfaces/store';
import { Router } from '@angular/router';

@Component({
  selector: 'app-providers',
  standalone: true,
  imports: [],
  templateUrl: './providers.component.html',
  styleUrl: './providers.component.scss'
})
export default class ProvidersComponent {

  #storeService = inject(StoreService);
  #router = inject(Router);
  protected storeList = signal<Store[]>(this.#storeService.getStoreList());
  protected storeListFiltered = computed<Store[]>(this.storeList);

  getScore = (score: number) => this.#storeService.getScore(score);

  goToStore = (id: number) => this.#router.navigate([`/store/${id}`]);

}