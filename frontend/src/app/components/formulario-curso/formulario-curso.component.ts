import { Component, EventEmitter, Output } from '@angular/core';
import { NgIf } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-formulario-curso',
  standalone: true,
  imports: [FormsModule, NgIf],
  templateUrl: './formulario-curso.component.html'
})
export class FormularioCursoComponent {
  @Output() guardar = new EventEmitter<{ nombre: string; docente: string; activo: boolean }>();

  nombre = '';
  docente = '';
  activo = true;
  mostrarError = false;

  onGuardar(): void {
    if (this.nombre.trim() === '' || this.docente.trim() === '') {
      this.mostrarError = true;
      return;
    }

    this.guardar.emit({
      nombre: this.nombre.trim(),
      docente: this.docente.trim(),
      activo: this.activo
    });

    this.nombre = '';
    this.docente = '';
    this.activo = true;
    this.mostrarError = false;
  }
}
