import { Component } from '@angular/core';
import {FormsModule, NgForm} from '@angular/forms';
import {Router, RouterLink} from '@angular/router';
import {NgIf} from '@angular/common';
import {AuthService, LoginRequest} from '../../../services/auth.service';

@Component({
  selector: 'app-signin',
  imports: [
    FormsModule,
    RouterLink,
    NgIf
  ],
  templateUrl: './signin.html',
  styleUrl: './signin.scss',
})
export class Signin {
// Model for template-driven form
  loginModel = {
    username: '',
    password: ''
  };

  constructor(
    private authService: AuthService,
    private router: Router
  ) {}

  onSubmit(form: NgForm) {
    if (form.invalid) return;

    const loginData: LoginRequest = {
      username: this.loginModel.username,
      password: this.loginModel.password
    };

    this.authService.login(loginData).subscribe({
      next: (response: any) => {
        console.log('Login SUCCESS', response);

        // Save the token to localStorage
        if (response.token) {
          this.authService.saveToken(response.token);
          console.log('Token saved:', this.authService.getToken());
        }

        alert('Login successful!');
        this.router.navigate(['/dashboard']);
        form.reset();
      },
      error: (err) => {
        console.error('Login error', err);
        alert(err.error?.message || 'Invalid username or password');
      }
    });
  }
}
