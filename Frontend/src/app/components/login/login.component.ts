import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { AuthService } from '../../services/auth.service';

@Component({
    selector: 'app-login',
    standalone: true,
    imports: [CommonModule, FormsModule, RouterModule],
    template: `
    <div class="login-container">
      <div class="login-card">
        <h2>Login</h2>
        <form (ngSubmit)="onLogin()">
          <div class="form-group">
            <label for="username">Username</label>
            <input type="text" id="username" [(ngModel)]="credentials.username" name="username" required>
          </div>
          <div class="form-group">
            <label for="password">Password</label>
            <input type="password" id="password" [(ngModel)]="credentials.password" name="password" required>
          </div>
          <button type="submit" class="btn-primary">Login</button>
          <p class="error" *ngIf="error">{{ error }}</p>
          <p class="register-link">Don't have an account? <a routerLink="/register">Register here</a></p>
        </form>
      </div>
    </div>
  `,
    styles: [`
    .login-container { display: flex; justify-content: center; align-items: center; height: 100vh; background: #f0f2f5; }
    .login-card { background: white; padding: 2rem; border-radius: 8px; box-shadow: 0 4px 6px rgba(0,0,0,0.1); width: 100%; max-width: 400px; }
    .form-group { margin-bottom: 1rem; }
    label { display: block; margin-bottom: 0.5rem; }
    input { width: 100%; padding: 0.75rem; border: 1px solid #ddd; border-radius: 4px; box-sizing: border-box; }
    .btn-primary { width: 100%; padding: 0.75rem; background: #007bff; color: white; border: none; border-radius: 4px; cursor: pointer; }
    .btn-primary:hover { background: #0056b3; }
    .error { color: red; margin-top: 1rem; text-align: center; }
    .register-link { margin-top: 1rem; text-align: center; font-size: 0.9rem; }
  `]
})
export class LoginComponent {
    credentials = { username: '', password: '' };
    error = '';

    constructor(private authService: AuthService, private router: Router) { }

    onLogin() {
        this.authService.login(this.credentials).subscribe({
            next: () => this.router.navigate(['/todos']),
            error: (err) => this.error = 'Invalid credentials'
        });
    }
}
