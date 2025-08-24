import { HttpClient } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { environment } from '../../environments/environment.development';
import { Observable } from 'rxjs';
import { Product } from '../interfaces/product';

@Injectable({
  providedIn: 'root'
})
export class ProductService {
  #http = inject(HttpClient);
  #url: string = `${environment.baseUrl}/v2/pokemon/`;

  // getProducts = (pokemon: string) => this.#http.get(`${this.#url}${pokemon}`);

  #productList: Product[] = [
    {
      id: 1,
      name: 'Product 1',
      description: 'Description 1',
      price: 10000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: true,
      idStore: 1
    },
    {
      id: 2,
      name: 'Product 2',
      description: 'Description 2',
      price: 20000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: false,
      idStore: 1
    },
    {
      id: 3,
      name: 'Product 3',
      description: 'Description 3',
      price: 30000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: true,
      idStore: 1
    },
    {
      id: 4,
      name: 'Product 4',
      description: 'Description 4',
      price: 40000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: false,
      idStore: 1
    },
    {
      id: 5,
      name: 'Product 5',
      description: 'Description 5',
      price: 50000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: false,
      idStore: 1
    },
    {
      id: 6,
      name: 'Product 6',
      description: 'Description 6',
      price: 60000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: false,
      idStore: 1
    },
    {
      id: 7,
      name: 'Product 7',
      description: 'Description 7',
      price: 70000,
      images: 'https://images.unsplash.com/photo-1720048171731-15b3d9d5473f?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.0.3&ixid=M3wxMjA3fDF8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
      isPromotional: true,
      idStore: 1
    }
  ];

  getProducts = () => this.#productList;

  getStoreProducts = (storeId: number) => this.#productList.filter(x => x.idStore == storeId);

}