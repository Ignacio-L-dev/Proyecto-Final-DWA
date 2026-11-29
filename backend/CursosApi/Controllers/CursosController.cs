using CursosApi.Models;
using CursosApi.Services;
using Microsoft.AspNetCore.Mvc;

namespace CursosApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class CursosController : ControllerBase
{
    private readonly CursoService _cursoService;

    // Inyección de dependencias: el servicio llega por el constructor
    public CursosController(CursoService cursoService)
    {
        _cursoService = cursoService;
    }

    // GET /api/cursos
    [HttpGet]
    public ActionResult<List<Curso>> Get()
    {
        return Ok(_cursoService.ObtenerTodos());
    }

    // GET /api/cursos/{id}
    [HttpGet("{id}")]
    public ActionResult<Curso> GetById(int id)
    {
        var curso = _cursoService.ObtenerPorId(id);
        if (curso == null)
        {
            return NotFound(new { mensaje = $"No existe un curso con id {id}" });
        }
        return Ok(curso);
    }

    // POST /api/cursos
    [HttpPost]
    public ActionResult<Curso> Post([FromBody] Curso curso)
    {
        var creado = _cursoService.Agregar(curso);
        return CreatedAtAction(nameof(GetById), new { id = creado.Id }, creado);
    }

    // PUT /api/cursos/{id}
    [HttpPut("{id}")]
    public ActionResult<Curso> Put(int id, [FromBody] Curso curso)
    {
        var actualizado = _cursoService.Actualizar(id, curso);
        if (actualizado == null)
        {
            return NotFound(new { mensaje = $"No existe un curso con id {id}" });
        }
        return Ok(actualizado);
    }

    // DELETE /api/cursos/{id}
    [HttpDelete("{id}")]
    public IActionResult Delete(int id)
    {
        var eliminado = _cursoService.Eliminar(id);
        if (!eliminado)
        {
            return NotFound(new { mensaje = $"No existe un curso con id {id}" });
        }
        return NoContent();
    }
}
