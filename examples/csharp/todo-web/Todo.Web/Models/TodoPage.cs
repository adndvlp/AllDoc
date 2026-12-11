namespace Todo.Web.Models;

public sealed record TodoPage(string Heading, IReadOnlyList<TodoResponse> Tasks, CreateTodoDto Input);
