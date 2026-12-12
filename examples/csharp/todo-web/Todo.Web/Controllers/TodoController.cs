using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Todo.Web.Models;
using Todo.Web.Services;

namespace Todo.Web.Controllers;

[Authorize]
[Route("todo")]
public sealed class TodoController(TodoService tasks) : Controller
{
    [HttpGet]
    public async Task<IActionResult> Index(CancellationToken token) => View(await PageAsync(new CreateTodoDto(), token));

    [HttpPost("crear")]
    [Authorize(Policy = TodoAccess.EditPolicy)]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(CreateTodoDto input, CancellationToken token)
    {
        if (!ModelState.IsValid)
        {
            Response.StatusCode = StatusCodes.Status400BadRequest;
            return View(nameof(Index), await PageAsync(input, token));
        }

        await tasks.CreateAsync(TodoAccess.OwnerId(User), input, token);
        return RedirectToAction(nameof(Index));
    }

    [HttpPost("{id:int}/completar")]
    [Authorize(Policy = TodoAccess.EditPolicy)]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Complete(int id, CancellationToken token) =>
        await tasks.CompleteAsync(TodoAccess.OwnerId(User), id, token) ? RedirectToAction(nameof(Index)) : NotFound();

    private async Task<TodoPage> PageAsync(CreateTodoDto input, CancellationToken token) =>
        new(tasks.Heading, await tasks.ListAsync(TodoAccess.OwnerId(User), token), input);
}
