import { Component, inject, model } from '@angular/core';
import { FuturamaService } from '../../services/futurama-service';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-staff',
  imports: [CommonModule, RouterModule],
  templateUrl: './staff.html',
  styleUrl: './staff.css',
})
export class Staff {
  private futuramaService = inject(FuturamaService);
  personajes: any[] = [];

  ngOnInit() {
    this.futuramaService.getPersonajes().subscribe((res: any) => {
      this.personajes = res.items;
    });
  }
}
