namespace Todo.Core.Models;

public sealed record TodoItem(
    int Id, int UserId, string Title, Priority Priority, bool IsDone, DateTimeOffset? DueAt, decimal EstimatedHours);
