import { Component } from '@angular/core';

@Component({
  selector: 'app-footer',
  standalone: true,
  templateUrl: './footer.component.html'
})
export class FooterComponent {
  texto = 'Sistema de Gestión de Cursos - Desarrollo de Aplicaciones Web Avanzado';
  anio = new Date().getFullYear();
}
