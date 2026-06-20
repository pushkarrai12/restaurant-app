import { Component } from '@angular/core';

@Component({
  selector: 'app-order-success',
  templateUrl: './order-success.component.html',
  styleUrls: ['./order-success.component.scss']
})
export class OrderSuccessComponent {
orderId = 'FD' + Math.floor(100000 + Math.random() * 900000);

}
