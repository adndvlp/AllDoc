using System.Text.Json.Serialization;
using Microsoft.EntityFrameworkCore;
using Todo.Core;
using Todo.Web.Data;
using Todo.Web.Models;
using Todo.Web.Services;

var builder = WebApplication.CreateBuilder(args);
builder.Services.AddControllersWithViews();
builder.Services.AddProblemDetails();
builder.Services.AddValidation();
builder.Services.Configure<RouteHandlerOptions>(options => options.ThrowOnBadRequest = false);
builder.Services.ConfigureHttpJsonOptions(options =>
    options.SerializerOptions.UnmappedMemberHandling = JsonUnmappedMemberHandling.Disallow);

builder.Services.AddOptions<TodoOptions>()
    .BindConfiguration("Todo")
    .Validate(options => SeedData.Users.Any(user => user.Id == options.DemoUserId)
        && !string.IsNullOrWhiteSpace(options.Heading), "Configura un usuario de la semilla y un encabezado.")
    .ValidateOnStart();
builder.Services.AddDbContext<TodoDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Todo")
        ?? throw new InvalidOperationException("Configura ConnectionStrings:Todo.")));
builder.Services.AddScoped<TodoService>();

var app = builder.Build();
await using (var scope = app.Services.CreateAsyncScope())
{
    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();
    await database.Database.MigrateAsync();
}
app.UseExceptionHandler();
app.UseStatusCodePages();

app.MapGet("/", () => TypedResults.Redirect("/todo"));
app.MapGet("/health", () => TypedResults.Text("ok"));
app.MapControllers();

const string tasksPath = "/api/todo";
var api = app.MapGroup(tasksPath);
api.MapGet("/", async (TodoService tasks, CancellationToken token) => TypedResults.Ok(await tasks.ListAsync(token)));
api.MapGet("/{id:int}", async (int id, TodoService tasks, CancellationToken token) =>
    await tasks.FindAsync(id, token) is { } task ? Results.Ok(task) : Results.NotFound());
api.MapPost("/", async (CreateTodoDto input, TodoService tasks, CancellationToken token) =>
{
    var task = await tasks.CreateAsync(input, token);
    return TypedResults.Created($"{tasksPath}/{task.Id}", task);
});
api.MapPut("/{id:int}", async (int id, UpdateTodoDto input, TodoService tasks, CancellationToken token) =>
    await tasks.UpdateAsync(id, input, token) ? Results.NoContent() : Results.NotFound());
api.MapDelete("/{id:int}", async (int id, TodoService tasks, CancellationToken token) =>
    await tasks.DeleteAsync(id, token) ? Results.NoContent() : Results.NotFound());

app.Run();

public partial class Program { }
