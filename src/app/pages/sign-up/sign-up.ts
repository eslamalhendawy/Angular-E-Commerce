import { Component, inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { RouterLink } from '@angular/router';

@Component({
  imports: [ReactiveFormsModule, RouterLink],
  selector: 'app-sign-up',
  styleUrl: './sign-up.css',
  templateUrl: './sign-up.html',
})
export class SignUp {
  userRegister: FormGroup;
  fb = inject(FormBuilder);

  constructor() {
    this.userRegister = this.fb.group({
      name: ['', [Validators.required, Validators.pattern('^[a-zA-Z ]+$')]],
      email: [
        '',
        [
          Validators.required,
          Validators.pattern('^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$'),
        ],
      ],
      password: ['', [Validators.required, Validators.pattern('^.{6,}$')]],
      address: this.fb.group({
        city: ['', Validators.required],
        street: ['', Validators.required],
      }),
      gender: ['', Validators.required],
    });
  }

  get name() {
    return this.userRegister.get('name');
  }

  get email() {
    return this.userRegister.get('email');
  }

  get password() {
    return this.userRegister.get('password');
  }

  get address() {
    return this.userRegister.get('address') as FormGroup;
  }

  get city() {
    return this.address.get('city');
  }

  get street() {
    return this.address.get('street');
  }

  get gender() {
    return this.userRegister.get('gender');
  }
}
