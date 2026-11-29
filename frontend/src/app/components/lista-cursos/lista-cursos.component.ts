import { Component, EventEmitter, Input, Output } from '@angular/core';
import { NgFor, NgIf } from '@angular/common';
import { Curso } from '../../models/curso';

@Component({
  selector: 'app-lista-cursos',
  standalone: true,
  imports: [NgFor, NgIf],
  templateUrl: './lista-cursos.component.html'
})
export class ListaCursosComponent {
  @Input() cursos: Curso[] = [];
  @Output() eliminar = new EventEmitter<number>();
  @Output() cambiarEstado = new EventEmitter<number>();

  onEliminar(id: number): void {
    this.eliminar.emit(id);
  }

  onCambiarEstado(id: number): void {
    this.cambiarEstado.emit(id);
  }
}
