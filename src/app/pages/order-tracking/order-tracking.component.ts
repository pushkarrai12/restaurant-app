import { Component } from '@angular/core';

@Component({
  selector: 'app-order-tracking',
  templateUrl: './order-tracking.component.html',
  styleUrls: ['./order-tracking.component.scss']
})
export class OrderTrackingComponent {
 currentStep = 0;
  minutesLeft = 30;

  trackingSteps = [
    {
      title: 'Order Confirmed',
      time: '10:10 PM',
      icon: 'bi bi-check-circle-fill'
    },
    {
      title: 'Preparing Food',
      time: '10:18 PM',
      icon: 'bi bi-fire'
    },
    {
      title: 'Out For Delivery',
      time: '10:35 PM',
      icon: 'bi bi-bicycle'
    },
    {
      title: 'Delivered',
      time: 'Soon',
      icon: 'bi bi-house-check-fill'
    }
  ];

  ngOnInit(): void {
    this.autoTrack();
  }

  autoTrack() {
    setInterval(() => {
      if (this.currentStep < this.trackingSteps.length - 1) {
        this.currentStep++;
      }

      if (this.minutesLeft > 5) {
        this.minutesLeft -= 5;
      }
    }, 3000);
  }
}
