import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
isLogin = true;

  showPassword = false;

  submitted = false;

  loginForm: FormGroup;

  signupForm: FormGroup;

  constructor(private fb: FormBuilder) {

    this.loginForm = this.fb.group({

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      password: [
        '',
        Validators.required
      ]

    });

    this.signupForm = this.fb.group({

      name: ['', Validators.required],

      email: [
        '',
        [
          Validators.required,
          Validators.email
        ]
      ],

      mobile: [
        '',
        [
          Validators.required,
          Validators.pattern('^[0-9]{10}$')
        ]
      ],

      password: [
        '',
        Validators.required
      ]

    });

  }

  switchForm(value: boolean) {
    this.isLogin = value;
  }

  togglePassword() {
    this.showPassword = !this.showPassword;
  }

  loginUser() {

    this.submitted = true;

    if (this.loginForm.valid) {

      alert('Login Successful 🎉');

      console.log(this.loginForm.value);

      this.loginForm.reset();

    }

  }

  signupUser() {

    if (this.signupForm.valid) {

      alert('Account Created Successfully 🎉');

      console.log(this.signupForm.value);

      this.signupForm.reset();

      this.isLogin = true;

    }

  }
}
