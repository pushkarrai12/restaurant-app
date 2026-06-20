import { Component } from '@angular/core';

@Component({
  selector: 'app-user-profile',
  templateUrl: './user-profile.component.html',
  styleUrls: ['./user-profile.component.scss']
})
export class UserProfileComponent {



  darkMode = false;

  user = {
    name: 'Pushkar Rai',
    email: 'pushkarrai@gmail.com',
    mobile: '+91 95172 85338',
    address: 'Jaunpur, Uttar Pradesh',
    image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=600'
  };

  orders = [
    {
      name: 'Cheese Pizza',
      date: 'Today, 8:30 PM',
      status: 'Delivered',
      statusClass: 'delivered',
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600'
    },
    {
      name: 'Momos',
      date: 'Yesterday, 6:10 PM',
      status: 'Preparing',
      statusClass: 'preparing',
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600'
    },
    {
      name: 'Chicken Biryani',
      date: '20 May, 9:00 PM',
      status: 'Cancelled',
      statusClass: 'cancelled',
      image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600'
    }
  ];

  favourites = [
    {
      name: 'Burger',
      price: 99,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    },
    {
      name: 'Cold Coffee',
      price: 99,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600'
    },
    {
      name: 'Paneer Rice',
      price: 159,
      image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600'
    }
  ];

  coupons = [
    {
      code: 'FOOD50',
      desc: 'Get ₹50 off on your next order'
    },
    {
      code: 'PIZZA20',
      desc: 'Get 20% off on Pizza order'
    }
  ];

  toggleDarkMode() {
    this.darkMode = !this.darkMode;
  }

  copyCoupon(code: string) {
    navigator.clipboard.writeText(code);
    alert(code + ' coupon copied');
  }
}