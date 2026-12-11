using Todo.Core.Models;

namespace Todo.Core.Services;

public sealed class InMemoryTodoService : ITodoService
{
    private readonly HashSet<int> owners;
    private readonly SortedDictionary<int, TodoItem> tasks = new();
    private readonly Lock gate = new();
    private readonly TimeProvider clock;

    public InMemoryTodoService(IEnumerable<User> users, IEnumerable<TodoItem> seed, TimeProvider clock)
    {
        this.clock = clock;
        owners = users.Select(user => user.Id).ToHashSet();
        foreach (TodoItem item in seed)
        {
            if (!Register(item.UserId, item))
                throw new ArgumentException($"Tarea inválida o repetida: {item.Id}", nameof(seed));
        }
    }

    public IReadOnlyList<TodoItem> List(int ownerId)
    {
        lock (gate)
            return tasks.Values.Where(item => item.UserId == ownerId).ToArray();
    }

    public TodoItem? Find(int ownerId, int taskId)
    {
        lock (gate)
            return tasks.TryGetValue(taskId, out TodoItem? item) && item.UserId == ownerId ? item : null;
    }

    public bool Register(int ownerId, TodoItem item)
    {
        if (item.UserId != ownerId || !owners.Contains(ownerId) || string.IsNullOrWhiteSpace(item.Title))
            return false;

        lock (gate)
            return tasks.TryAdd(item.Id, item);
    }

    public bool Complete(int ownerId, int taskId)
    {
        lock (gate)
        {
            if (!tasks.TryGetValue(taskId, out TodoItem? item) || item.UserId != ownerId)
                return false;

            tasks[taskId] = item with { IsDone = true };
            return true;
        }
    }

    public PendingReport GetPendingReport(int ownerId, CancellationToken cancellationToken = default)
    {
        cancellationToken.ThrowIfCancellationRequested();
        DateTimeOffset now = clock.GetUtcNow();
        cancellationToken.ThrowIfCancellationRequested();
        List<TodoItem> pending = [];
        int overdue = 0;

        foreach (TodoItem item in List(ownerId))
        {
            cancellationToken.ThrowIfCancellationRequested();
            if (item.IsDone) continue;
            pending.Add(item);
            if (item.DueAt is { } due && due < now) overdue++;
        }

        cancellationToken.ThrowIfCancellationRequested();
        return new PendingReport(pending.AsReadOnly(), overdue);
    }
}
