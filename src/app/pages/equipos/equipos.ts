import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { EquipoService } from '../../services/equipo';
import { Equipo } from '../../models/golmanager.model';

@Component({
  selector: 'app-equipos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './equipos.html'
})
export class Equipos implements OnInit {
  lista: Equipo[] = [];
  nuevo: Equipo = { nombre: '', ciudad: '' };

  constructor(private service: EquipoService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.cargar(); }

  cargar() {
    this.service.listar().subscribe(res => {
      this.lista = res.data;
      this.cdr.detectChanges();
    });
  }

  registrar() {
    this.service.guardar(this.nuevo).subscribe(() => {
      this.cargar();
      this.nuevo = { nombre: '', ciudad: '' };
    });
  }
}