import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-register',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    template: `
    <div class="register-container">
      <div class="register-card">
        <h2>Register</h2>
        <form (ngSubmit)="onRegister()">
          <div class="form-group">
            <label for="username">Username</label>
            <input type="text" id="username" [(ngModel)]="user.username" name="username" required>
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" [(ngModel)]="user.password" name="password" required>
          </div>
          <button type="submit" class="btn-primary">Register</button>
          <p class="error" *ngIf="error">{{ error }}</p>
          <p class="login-link">Already have an account? <a routerLink="/login">Login here</a></p>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .register-container { display: flex; justify-content: center; align-items: center; height: 100vh; background: #f0f2f5; }
    .register-card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 100%; max-width: 400px; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
    input { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
    .btn-primary { width: 100%; padding: 0.75rem; background: #28a745; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .btn-primary:hover { background: #218838; }
    .error { color: red; margin-top: 1rem; text-align: center; }
    .login-link { margin-top: 1rem; text-align: center; font-size: 0.9rem; }
  `]
})
export class RegisterComponent {
    user = { username: '', password: '' };
    error = '';

    constructor(private authService: AuthService, private router: Router) { }

    onRegister() {
        this.authService.register(this.user).subscribe({
            next: () => this.router.navigate(['/login']),
            error: (err) => this.error = 'Registration failed. User may already exist.'
        });
    }
}
