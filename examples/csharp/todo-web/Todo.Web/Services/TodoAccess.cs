using System.Globalization;
using System.Security.Claims;

namespace Todo.Web.Services;

public static class TodoAccess
{
    public const string EditorRole = "Editor";
    public const string ReaderRole = "Lector";
    public const string EditPolicy = "EditarTareas";
    public const string AntiforgeryHeader = "X-Todo-Antiforgery";

    public static int OwnerId(ClaimsPrincipal user) =>
        int.Parse(user.FindFirstValue(ClaimTypes.NameIdentifier)!, CultureInfo.InvariantCulture);
}
