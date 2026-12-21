import { Component, OnInit, ChangeDetectorRef } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GolService } from '../../services/gol';
import { GoleadorDTO } from '../../models/golmanager.model';

@Component({
  selector: 'app-goleadores',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './goleadores.html'
})
export class Goleadores implements OnInit {
  lista: GoleadorDTO[] = [];

  constructor(private service: GolService, private cdr: ChangeDetectorRef) {}

  ngOnInit() {
    this.service.listarGoleadores().subscribe(res => {
      this.lista = res.data;
      this.cdr.detectChanges();
    });
  }
}