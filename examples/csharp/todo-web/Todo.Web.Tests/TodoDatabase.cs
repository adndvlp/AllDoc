using System.Net;
using System.Net.Http.Json;
using System.Security.Cryptography;
using System.Text.RegularExpressions;
using Microsoft.AspNetCore.DataProtection;
using Microsoft.AspNetCore.Hosting;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.AspNetCore.TestHost;
using Microsoft.Data.Sqlite;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Todo.Core;
using Todo.Web.Services;
using Xunit;

namespace Todo.Web.Tests;

internal sealed class TodoDatabase : IDisposable
{
    private readonly DirectoryInfo directory = Directory.CreateTempSubdirectory("alldoc-todo-");
    private readonly Dictionary<string, string> passwords = SeedData.Users.ToDictionary(
        user => user.Name, _ => Convert.ToHexString(RandomNumberGenerator.GetBytes(18)) + "a!");
    private WebApplicationFactory<Program>? app;

    public string ConnectionString => new SqliteConnectionStringBuilder
    {
        DataSource = Path.Combine(directory.FullName, "todo.db"),
        ForeignKeys = true,
        Pooling = false
    }.ConnectionString;
    public WebApplicationFactory<Program> App => app ??= CreateHost();

    public WebApplicationFactory<Program> CreateHost(bool provisionAccounts = true)
    {
        var configuration = new Dictionary<string, string?> { ["ConnectionStrings:Todo"] = ConnectionString };
        if (provisionAccounts)
        {
            foreach (var (user, password) in passwords)
                configuration.Add($"Todo:Passwords:{user}", password);
        }
        return new TodoHost(configuration);
    }

    public async Task<HttpClient> SignInAsync(WebApplicationFactory<Program> host, string user = "Ana")
    {
        var client = host.CreateClient(new() { AllowAutoRedirect = false });
        try
        {
            using var response = await SubmitSignInAsync(client, user, passwords[user]);
            Assert.Equal(HttpStatusCode.Redirect, response.StatusCode);
            Assert.Equal("/todo", response.Headers.Location?.OriginalString);
            var csrf = Assert.IsType<AntiforgeryResponse>(
                await client.GetFromJsonAsync<AntiforgeryResponse>("/api/todo/antiforgery"));
            client.DefaultRequestHeaders.Add(TodoAccess.AntiforgeryHeader, csrf.RequestToken);
            return client;
        }
        catch
        {
            client.Dispose();
            throw;
        }
    }

    public static async Task<HttpResponseMessage> SubmitSignInAsync(HttpClient client, string user, string password)
    {
        using var form = new FormUrlEncodedContent(new Dictionary<string, string>
        {
            ["UserName"] = user,
            ["Password"] = password,
            ["__RequestVerificationToken"] = await ReadFormTokenAsync(client, "/cuenta/entrar")
        });
        return await client.PostAsync("/cuenta/entrar", form);
    }

    public static async Task<string> ReadFormTokenAsync(HttpClient client, string path)
    {
        var html = await client.GetStringAsync(path);
        var token = Regex.Match(html, """<input [^>]*name="__RequestVerificationToken"[^>]*value="([^"]+)""");
        Assert.True(token.Success);
        return token.Groups[1].Value;
    }

    public void Dispose()
    {
        app?.Dispose();
        directory.Delete(recursive: true);
    }

    private sealed record AntiforgeryResponse(string RequestToken);

    private sealed class TodoHost(Dictionary<string, string?> configuration) : WebApplicationFactory<Program>
    {
        protected override void ConfigureWebHost(IWebHostBuilder builder)
        {
            builder.ConfigureAppConfiguration((_, config) => config.AddInMemoryCollection(configuration));
            builder.ConfigureTestServices(services => services.AddDataProtection().UseEphemeralDataProtectionProvider());
        }
    }
}
