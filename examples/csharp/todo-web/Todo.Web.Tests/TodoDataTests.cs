using Microsoft.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore.Diagnostics;
using Microsoft.Extensions.Logging.Abstractions;
using Microsoft.Extensions.Options;
using Todo.Core;
using Todo.Core.Models;
using Todo.Web.Data;
using Todo.Web.Services;
using Xunit;

namespace Todo.Web.Tests;

public sealed class TodoDataTests
{
    [Fact]
    public async Task AppliesTheMigrationAndPreservesTheSeedAndForeignKey()
    {
        using var fixture = new TodoDatabase();
        await using var database = new TodoDbContext(
            new DbContextOptionsBuilder<TodoDbContext>().UseSqlite(fixture.ConnectionString).Options);

        await database.Database.MigrateAsync();
        Assert.Collection(await database.Database.GetAppliedMigrationsAsync(),
            migration => Assert.EndsWith("_InitialCreate", migration),
            migration => Assert.EndsWith("_AddIdentity", migration));
        Assert.Equal(SeedData.Tasks, await database.TodoItems.AsNoTracking().OrderBy(task => task.Id).ToArrayAsync());
        var counts = await database.DomainUsers.OrderBy(user => user.Id).Select(user => new
        {
            user.Name,
            Tasks = database.TodoItems.Count(task => task.UserId == user.Id)
        }).ToArrayAsync();
        Assert.Equal(("Eva", 0), (counts[2].Name, counts[2].Tasks));

        database.TodoItems.Add(new TodoItem(0, 99, "Propietario ausente", Priority.Low, false, null, 0m));
        await Assert.ThrowsAsync<DbUpdateException>(() => database.SaveChangesAsync());
    }

    [Fact]
    public async Task FiltersAndOrdersInSqliteWithoutTrackingReadResults()
    {
        using var fixture = new TodoDatabase();
        List<string> commands = [];
        await using var database = new TodoDbContext(new DbContextOptionsBuilder<TodoDbContext>()
            .UseSqlite(fixture.ConnectionString)
            .LogTo(commands.Add, [RelationalEventId.CommandExecuted])
            .Options);
        await database.Database.MigrateAsync();
        commands.Clear();
        var service = new TodoService(database, Options.Create(new TodoOptions()), NullLogger<TodoService>.Instance);

        var rows = await service.ListAsync(1, CancellationToken.None);

        Assert.Equal(new[] { 1, 2, 3 }, rows.Select(task => task.Id));
        Assert.Empty(database.ChangeTracker.Entries());
        var select = Assert.Single(commands);
        Assert.Contains("WHERE", select);
        Assert.Contains("\"UserId\" = @", select);
        Assert.Contains("ORDER BY", select);
    }
}
