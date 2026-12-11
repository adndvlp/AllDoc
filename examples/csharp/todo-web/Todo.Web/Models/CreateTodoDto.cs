using System.ComponentModel.DataAnnotations;

namespace Todo.Web.Models;

public sealed class CreateTodoDto
{
    [Display(Name = "Título")]
    [Required(ErrorMessage = "Escribe un título.")]
    [StringLength(120, ErrorMessage = "El título puede tener hasta {1} caracteres.")]
    public string Title { get; init; } = "";
}
