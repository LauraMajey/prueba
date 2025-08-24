import { Injectable } from '@angular/core';
import { Store } from '../interfaces/store';

@Injectable({
  providedIn: 'root'
})
export class StoreService {

  #storeList: Store[] = [
    {
      id: 1,
      name: 'Tienda 1',
      description: 'Descripción 1',
      phone: '123',
      address: '123',
      category: 1,
      score: 4.4,
      likes: 0,
      image: 'https://thumbs.dreamstime.com/b/logotipo-de-samsung-122264964.jpg'
    }
  ]

  getStoreList = () => this.#storeList;

  getStore = (id: number) => this.#storeList.find(x => x.id == id)!;

  getScore(score: number) {
    let stars = [];
    for (let item = 0; item < Math.round(score); item++)
      stars.push('⭐');
    return stars.toString().replaceAll(',', '');
  }
}