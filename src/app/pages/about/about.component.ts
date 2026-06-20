import { Component } from '@angular/core';

@Component({
  selector: 'app-about',
  templateUrl: './about.component.html',
  styleUrls: ['./about.component.scss']
})
export class AboutComponent {

  features = [
    {
      icon: 'bi bi-truck',
      title: 'Fast Delivery',
      desc: 'Fresh food fast delivery ke sath ghar tak.'
    },
    {
      icon: 'bi bi-cup-hot',
      title: 'Fresh Food',
      desc: 'Daily fresh ingredients se food prepare hota hai.'
    },
    {
      icon: 'bi bi-calendar-heart',
      title: 'Party Booking',
      desc: 'Birthday aur family party booking available.'
    },
    {
      icon: 'bi bi-star-fill',
      title: 'Best Taste',
      desc: 'Restaurant style premium taste aur quality.'
    }
  ];

   stats = [
    { target: 10, current: 0, suffix: '+', title: 'Years Experience' },
    { target: 50, current: 0, suffix: '+', title: 'Food Items' },
    { target: 5000, current: 0, suffix: '+', title: 'Happy Customers' },
    { target: 4.9, current: 0, suffix: '', title: 'Customer Rating' }
  ];

  ngOnInit(): void {
    this.startCounter();
  }

  startCounter() {
    this.stats.forEach((stat) => {
      let count = 0;
      const speed = 40;
      const increment = stat.target / 80;

      const counter = setInterval(() => {
        count += increment;

        if (count >= stat.target) {
          stat.current = stat.target;
          clearInterval(counter);
        } else {
          stat.current = stat.target === 4.9
            ? Number(count.toFixed(1))
            : Math.floor(count);
        }
      }, speed);
    });
  }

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
