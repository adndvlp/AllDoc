using System.Security.Claims;
using System.Text.Json.Serialization;
using Microsoft.AspNetCore.Antiforgery;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Identity;
using Microsoft.EntityFrameworkCore;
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
    .Validate(options => !string.IsNullOrWhiteSpace(options.Heading), "Configura un encabezado.")
    .ValidateOnStart();
builder.Services.AddDbContext<TodoDbContext>(options =>
    options.UseSqlite(builder.Configuration.GetConnectionString("Todo")
        ?? throw new InvalidOperationException("Configura ConnectionStrings:Todo.")));
builder.Services.AddScoped<TodoService>();
builder.Services.AddIdentity<IdentityUser<int>, IdentityRole<int>>(options => options.Password.RequiredLength = 12)
    .AddEntityFrameworkStores<TodoDbContext>();
builder.Services.ConfigureApplicationCookie(options =>
{
    options.LoginPath = "/cuenta/entrar";
    options.Cookie.Name = "AllDoc.TodoWeb";
    options.Events.OnRedirectToAccessDenied = context =>
    {
        context.Response.StatusCode = StatusCodes.Status403Forbidden;
        return Task.CompletedTask;
    };
});
builder.Services.AddAuthorization(options =>
    options.AddPolicy(TodoAccess.EditPolicy, policy => policy.RequireRole(TodoAccess.EditorRole)));
builder.Services.AddAntiforgery(options => options.HeaderName = TodoAccess.AntiforgeryHeader);
builder.Services.AddDataProtection().SetApplicationName("AllDoc.TodoWeb").PersistKeysToFileSystem(
    new DirectoryInfo(Path.Combine(builder.Environment.ContentRootPath, ".keys")));

var app = builder.Build();
await using (var scope = app.Services.CreateAsyncScope())
{
    var database = scope.ServiceProvider.GetRequiredService<TodoDbContext>();
    await database.Database.MigrateAsync();
    await TodoAccounts.ProvisionAsync(scope.ServiceProvider, app.Configuration);
}
app.UseExceptionHandler();
app.UseStatusCodePages();
app.UseRouting();
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/", () => TypedResults.Redirect("/todo"));
app.MapGet("/health", () => TypedResults.Text("ok"));
app.MapControllers();

const string tasksPath = "/api/todo";
var api = app.MapGroup(tasksPath).DisableCookieRedirect().RequireAuthorization();
api.MapGet("/antiforgery", (HttpContext context, IAntiforgery antiforgery) =>
    TypedResults.Ok(new { requestToken = antiforgery.GetAndStoreTokens(context).RequestToken }));
api.MapGet("/", async (ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>
    TypedResults.Ok(await tasks.ListAsync(TodoAccess.OwnerId(user), token)));
api.MapGet("/{id:int}", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>
    await tasks.FindAsync(TodoAccess.OwnerId(user), id, token) is { } task ? Results.Ok(task) : Results.NotFound());

var edits = api.MapGroup("").RequireAuthorization(TodoAccess.EditPolicy).AddEndpointFilter<TodoAntiforgeryFilter>();
edits.MapPost("/", async (CreateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>
{
    var task = await tasks.CreateAsync(TodoAccess.OwnerId(user), input, token);
    return TypedResults.Created($"{tasksPath}/{task.Id}", task);
});
edits.MapPut("/{id:int}", async (int id, UpdateTodoDto input, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>
    await tasks.UpdateAsync(TodoAccess.OwnerId(user), id, input, token) ? Results.NoContent() : Results.NotFound());
edits.MapDelete("/{id:int}", async (int id, ClaimsPrincipal user, TodoService tasks, CancellationToken token) =>
    await tasks.DeleteAsync(TodoAccess.OwnerId(user), id, token) ? Results.NoContent() : Results.NotFound());

app.Run();

public partial class Program { }
