using System.Net;
using System.Net.Http.Json;
using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Infrastructure;
using Microsoft.EntityFrameworkCore.Migrations;
using Todo.Core.Models;
using Todo.Web.Data;
using Todo.Web.Models;
using Todo.Web.Services;
using Xunit;

namespace Todo.Web.Tests;

public sealed class TodoSecurityTests : IDisposable
{
    private readonly TodoDatabase database = new();

    [Fact]
    public async Task AnonymousClientsGetApiUnauthorizedAndMvcSignInRedirect()
    {
        using var client = database.App.CreateClient(new() { AllowAutoRedirect = false });
        using var list = await client.GetAsync("/api/todo");
        using var detail = await client.GetAsync("/api/todo/1");
        using var create = await client.PostAsJsonAsync("/api/todo", new { title = "Sin sesión" });
        using var page = await client.GetAsync("/todo");

        Assert.Equal(HttpStatusCode.Unauthorized, list.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, detail.StatusCode);
        Assert.Equal(HttpStatusCode.Unauthorized, create.StatusCode);
        Assert.Equal(HttpStatusCode.Redirect, page.StatusCode);
        var location = Assert.IsType<Uri>(page.Headers.Location);
        Assert.Equal("/cuenta/entrar", new Uri(client.BaseAddress!, location).AbsolutePath);
    }

    [Fact]
    public async Task ReadersCanListTheirTasksButCannotWriteWithAValidToken()
    {
        using var reader = await database.SignInAsync(database.App, "Eva");
        Assert.Empty((await reader.GetFromJsonAsync<TodoResponse[]>("/api/todo"))!);
        Assert.DoesNotContain("Completar", await reader.GetStringAsync("/todo"));
        using var create = await reader.PostAsJsonAsync("/api/todo", new { title = "Denegada" });
        using var update = await reader.PutAsJsonAsync("/api/todo/1", new { title = "Denegada", isDone = true });
        using var delete = await reader.DeleteAsync("/api/todo/1");
        using var form = new FormUrlEncodedContent(new Dictionary<string, string> { ["Title"] = "Denegada" });
        using var createPage = await reader.PostAsync("/todo/crear", form);
        using var completePage = await reader.PostAsync("/todo/1/completar", null);

        foreach (var response in new[] { create, update, delete, createPage, completePage })
            Assert.Equal(HttpStatusCode.Forbidden, response.StatusCode);
    }

    [Fact]
    public async Task AnEditorCannotReadOrMutateAnotherEditorsTask()
    {
        using var ana = await database.SignInAsync(database.App);
        using var luis = await database.SignInAsync(database.App, "Luis");
        const string path = "/api/todo/6";
        var original = Assert.IsType<TodoResponse>(await luis.GetFromJsonAsync<TodoResponse>(path));
        using var read = await ana.GetAsync(path);
        using var update = await ana.PutAsJsonAsync(path, new { title = "Ajena", isDone = true });
        using var delete = await ana.DeleteAsync(path);
        using var complete = await ana.PostAsync("/todo/6/completar", null);

        foreach (var response in new[] { read, update, delete, complete })
            Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
        Assert.Equal(original, await luis.GetFromJsonAsync<TodoResponse>(path));
    }

    [Theory]
    [InlineData(null)]
    [InlineData("token-alterado")]
    public async Task WritesWithoutAValidAntiforgeryTokenLeaveSqliteUnchanged(string? token)
    {
        using var editor = await database.SignInAsync(database.App);
        editor.DefaultRequestHeaders.Remove(TodoAccess.AntiforgeryHeader);
        if (token is not null) editor.DefaultRequestHeaders.Add(TodoAccess.AntiforgeryHeader, token);

        using var create = await editor.PostAsJsonAsync("/api/todo", new { title = "Sin token" });
        using var update = await editor.PutAsJsonAsync("/api/todo/1", new { title = "Sin token", isDone = true });
        using var delete = await editor.DeleteAsync("/api/todo/1");
        using var form = new FormUrlEncodedContent(new Dictionary<string, string> { ["Title"] = "Sin token" });
        using var createPage = await editor.PostAsync("/todo/crear", form);

        foreach (var response in new[] { create, update, delete, createPage })
            Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        var tasks = Assert.IsType<TodoResponse[]>(await editor.GetFromJsonAsync<TodoResponse[]>("/api/todo"));
        Assert.Equal(3, tasks.Length);
        Assert.Equal(new TodoResponse(1, "Leer", false), tasks[0]);
    }

    [Fact]
    public async Task RejectedSignInAndProtectedSignOutLeaveTheApiUnauthorized()
    {
        using var anonymous = database.App.CreateClient(new() { AllowAutoRedirect = false });
        using var badSignIn = await TodoDatabase.SubmitSignInAsync(anonymous, "Ana", "Credencial incorrecta");
        Assert.Equal(HttpStatusCode.Unauthorized, badSignIn.StatusCode);
        using var afterFailure = await anonymous.GetAsync("/api/todo");
        Assert.Equal(HttpStatusCode.Unauthorized, afterFailure.StatusCode);

        using var editor = await database.SignInAsync(database.App);
        editor.DefaultRequestHeaders.Remove(TodoAccess.AntiforgeryHeader);
        using var unprotected = await editor.PostAsync("/cuenta/salir", null);
        Assert.Equal(HttpStatusCode.BadRequest, unprotected.StatusCode);
        var token = await TodoDatabase.ReadFormTokenAsync(editor, "/todo");
        using var form = new FormUrlEncodedContent(new Dictionary<string, string> { ["__RequestVerificationToken"] = token });
        using var signOut = await editor.PostAsync("/cuenta/salir", form);
        Assert.Equal(HttpStatusCode.Redirect, signOut.StatusCode);
        using var afterSignOut = await editor.GetAsync("/api/todo");
        Assert.Equal(HttpStatusCode.Unauthorized, afterSignOut.StatusCode);
    }

    [Fact]
    public async Task ExistingDatabaseUpgradesWithoutLosingTasksOrChangingTheirOwners()
    {
        await using (var previous = new TodoDbContext(
            new DbContextOptionsBuilder<TodoDbContext>().UseSqlite(database.ConnectionString).Options))
        {
            await previous.Database.GetService<IMigrator>().MigrateAsync("20261211235829_InitialCreate");
            previous.TodoItems.Add(new TodoItem(7, 2, "Antes de Identity", Priority.Low, false, null, 0m));
            await previous.SaveChangesAsync();
        }

        using var luis = await database.SignInAsync(database.App, "Luis");
        using var ana = await database.SignInAsync(database.App);
        Assert.Equal(new TodoResponse(7, "Antes de Identity", false),
            await luis.GetFromJsonAsync<TodoResponse>("/api/todo/7"));
        using var outside = await ana.GetAsync("/api/todo/7");
        Assert.Equal(HttpStatusCode.NotFound, outside.StatusCode);
    }

    public void Dispose() => database.Dispose();
}
