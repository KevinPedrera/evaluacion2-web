import { Component, inject } from '@angular/core';
import { AuthService } from '../../services/auth-service';
import { Router, RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-login',
  imports: [FormsModule, RouterModule],
  templateUrl: './login.html',
  styleUrl: './login.css',
})
export class Login {
private authService = inject(AuthService);
  private router = inject(Router);

  username = '';
  password = '';

  iniciarSesion() {
    this.authService.login(this.username, this.password).subscribe({
      next: (success) => {
        if (success) {
          alert('Bienvenidos al sistema');
          this.router.navigate(['/staff']);
        } else {
          alert('Usuario o contraseña incorrectos');
        }
      },
      error: (err) => {
        console.error('Error en el login:', err);
        alert('Error conectando con la base de datos.');
      }
    });
  }
}
