using System.Linq.Expressions;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.Options;
using Todo.Core.Models;
using Todo.Web.Data;
using Todo.Web.Models;

namespace Todo.Web.Services;

public sealed class TodoService(TodoDbContext database, IOptions<TodoOptions> options, ILogger<TodoService> logger)
{
    private readonly TodoOptions settings = options.Value;
    private static readonly Expression<Func<TodoItem, TodoResponse>> ToResponse =
        item => new(item.Id, item.Title, item.IsDone);
    private IQueryable<TodoItem> OwnedTasks(int ownerId) => database.TodoItems.Where(task => task.UserId == ownerId);

    public string Heading => settings.Heading;

    public Task<TodoResponse[]> ListAsync(int ownerId, CancellationToken token) =>
        OwnedTasks(ownerId).AsNoTracking().OrderBy(task => task.Id).Select(ToResponse).ToArrayAsync(token);

    public Task<TodoResponse?> FindAsync(int ownerId, int id, CancellationToken token) =>
        TaskById(ownerId, id).AsNoTracking().Select(ToResponse).SingleOrDefaultAsync(token);

    public async Task<TodoResponse> CreateAsync(int ownerId, CreateTodoDto input, CancellationToken token)
    {
        var item = new TodoItem(0, ownerId, input.Title.Trim(), Priority.Medium, false, null, 0m);
        database.TodoItems.Add(item);
        await database.SaveChangesAsync(token);
        logger.LogInformation("Se agregó la tarea {TodoId}.", item.Id);
        return new TodoResponse(item.Id, item.Title, item.IsDone);
    }

    public async Task<bool> UpdateAsync(int ownerId, int id, UpdateTodoDto input, CancellationToken token)
    {
        string title = input.Title.Trim();
        bool isDone = input.IsDone!.Value;
        return await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters
            .SetProperty(task => task.Title, title)
            .SetProperty(task => task.IsDone, isDone), token) == 1;
    }

    public async Task<bool> CompleteAsync(int ownerId, int id, CancellationToken token) =>
        await TaskById(ownerId, id).ExecuteUpdateAsync(setters => setters.SetProperty(task => task.IsDone, true), token) == 1;

    public async Task<bool> DeleteAsync(int ownerId, int id, CancellationToken token) =>
        await TaskById(ownerId, id).ExecuteDeleteAsync(token) == 1;

    private IQueryable<TodoItem> TaskById(int ownerId, int id) => OwnedTasks(ownerId).Where(task => task.Id == id);
}
