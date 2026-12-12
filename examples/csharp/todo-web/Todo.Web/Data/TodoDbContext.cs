using Microsoft.EntityFrameworkCore;
using Todo.Core;
using Todo.Core.Models;

namespace Todo.Web.Data;

public sealed class TodoDbContext(DbContextOptions<TodoDbContext> options) : DbContext(options)
{
    public DbSet<User> Users => Set<User>();
    public DbSet<TodoItem> TodoItems => Set<TodoItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        modelBuilder.Entity<User>().HasData(SeedData.Users);
        modelBuilder.Entity<TodoItem>(entity =>
        {
            entity.Property(task => task.Title).HasMaxLength(120);
            entity.HasOne<User>().WithMany().HasForeignKey(task => task.UserId).OnDelete(DeleteBehavior.Restrict);
            entity.HasData(SeedData.Tasks);
        });
    }
}
