using System.ComponentModel.DataAnnotations;

namespace Todo.Web.Models;

public sealed class SignInDto
{
    [Required(ErrorMessage = "Escribe tu usuario.")]
    [Display(Name = "Usuario")]
    public string UserName { get; set; } = "";

    [Required(ErrorMessage = "Escribe tu contraseña.")]
    [Display(Name = "Contraseña")]
    [DataType(DataType.Password)]
    public string Password { get; set; } = "";
}
