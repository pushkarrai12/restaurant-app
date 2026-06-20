import { Component } from '@angular/core';

@Component({
  selector: 'app-menu',
  templateUrl: './menu.component.html',
  styleUrls: ['./menu.component.scss']
})
export class MenuComponent {
  categories = ['All Items', 'Pizza', 'Rice', 'Chinese', 'Roll', 'Street Food', 'Veg', 'Non Veg', 'Drinks'];
foods = [
  { name: 'Pizza', price: 199, rating: 4.8, category: 'Pizza', image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500' },
  { name: 'Mutton Handi', price: 349, rating: 4.9, category: 'Non Veg', image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=500' },
  { name: 'Manchurian Rice', price: 149, rating: 4.6, category: 'Rice', image: 'https://images.unsplash.com/photo-1603133872878-684f208fb84b?w=500' },
  { name: 'Paneer Rice', price: 159, rating: 4.7, category: 'Rice', image: 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=500' },
  { name: 'Momos', price: 80, rating: 4.5, category: 'Chinese', image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=500' },
  { name: 'Veg Roll', price: 70, rating: 4.4, category: 'Roll', image: 'https://images.unsplash.com/photo-1626700051175-6818013e1d4f?w=500' },
  { name: 'Egg Roll', price: 90, rating: 4.6, category: 'Roll', image: 'https://images.unsplash.com/photo-1604908176997-125f25cc6f3d?w=500' },
  { name: 'Chowmein', price: 90, rating: 4.5, category: 'Chinese', image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=500' },
  { name: 'Golgappa', price: 40, rating: 4.8, category: 'Street Food', image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=500' },
  { name: 'Dahi Bade', price: 60, rating: 4.7, category: 'Street Food', image: 'https://images.unsplash.com/photo-1606491956689-2ea866880c84?w=500' },
  { name: 'Paneer Butter Masala', price: 220, rating: 4.9, category: 'Veg', image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=500' },
  { name: 'Veg Biryani', price: 160, rating: 4.6, category: 'Rice', image: 'https://images.unsplash.com/photo-1599043513900-ed6fe01d3833?w=500' },
  { name: 'Chicken Biryani', price: 240, rating: 4.8, category: 'Non Veg', image: 'https://images.unsplash.com/photo-1563379091339-03246963d96c?w=500' },
  { name: 'Burger', price: 99, rating: 4.4, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500' },
  { name: 'French Fries', price: 79, rating: 4.3, category: 'Fast Food', image: 'https://images.unsplash.com/photo-1630384060421-cb20d0e0649d?w=500' },
  { name: 'Cold Coffee', price: 99, rating: 4.5, category: 'Drinks', image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500' },
  { name: 'Masala Dosa', price: 120, rating: 4.6, category: 'Veg', image: 'https://images.unsplash.com/photo-1630409351241-e90e7f5e434d?w=500' },
  { name: 'Chole Bhature', price: 130, rating: 4.7, category: 'Veg', image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?w=500' }
];
 
  selectedCategory = 'All Items';

  get filteredFoods() {
    if (this.selectedCategory === 'All Items') {
      return this.foods;
    }
    return this.foods.filter(item => item.category === this.selectedCategory);
  }

  filterFood(category: string) {
    this.selectedCategory = category;
  }

  addToCart(food: any) {
    alert(food.name + ' added to cart');
  }
}