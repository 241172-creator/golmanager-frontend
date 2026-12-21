import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { JugadorService } from '../../services/jugador';
import { Jugador } from '../../models/golmanager.model';

@Component({
  selector: 'app-jugadores',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './jugadores.html'
})
export class Jugadores implements OnInit {
  lista: Jugador[] = [];
  nuevo: Jugador = { nombre: '', edad: 18, equipoId: 1 };

  constructor(private service: JugadorService, private cdr: ChangeDetectorRef) {}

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
      this.nuevo = { nombre: '', edad: 18, equipoId: 1 };
    });
  }
}