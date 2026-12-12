using Microsoft.AspNetCore.Mvc;
using Todo.Web.Models;
using Todo.Web.Services;

namespace Todo.Web.Controllers;

[Route("todo")]
public sealed class TodoController(TodoService tasks) : Controller
{
    [HttpGet]
    public async Task<IActionResult> Index(CancellationToken token) => View(await PageAsync(new CreateTodoDto(), token));

    [HttpPost("crear")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Create(CreateTodoDto input, CancellationToken token)
    {
        if (!ModelState.IsValid)
        {
            Response.StatusCode = StatusCodes.Status400BadRequest;
            return View(nameof(Index), await PageAsync(input, token));
        }

        await tasks.CreateAsync(input, token);
        return RedirectToAction(nameof(Index));
    }

    [HttpPost("{id:int}/completar")]
    [ValidateAntiForgeryToken]
    public async Task<IActionResult> Complete(int id, CancellationToken token) =>
        await tasks.CompleteAsync(id, token) ? RedirectToAction(nameof(Index)) : NotFound();

    private async Task<TodoPage> PageAsync(CreateTodoDto input, CancellationToken token) =>
        new(tasks.Heading, await tasks.ListAsync(token), input);
}
