using Todo.Core.Models;
using Todo.Core.Services;

namespace Todo.Core;

public static class SeedData
{
    public static DateTimeOffset ReferenceTime { get; } = Utc(15);

    public static IReadOnlyList<User> Users { get; } = Array.AsReadOnly<User>(
        [new(1, "Ana"), new(2, "Luis"), new(3, "Eva")]);

    public static IReadOnlyList<TodoItem> Tasks { get; } = Array.AsReadOnly<TodoItem>(
    [
        new(1, 1, "Leer", Priority.High, false, Utc(14), 2.0m),
        new(2, 1, "Probar", Priority.Medium, true, Utc(15), 1.5m),
        new(3, 1, "Revisar", Priority.High, false, Utc(16), 3.0m),
        new(4, 2, "Leer", Priority.Low, false, null, 0.5m),
        new(5, 2, "Publicar", Priority.Medium, true, Utc(17), 2.0m),
        new(6, 2, "Diseñar", Priority.High, false, Utc(16), 4.0m)
    ]);

    public static ITodoService Create() => new InMemoryTodoService(Users, Tasks, new SeedClock());

    private static DateTimeOffset Utc(int day) => new(2026, 1, day, 12, 0, 0, TimeSpan.Zero);

    private sealed class SeedClock : TimeProvider
    {
        public override DateTimeOffset GetUtcNow() => ReferenceTime;
    }
}
