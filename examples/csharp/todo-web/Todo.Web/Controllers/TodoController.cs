using Microsoft.AspNetCore.Mvc;
using Todo.Web.Models;
using Todo.Web.Services;

namespace Todo.Web.Controllers;

[Route("todo")]
public sealed class TodoController(TodoService tasks) : Controller
{
    [HttpGet]
    public IActionResult Index() => View(Page(new CreateTodoDto()));

    [HttpPost("crear")]
    [ValidateAntiForgeryToken]
    public IActionResult Create(CreateTodoDto input)
    {
        if (!ModelState.IsValid)
        {
            Response.StatusCode = StatusCodes.Status400BadRequest;
            return View(nameof(Index), Page(input));
        }

        tasks.Create(input);
        return RedirectToAction(nameof(Index));
    }

    private TodoPage Page(CreateTodoDto input) => new(tasks.Heading, tasks.List(), input);
}
