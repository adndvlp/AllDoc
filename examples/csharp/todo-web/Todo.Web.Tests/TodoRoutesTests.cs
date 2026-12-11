using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;
using Xunit;

namespace Todo.Web.Tests;

public sealed class TodoRoutesTests : IDisposable
{
    private readonly WebApplicationFactory<Program> app = new();
    private static readonly WebApplicationFactoryClientOptions ClientOptions = new() { AllowAutoRedirect = false };

    [Fact]
    public async Task BothSurfacesListTheSameSeededTasks()
    {
        using var client = app.CreateClient(ClientOptions);

        using var health = await client.GetAsync("/health");
        Assert.Equal(HttpStatusCode.OK, health.StatusCode);
        Assert.Equal("ok", await health.Content.ReadAsStringAsync());

        var tasks = await ListTasks(client);
        Assert.Equal(new[] { 1, 2, 3 }, tasks.Select(task => task.Id));
        Assert.Equal(new[] { "Leer", "Probar", "Revisar" }, tasks.Select(task => task.Title));
        Assert.True(tasks[1].IsDone);
        var html = await client.GetStringAsync("/todo");
        foreach (var task in tasks) Assert.Contains(task.Title, html);
        Assert.DoesNotContain("Diseñar", WebUtility.HtmlDecode(html));
    }

    [Theory]
    [InlineData("/api/todo/99")]
    [InlineData("/api/todo/6")]
    [InlineData("/api/todo/texto")]
    public async Task AnAbsentOrInvalidResourceReturnsNotFound(string path)
    {
        using var client = app.CreateClient(ClientOptions);
        using var response = await client.GetAsync(path);

        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }

    [Fact]
    public async Task JsonCreationReturnsLocationAndUpdatesTheMvcView()
    {
        using var client = app.CreateClient(ClientOptions);
        using var response = await client.PostAsJsonAsync("/api/todo", new { title = "  Preparar informe  " });

        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
        var created = Assert.IsType<TaskResponse>(await response.Content.ReadFromJsonAsync<TaskResponse>());
        Assert.Equal(new TaskResponse(7, "Preparar informe", false), created);
        Assert.Equal("/api/todo/7", response.Headers.Location?.OriginalString);
        Assert.Equal(created, await client.GetFromJsonAsync<TaskResponse>(response.Headers.Location));
        Assert.Contains(created.Title, await client.GetStringAsync("/todo"));
    }

    [Theory]
    [InlineData("{}", true)]
    [InlineData("""{"title":"   "}""", true)]
    [InlineData("""{"title":"Leer","userId":2}""", false)]
    [InlineData("{", false)]
    public async Task InvalidJsonDoesNotCreateATask(string json, bool includeTitleError)
    {
        using var client = app.CreateClient(ClientOptions);
        using var body = new StringContent(json, System.Text.Encoding.UTF8, "application/json");
        using var response = await client.PostAsync("/api/todo", body);

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        if (includeTitleError)
        {
            using var details = JsonDocument.Parse(await response.Content.ReadAsStringAsync());
            Assert.Contains(details.RootElement.GetProperty("errors").EnumerateObject(),
                error => string.Equals(error.Name, "Title", StringComparison.OrdinalIgnoreCase));
        }
        Assert.Equal(3, (await ListTasks(client)).Length);
    }

    [Fact]
    public async Task ALongTitleReturnsBadRequest()
    {
        using var client = app.CreateClient(ClientOptions);
        using var response = await client.PostAsJsonAsync("/api/todo", new { title = new string('x', 121) });

        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
        Assert.Equal(3, (await ListTasks(client)).Length);
    }

    [Fact]
    public async Task MvcRedisplaysValidationAndAcceptsAValidFormWithTheSameModel()
    {
        using var client = app.CreateClient(ClientOptions);
        var form = await client.GetStringAsync("/todo");
        var token = Regex.Match(form, """<input [^>]*name="__RequestVerificationToken"[^>]*value="([^"]+)""");
        Assert.True(token.Success);

        using var invalid = await Submit(client, token.Groups[1].Value, "  ");
        Assert.Equal(HttpStatusCode.BadRequest, invalid.StatusCode);
        Assert.Contains("Escribe un título", WebUtility.HtmlDecode(await invalid.Content.ReadAsStringAsync()));
        Assert.Equal(3, (await ListTasks(client)).Length);

        using var valid = await Submit(client, token.Groups[1].Value, "Revisar formulario");
        Assert.Equal(HttpStatusCode.Redirect, valid.StatusCode);
        Assert.Equal("/todo", valid.Headers.Location?.OriginalString);
        Assert.Contains(await ListTasks(client), task => task.Title == "Revisar formulario");
    }

    [Fact]
    public async Task ParallelCreationAssignsDistinctIds()
    {
        using var client = app.CreateClient(ClientOptions);
        var created = await Task.WhenAll(Enumerable.Range(1, 6).Select(async number =>
        {
            using var response = await client.PostAsJsonAsync("/api/todo", new { title = $"Tarea {number}" });
            Assert.Equal(HttpStatusCode.Created, response.StatusCode);
            return Assert.IsType<TaskResponse>(await response.Content.ReadFromJsonAsync<TaskResponse>());
        }));

        Assert.Equal(Enumerable.Range(7, 6), created.Select(task => task.Id).Order());
        Assert.Equal(9, (await ListTasks(client)).Length);
    }

    [Fact]
    public async Task TheConfiguredExampleUserIsSharedByTheApiAndMvc()
    {
        using var configured = app.WithWebHostBuilder(host => host.ConfigureAppConfiguration((_, builder) =>
            builder.AddInMemoryCollection(new Dictionary<string, string?>
            {
                ["Todo:DemoUserId"] = "2",
                ["Todo:Heading"] = "Tareas de Luis"
            })));
        using var client = configured.CreateClient(ClientOptions);

        Assert.Equal(new[] { 4, 5, 6 }, (await ListTasks(client)).Select(task => task.Id));
        Assert.Contains("Tareas de Luis", await client.GetStringAsync("/todo"));
    }

    public void Dispose() => app.Dispose();

    private static async Task<TaskResponse[]> ListTasks(HttpClient client) =>
        Assert.IsType<TaskResponse[]>(await client.GetFromJsonAsync<TaskResponse[]>("/api/todo"));

    private static async Task<HttpResponseMessage> Submit(HttpClient client, string token, string title)
    {
        using var form = new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["Title"] = title,
            ["__RequestVerificationToken"] = token
        });
        return await client.PostAsync("/todo/crear", form);
    }

    private sealed record TaskResponse(int Id, string Title, bool IsDone);
}
