using Todo.Core.Models;

namespace Todo.Core.Services;

public interface ITodoService
{
    IReadOnlyList<TodoItem> List(int ownerId);
    TodoItem? Find(int ownerId, int taskId);
    bool Register(int ownerId, TodoItem item);
    bool Complete(int ownerId, int taskId);
    PendingReport GetPendingReport(int ownerId, CancellationToken cancellationToken = default);
}

public sealed record PendingReport(IReadOnlyList<TodoItem> Items, int OverdueCount);
