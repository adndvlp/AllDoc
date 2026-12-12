using System.ComponentModel.DataAnnotations;

namespace Todo.Web.Models;

public sealed class UpdateTodoDto
{
    [Required(ErrorMessage = "Escribe un título.")]
    [StringLength(120, ErrorMessage = "El título puede tener hasta {1} caracteres.")]
    public string Title { get; init; } = "";

    [Required(ErrorMessage = "Indica si la tarea está completada.")]
    public bool? IsDone { get; init; }
}
