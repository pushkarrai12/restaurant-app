import { Component } from '@angular/core';

@Component({
  selector: 'app-home',
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent {
 popularFoods = [
    {
      name: 'Cheese Pizza',
      price: 199,
      rating: 4.8,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=600'
    },
    {
      name: 'Momos',
      price: 80,
      rating: 4.5,
      image: 'https://images.unsplash.com/photo-1496116218417-1a781b1c416c?w=600'
    },
    {
      name: 'Chowmein',
      price: 90,
      rating: 4.6,
      image: 'https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?w=600'
    },
    {
      name: 'Burger',
      price: 99,
      rating: 4.4,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=600'
    }
  ];
  specialItems = [
  {
    name: 'Mutton Handi',
    price: 349,
    desc: 'Spicy handi with rich masala.',
    image: 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600'
  },
  {
    name: 'Paneer Butter Masala',
    price: 220,
    desc: 'Creamy paneer with butter gravy.',
    image: 'https://images.unsplash.com/photo-1631452180519-c014fe946bc7?w=600'
  },
  {
  name: 'Chicken Biryani',
  price: 240,
  desc: 'Aromatic rice with chicken.',
  image: 'https://images.pexels.com/photos/12737656/pexels-photo-12737656.jpeg?auto=compress&cs=tinysrgb&w=600'
},
  {
    name: 'Golgappa',
    price: 40,
    desc: 'Crispy spicy street food.',
    image: 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600'
  },
  {
    name: 'Cold Coffee',
    price: 99,
    desc: 'Creamy chilled coffee.',
    image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600'
  }
];

chefs = [
  {
    name: 'Rahul Chef',
    role: 'Indian Food Expert',
    image: 'https://images.unsplash.com/photo-1577219491135-ce391730fb2c?w=600'
  },
  {
    name: 'Aman Chef',
    role: 'Fast Food Specialist',
    image: 'https://images.unsplash.com/photo-1583394293214-28ded15ee548?w=600'
  },
  {
    name: 'Priya Chef',
    role: 'Street Food Master',
    image: 'https://images.unsplash.com/photo-1607631568010-a87245c0daf8?w=600'
  }
];
}
