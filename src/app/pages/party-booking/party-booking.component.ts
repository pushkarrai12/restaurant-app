import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-party-booking',
  templateUrl: './party-booking.component.html',
  styleUrls: ['./party-booking.component.scss']
})
export class PartyBookingComponent {

  partyForm: FormGroup;
  submitted = false;

  packages = [
    {
      name: 'Basic Birthday Package',
      price: 1999,
      desc: 'Small birthday celebration ke liye perfect.',
      items: ['Balloon Decoration', 'Table Setup', 'Welcome Drink']
    },
    {
      name: 'Premium Party Package',
      price: 3999,
      desc: 'Family aur friends party ke liye best.',
      items: ['Theme Decoration', 'Cake Setup', 'Music', 'Photo Corner']
    },
    {
      name: 'Royal Celebration Package',
      price: 6999,
      desc: 'Premium celebration aur large party ke liye.',
      items: ['Royal Decoration', 'Cake Setup', 'DJ Music', 'Photography']
    }
  ];

  constructor(
    private fb: FormBuilder,
    private router: Router
  ) {
    this.partyForm = this.fb.group({
      name: ['', Validators.required],
      mobile: ['', [Validators.required, Validators.pattern('^[0-9]{10}$')]],
      date: ['', Validators.required],
      time: ['', Validators.required],
      package: ['', Validators.required],
      guests: ['', Validators.required],
      decoration: [false],
      cake: [false],
      music: [false],
      photo: [false],
      message: ['']
    });
  }

  selectPackage(packageName: string) {
    this.partyForm.patchValue({
      package: packageName
    });
  }

  submitPartyBooking() {
    this.submitted = true;

    if (this.partyForm.valid) {
      alert('Party Booking Request Sent Successfully 🎉');

      console.log(this.partyForm.value);

      this.partyForm.reset();
      this.submitted = false;

      this.router.navigate(['/party-booking-success']);
    }
  }
}