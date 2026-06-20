import { Component } from '@angular/core';

@Component({
  selector: 'app-food-details',
  templateUrl: './food-details.component.html',
  styleUrls: ['./food-details.component.scss']
})
export class FoodDetailsComponent {
 quantity = 1;

  food = {
    name: 'Cheese Pizza',
    category: 'Pizza',
    price: 199,
    rating: 4.8,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900',
    description: 'Loaded cheese pizza with fresh vegetables, spicy sauce and crispy base. Perfect for lunch, dinner and party orders.'
  };

  ingredients = [
    { name: 'Cheese', icon: 'bi bi-circle-fill' },
    { name: 'Vegetables', icon: 'bi bi-flower1' },
    { name: 'Sauce', icon: 'bi bi-droplet-fill' },
    { name: 'Spices', icon: 'bi bi-fire' }
  ];

  reviews = [
    {
      name: 'Aman Singh',
      comment: 'Pizza bahut tasty tha, delivery bhi fast thi.'
    },
    {
      name: 'Rahul Rai',
      comment: 'Best restaurant taste, price bhi reasonable hai.'
    },
    {
      name: 'Priya Sharma',
      comment: 'Cheese pizza aur momos dono amazing the.'
    }
  ];

  relatedFoods = [
    {
      name: 'Momos',
      price: 80,
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600'
    },
    {
      name: 'Burger',
      price: 99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    },
    {
      name: 'Chowmein',
      price: 90,
      image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600'
    },
    {
      name: 'Chicken Biryani',
      price: 240,
      image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  increaseQty() {
    this.quantity++;
  }

  decreaseQty() {
    if (this.quantity > 1) {
      this.quantity--;
    }
  }

  addToCart() {
    alert(`${this.food.name} added to cart`);
  }
}
