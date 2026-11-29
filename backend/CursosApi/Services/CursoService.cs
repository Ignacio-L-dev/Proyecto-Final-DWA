using CursosApi.Models;

namespace CursosApi.Services;

public class CursoService
{
    // Lista en memoria con 3 cursos iniciales
    private readonly List<Curso> _cursos = new()
    {
        new Curso { Id = 1, Nombre = "Desarrollo de Aplicaciones Web Avanzado", Docente = "Ing. Carlos Mendoza", Activo = true },
        new Curso { Id = 2, Nombre = "Bases de Datos", Docente = "Ing. Laura Vera", Activo = true },
        new Curso { Id = 3, Nombre = "Programación Orientada a Objetos", Docente = "Ing. Pedro Salazar", Activo = false }
    };

    private int _siguienteId = 4;

    public List<Curso> ObtenerTodos()
    {
        return _cursos;
    }

    public Curso? ObtenerPorId(int id)
    {
        return _cursos.FirstOrDefault(c => c.Id == id);
    }

    public Curso Agregar(Curso curso)
    {
        curso.Id = _siguienteId++;
        _cursos.Add(curso);
        return curso;
    }

    public Curso? Actualizar(int id, Curso cursoActualizado)
    {
        var curso = ObtenerPorId(id);
        if (curso == null)
        {
            return null;
        }

        curso.Nombre = cursoActualizado.Nombre;
        curso.Docente = cursoActualizado.Docente;
        curso.Activo = cursoActualizado.Activo;
        return curso;
    }

    public bool Eliminar(int id)
    {
        var curso = ObtenerPorId(id);
        if (curso == null)
        {
            return false;
        }

        _cursos.Remove(curso);
        return true;
    }
}
