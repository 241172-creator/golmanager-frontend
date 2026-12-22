import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { PartidoService } from '../../services/partido';
import { Partido } from '../../models/golmanager.model';

@Component({
  selector: 'app-partidos',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './partidos.html'
})
export class Partidos implements OnInit {
  lista: Partido[] = [];
  nuevo: Partido = {
    equipoLocalId: 1,
    equipoVisitanteId: 2,
    fecha: '',
    golesLocal: 0,
    golesVisitante: 0
  };

  constructor(private service: PartidoService, private cdr: ChangeDetectorRef) {}

  ngOnInit() { this.cargar(); }

  cargar() {
    this.service.listar().subscribe(res => {
      this.lista = res.data;
      this.cdr.detectChanges();
    });
  }

  registrar() {
    if (!this.nuevo.fecha) {
      alert('Por favor, seleccione la fecha del partido.');
      return;
    }
    if (confirm('¿Desea guardar este partido?')) {
      this.service.guardar(this.nuevo).subscribe(() => {
        alert('Partido guardado correctamente.');
        this.cargar();
        this.nuevo = {
          equipoLocalId: 1,
          equipoVisitanteId: 2,
          fecha: '',
          golesLocal: 0,
          golesVisitante: 0
        };
      });
    }
  }

  borrar(id?: number) {
    if (id && confirm('¿Está seguro de eliminar este partido?')) {
      this.service.eliminar(id).subscribe(() => {
        alert('Partido eliminado correctamente.');
        this.cargar();
      });
    }
  }
}