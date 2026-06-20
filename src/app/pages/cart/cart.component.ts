

import { Component } from '@angular/core';

interface CartItem {
  id: number;
  name: string;
  category: string;
  price: number;
  qty: number;
  image: string;
}

@Component({
  selector: 'app-cart',
  templateUrl: './cart.component.html',
  styleUrls: ['./cart.component.scss']
})
export class CartComponent {

  promoCode = '';
  discount = 0;
  deliveryCharge = 40;

  cartItems: CartItem[] = [
    {
      id: 1,
      name: 'Cheese Pizza',
      category: 'Pizza',
      price: 199,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600'
    },
    {
      id: 2,
      name: 'Momos',
      category: 'Chinese',
      price: 80,
      qty: 2,
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600'
    },
    {
      id: 3,
      name: 'Burger',
      category: 'Fast Food',
      price: 99,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    }
  ];

  increaseQty(item: CartItem) {
    item.qty++;
  }

  decreaseQty(item: CartItem) {
    if (item.qty > 1) {
      item.qty--;
    }
  }

  removeItem(id: number) {
    this.cartItems = this.cartItems.filter(item => item.id !== id);
  }

  getSubtotal() {
    return this.cartItems.reduce((total, item) => {
      return total + item.price * item.qty;
    }, 0);
  }

  getTotal() {
    return this.getSubtotal() + this.deliveryCharge - this.discount;
  }

  applyPromo() {
    if (this.promoCode.toUpperCase() === 'FOOD50') {
      this.discount = 50;
      alert('Promo Applied Successfully 🎉');
    } else {
      this.discount = 0;
      alert('Invalid Promo Code');
    }
  }
}