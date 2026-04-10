import { Component } from '@angular/core';
import {FormsModule, NgForm, ReactiveFormsModule} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {AuthService, RegisterRequest} from '../../../services/auth.service';
import {NgIf} from '@angular/common';

@Component({
  selector: 'app-signup',
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterLink,
    NgIf
  ],
  templateUrl: './signup.html',
  styleUrl: './signup.scss',
})
export class Signup {
  signupModel = {
    username: '',
    password: '',
    confirmPassword: '',
    role: 'Users'
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    if (this.signupModel.password !== this.signupModel.confirmPassword) {
      alert('Passwords do not match');
      return;
    }

    const registerData: RegisterRequest = {
      username: this.signupModel.username,
      password: this.signupModel.password,
      role: this.signupModel.role
    };

    this.authService.register(registerData).subscribe({
      next: (response) => {
        console.log('Signup successful', response);
        alert('Account created successfully! Please sign in.');
        this.router.navigate(['/signin']);
        form.reset();
      },
      error: (err) => {
        console.error('Signup error', err);
        alert(err.error?.message || 'Registration failed. Please try again.');
      }
    });
  }
}
