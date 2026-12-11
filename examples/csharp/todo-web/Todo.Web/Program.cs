using System.Text.Json.Serialization;
using Todo.Core;
using Todo.Core.Services;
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
builder.Services.AddSingleton<ITodoService>(_ => SeedData.Create());
builder.Services.AddSingleton<TodoService>();

var app = builder.Build();
app.UseExceptionHandler();
app.UseStatusCodePages();

app.MapGet("/", () => TypedResults.Redirect("/todo"));
app.MapGet("/health", () => TypedResults.Text("ok"));
app.MapControllers();

const string tasksPath = "/api/todo";
var api = app.MapGroup(tasksPath);
api.MapGet("/", (TodoService tasks) => TypedResults.Ok(tasks.List()));
api.MapGet("/{id:int}", (int id, TodoService tasks) =>
    tasks.Find(id) is { } task ? Results.Ok(task) : Results.NotFound());
api.MapPost("/", (CreateTodoDto input, TodoService tasks) =>
{
    var task = tasks.Create(input);
    return TypedResults.Created($"{tasksPath}/{task.Id}", task);
});

app.Run();

public partial class Program { }
