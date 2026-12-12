using Microsoft.AspNetCore.Identity;
using Todo.Core;
using Todo.Web.Data;

namespace Todo.Web.Services;

internal static class TodoAccounts
{
    public static async Task ProvisionAsync(IServiceProvider services, IConfiguration configuration)
    {
        var passwords = configuration.GetSection("Todo:Passwords");
        if (!passwords.Exists()) return;

        var database = services.GetRequiredService<TodoDbContext>();
        var accounts = services.GetRequiredService<UserManager<IdentityUser<int>>>();
        var roles = services.GetRequiredService<RoleManager<IdentityRole<int>>>();
        await using var transaction = await database.Database.BeginTransactionAsync();

        foreach (var user in SeedData.Users)
        {
            var password = passwords[user.Name];
            if (string.IsNullOrWhiteSpace(password) || await accounts.FindByIdAsync(user.Id.ToString()) is not null)
                continue;

            var role = user.Id == 3 ? TodoAccess.ReaderRole : TodoAccess.EditorRole;
            if (!await roles.RoleExistsAsync(role))
                EnsureSucceeded(await roles.CreateAsync(new IdentityRole<int>(role)), user.Name);

            var account = new IdentityUser<int> { Id = user.Id, UserName = user.Name };
            EnsureSucceeded(await accounts.CreateAsync(account, password), user.Name);
            EnsureSucceeded(await accounts.AddToRoleAsync(account, role), user.Name);
        }

        await transaction.CommitAsync();
    }

    private static void EnsureSucceeded(IdentityResult result, string user)
    {
        if (!result.Succeeded)
            throw new InvalidOperationException(
                $"No se pudo inicializar la cuenta {user}: {string.Join(", ", result.Errors.Select(error => error.Code))}.");
    }
}
