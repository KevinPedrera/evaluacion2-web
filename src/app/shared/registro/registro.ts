import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';
import { Component, inject } from '@angular/core';
import { FormBuilder, FormsModule, Validators } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-registro',
  imports: [FormsModule,CommonModule, RouterModule],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
private http = inject(HttpClient);
  private apiUrl = 'https://69991af59a9ce1d259f130f8.mockapi.io/api1/usuarios';

  username = '';
  password = '';
  mensajeExito = '';

  registrar(): void {
    const nuevoUsuario = {
      username: this.username.trim(),
      password: this.password.trim(),
    };

    this.http.post(this.apiUrl, nuevoUsuario, {
      headers: { 'Content-Type': 'application/json' }
    })
    .subscribe({
      next: () => {
        this.mensajeExito = '¡Usuario registrado con éxito!';
        this.username = '';
        this.password = '';
        setTimeout(() => this.mensajeExito = '', 3000);
      },
      error: (err) => {
        console.error('Error en el registro', err);
      }
    });
  }
}
