import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-checkout',
  templateUrl: './checkout.component.html',
  styleUrls: ['./checkout.component.scss']
})
export class CheckoutComponent {

  checkoutForm: FormGroup;

  submitted = false;
  orderSuccess = false;

  promoCode = '';
  discount = 0;
  deliveryCharge = 40;

  cartItems = [
    {
      name: 'Cheese Pizza',
      price: 199,
      qty: 2,
      image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=500'
    },
    {
      name: 'Burger',
      price: 99,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?w=500'
    },
    {
      name: 'Cold Coffee',
      price: 99,
      qty: 1,
      image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=500'
    }
  ];

  constructor(private fb: FormBuilder) {
    this.checkoutForm = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      address: ['', Validators.required],
      city: ['', Validators.required],
      pincode: ['', [Validators.required, Validators.pattern('^[0-9]{6}$')]],
      payment: ['Cash on Delivery', Validators.required]
    });
  }

  getSubtotal() {
    return this.cartItems.reduce((total, item) => total + item.price * item.qty, 0);
  }

  getTotal() {
    return this.getSubtotal() + this.deliveryCharge - this.discount;
  }

  applyPromo() {
    if (this.promoCode.toUpperCase() === 'FOOD50') {
      this.discount = 50;
      alert('Promo Code Applied');
    } else {
      this.discount = 0;
      alert('Invalid Promo Code');
    }
  }

  placeOrder() {
    this.submitted = true;

    if (this.checkoutForm.valid) {
      this.orderSuccess = true;
      this.checkoutForm.reset();
      this.submitted = false;
    }
  }
}
