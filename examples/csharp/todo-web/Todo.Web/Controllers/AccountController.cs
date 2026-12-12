using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Mvc;
using Todo.Web.Models;

namespace Todo.Web.Controllers;

[Route("cuenta")]
public sealed class AccountController(SignInManager<IdentityUser<int>> accounts) : Controller
{
    [AllowAnonymous]
    [HttpGet("entrar")]
    public IActionResult SignIn() => View(new SignInDto());

    [AllowAnonymous]
    [HttpPost("entrar")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> SignIn(SignInDto input)
    {
        if (!ModelState.IsValid)
        {
            Response.StatusCode = StatusCodes.Status400BadRequest;
            return View(input);
        }

        var result = await accounts.PasswordSignInAsync(input.UserName.Trim(), input.Password,
            isPersistent: false, lockoutOnFailure: true);
        if (result.Succeeded) return RedirectToAction(nameof(TodoController.Index), "Todo");

        Response.StatusCode = StatusCodes.Status401Unauthorized;
        ModelState.AddModelError(string.Empty, "No se pudo iniciar sesión.");
        return View(input);
    }

    [Authorize]
    [HttpPost("salir")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> EndSession()
    {
        await accounts.SignOutAsync();
        return RedirectToAction(nameof(SignIn));
    }
}
