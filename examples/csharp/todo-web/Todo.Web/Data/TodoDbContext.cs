using Microsoft.AspNetCore.Identity;
using Microsoft.AspNetCore.Identity.EntityFrameworkCore;
using Microsoft.EntityFrameworkCore;
using Todo.Core;
using Todo.Core.Models;

namespace Todo.Web.Data;

public sealed class TodoDbContext(DbContextOptions<TodoDbContext> options)
    : IdentityDbContext<IdentityUser<int>, IdentityRole<int>, int>(options)
{
    public DbSet<User> DomainUsers => Set<User>();
    public DbSet<TodoItem> TodoItems => Set<TodoItem>();

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        base.OnModelCreating(modelBuilder);
        modelBuilder.Entity<User>().ToTable("Users").HasData(SeedData.Users);
        modelBuilder.Entity<IdentityUser<int>>(entity =>
        {
            entity.Property(user => user.Id).ValueGeneratedNever();
            entity.HasOne<User>().WithOne().HasForeignKey<IdentityUser<int>>(user => user.Id)
                .OnDelete(DeleteBehavior.Restrict);
        });
        modelBuilder.Entity<TodoItem>(entity =>
        {
            entity.Property(task => task.Title).HasMaxLength(120);
            entity.HasOne<User>().WithMany().HasForeignKey(task => task.UserId).OnDelete(DeleteBehavior.Restrict);
            entity.HasData(SeedData.Tasks);
        });
    }
}
