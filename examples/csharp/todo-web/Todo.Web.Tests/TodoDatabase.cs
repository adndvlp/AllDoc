using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Configuration;

namespace Todo.Web.Tests;

internal sealed class TodoDatabase : IDisposable
{
    private readonly DirectoryInfo directory = Directory.CreateTempSubdirectory("alldoc-todo-");
    private WebApplicationFactory<Program>? app;

    public string ConnectionString => new SqliteConnectionStringBuilder
    {
        DataSource = Path.Combine(directory.FullName, "todo.db"),
        ForeignKeys = true,
        Pooling = false
    }.ConnectionString;
    public WebApplicationFactory<Program> App => app ??= CreateHost();

    public WebApplicationFactory<Program> CreateHost() => new TodoHost(ConnectionString);

    public void Dispose()
    {
        app?.Dispose();
        directory.Delete(recursive: true);
    }

    private sealed class TodoHost(string connectionString) : WebApplicationFactory<Program>
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder) =>
            builder.ConfigureAppConfiguration((_, config) =>
                config.AddInMemoryCollection(new Dictionary<string, string?> { ["ConnectionStrings:Todo"] = connectionString }));
    }
}
