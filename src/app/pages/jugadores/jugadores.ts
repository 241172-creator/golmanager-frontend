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
  suspendidos: number[] = [];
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
    if (!this.nuevo.nombre.trim()) {
      alert('Por favor, ingrese el nombre del jugador.');
      return;
    }
    if (confirm(`¿Desea guardar al jugador "${this.nuevo.nombre}"?`)) {
      this.service.guardar(this.nuevo).subscribe(() => {
        alert('Jugador guardado correctamente.');
        this.cargar();
        this.nuevo = { nombre: '', edad: 18, equipoId: 1 };
      });
    }
  }

  suspender(j: Jugador) {
    if (!j.id) return;
    if (this.suspendidos.includes(j.id)) {
      if (confirm(`¿Desea habilitar nuevamente al jugador "${j.nombre}"?`)) {
        this.suspendidos = this.suspendidos.filter(id => id !== j.id);
      }
    } else {
      if (confirm(`¿Desea suspender al jugador "${j.nombre}"?`)) {
        this.suspendidos.push(j.id);
        alert(`El jugador "${j.nombre}" ha sido suspendido.`);
      }
    }
  }

  estaSuspendido(id?: number): boolean {
    return id ? this.suspendidos.includes(id) : false;
  }

  borrar(id?: number) {
    if (id && confirm('¿Está seguro de eliminar a este jugador?')) {
      this.service.eliminar(id).subscribe(() => {
        alert('Jugador eliminado correctamente.');
        this.cargar();
      });
    }
  }
}