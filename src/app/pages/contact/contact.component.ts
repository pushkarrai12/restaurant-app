import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-contact',
  templateUrl: './contact.component.html',
  styleUrls: ['./contact.component.scss']
})
export class ContactComponent {
 bookingForm: FormGroup;

  submitted = false;

  constructor(private fb: FormBuilder) {

    this.bookingForm = this.fb.group({

      name: ['', Validators.required],

      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ],

      date: ['', Validators.required],

      time: ['', Validators.required],

      guests: ['', Validators.required],

      birthday: [false],

      cake: [false],

      music: [false]

    });

  }

  submitForm() {

    this.submitted = true;

    if (this.bookingForm.valid) {

      console.log(this.bookingForm.value);

      alert('Table Booked Successfully 🔥');

      this.bookingForm.reset();

      this.submitted = false;

    }

  }
}
