import { Product } from './../product';
import { Component, signal } from '@angular/core';
import { ProductCard } from '../product-card/product-card';
import { MatIcon } from '@angular/material/icon';
import { MatInputModule } from '@angular/material/input';
import { FormsModule } from '@angular/forms';
import { MatFormFieldModule } from '@angular/material/form-field';

@Component({
  selector: 'app-products-grid',
  imports: [ProductCard, MatIcon, MatInputModule, FormsModule, MatFormFieldModule],
  templateUrl: './products-grid.html',
  styleUrl: './products-grid.scss',
})
export class ProductsGrid {
  protected readonly searchTerm = signal('');

  protected readonly products = signal<Product[]>([
    {
      id: 1,
      name: 'Premium Wireless Headphones',
      description:
        'Experience the ultimate sound quality with our premium wireless headphones. Featuring noise-cancellation technology, long battery life, and a comfortable design, these headphones are perfect for music lovers and professionals alike.',
      price: 199.99,
      originalPrice: 249.99,
    },
    {
      id: 2,
      name: 'Smart Fitness Tracker',
      description:
        'Stay on top of your health and fitness goals with our smart fitness tracker. It monitors your heart rate, tracks your steps, and provides insights into your sleep patterns, helping you lead a healthier lifestyle.',
      price: 299.99,
    },
    {
      id: 3,
      name: '4K Ultra HD Smart TV',
      description:
        'Upgrade your home entertainment with our 4K Ultra HD Smart TV. Enjoy stunning visuals, vibrant colors, and access to your favorite streaming services all in one sleek package.',
      price: 79.99,
      originalPrice: 99.99,
    },
  ]);

  protected clearSearch() {
    this.searchTerm.set('');
  }

  protected trimSearch() {
    this.searchTerm.update((value) => value.trim());
  }
}
