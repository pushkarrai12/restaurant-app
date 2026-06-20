import { Component } from '@angular/core';

@Component({
  selector: 'app-admin-dashboard',
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.scss']
})
export class AdminDashboardComponent {
stats = [
    {
      title: 'Total Orders',
      value: '245',
      icon: 'bi bi-bag-check-fill'
    },
    {
      title: 'Total Revenue',
      value: '₹55K',
      icon: 'bi bi-currency-rupee'
    },
    {
      title: 'Customers',
      value: '1.2K',
      icon: 'bi bi-people-fill'
    },
    {
      title: 'Pending Orders',
      value: '18',
      icon: 'bi bi-clock-fill'
    }
  ];

  orders = [
    {
      customer: 'Aman Singh',
      food: 'Pizza',
      price: 199,
      status: 'Delivered',
      statusClass: 'delivered'
    },
    {
      customer: 'Rahul Rai',
      food: 'Momos',
      price: 80,
      status: 'Pending',
      statusClass: 'pending'
    },
    {
      customer: 'Priya Sharma',
      food: 'Biryani',
      price: 240,
      status: 'Processing',
      statusClass: 'processing'
    }
  ];

  foods = [
    {
      id: 1,
      name: 'Cheese Pizza',
      price: 199,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600'
    },
    {
      id: 2,
      name: 'Burger',
      price: 99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    },
    {
      id: 3,
      name: 'Momos',
      price: 80,
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600'
    }
  ];

  newFood = {
    name: '',
    price: '',
    image: ''
  };

  addFood() {
    if (!this.newFood.name || !this.newFood.price || !this.newFood.image) {
      alert('Please fill all food details');
      return;
    }

    this.foods.push({
      id: Date.now(),
      name: this.newFood.name,
      price: Number(this.newFood.price),
      image: this.newFood.image
    });

    this.newFood = {
      name: '',
      price: '',
      image: ''
    };
  }

  deleteFood(id: number) {
    this.foods = this.foods.filter(food => food.id !== id);
  }
}
