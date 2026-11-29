import { Component } from '@angular/core';
import { HeaderComponent } from './components/header/header.component';
import { ListaCursosComponent } from './components/lista-cursos/lista-cursos.component';
import { FormularioCursoComponent } from './components/formulario-curso/formulario-curso.component';
import { FooterComponent } from './components/footer/footer.component';
import { Curso } from './models/curso';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [HeaderComponent, ListaCursosComponent, FormularioCursoComponent, FooterComponent],
  templateUrl: './app.component.html'
})
export class AppComponent {
  cursos: Curso[] = [
    { id: 1, nombre: 'Desarrollo de Aplicaciones Web Avanzado', docente: 'Ing. Carlos Mendoza', activo: true },
    { id: 2, nombre: 'Bases de Datos', docente: 'Ing. Laura Vera', activo: true },
    { id: 3, nombre: 'Programación Orientada a Objetos', docente: 'Ing. Pedro Salazar', activo: false }
  ];

  private siguienteId = 4;

  agregarCurso(datos: { nombre: string; docente: string; activo: boolean }): void {
    this.cursos.push({ id: this.siguienteId++, ...datos });
  }

  eliminarCurso(id: number): void {
    this.cursos = this.cursos.filter((c) => c.id !== id);
  }

  cambiarEstado(id: number): void {
    const curso = this.cursos.find((c) => c.id === id);
    if (curso) {
      curso.activo = !curso.activo;
    }
  }
}
