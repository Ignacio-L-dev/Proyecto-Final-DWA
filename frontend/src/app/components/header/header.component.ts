import { Component } from '@angular/core';

@Component({
  selector: 'app-header',
  standalone: true,
  templateUrl: './header.component.html'
})
export class HeaderComponent {
  titulo = 'Sistema de Gestión de Cursos';
  subtitulo = 'Proyecto Integrador del Primer Parcial - Desarrollo de Aplicaciones Web Avanzado';
}
