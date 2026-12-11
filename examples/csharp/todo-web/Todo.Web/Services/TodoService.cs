using Microsoft.Extensions.Options;
using Todo.Core;
using Todo.Core.Models;
using Todo.Core.Services;
using Todo.Web.Models;

namespace Todo.Web.Services;

public sealed class TodoService(ITodoService domain, IOptions<TodoOptions> options, ILogger<TodoService> logger)
{
    private readonly TodoOptions settings = options.Value;
    private int lastId = SeedData.Tasks.Max(item => item.Id);

    public string Heading => settings.Heading;

    public IReadOnlyList<TodoResponse> List() => domain.List(settings.DemoUserId).Select(ToResponse).ToArray();

    public TodoResponse? Find(int id) => domain.Find(settings.DemoUserId, id) is { } item ? ToResponse(item) : null;

    public TodoResponse Create(CreateTodoDto input)
    {
        var item = new TodoItem(Interlocked.Increment(ref lastId), settings.DemoUserId, input.Title.Trim(),
            Priority.Medium, false, null, 0m);
        if (!domain.Register(settings.DemoUserId, item))
            throw new InvalidOperationException("El dominio rechazó la tarea.");

        logger.LogInformation("Se agregó la tarea {TodoId}.", item.Id);
        return ToResponse(item);
    }

    private static TodoResponse ToResponse(TodoItem item) => new(item.Id, item.Title, item.IsDone);
}
