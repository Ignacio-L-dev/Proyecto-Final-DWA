using CursosApi.Services;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();

// Singleton: la lista en memoria debe conservarse entre peticiones
builder.Services.AddSingleton<CursoService>();

var app = builder.Build();

app.MapControllers();

app.Run();
