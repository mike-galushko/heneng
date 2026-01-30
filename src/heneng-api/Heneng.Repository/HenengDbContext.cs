using Heneng.Repository.Entities;
using Microsoft.EntityFrameworkCore;

namespace Heneng.Repository;

public class HenengDbContext : DbContext
{
    // Для запуска миграций из EF CLI
    public HenengDbContext() { }

    // Для создания через DI
    public HenengDbContext(DbContextOptions<HenengDbContext> options) : base(options) { }

    public DbSet<Product> Products { get; set; }

    protected override void OnModelCreating(ModelBuilder modelBuilder)
    {
        // Configure entities

        // Configure indexes
        modelBuilder.Entity<Product>()
            .HasIndex(x => x.SkuNormalized);

        modelBuilder.Entity<Product>()
            .HasIndex(x => x.CreatedOn)
            .IsDescending();

        modelBuilder.Entity<Product>()
            .HasIndex(x => new { x.Category, x.CreatedOn })
            .IsDescending();

        modelBuilder.Entity<Product>()
            .HasIndex(x => new { x.Brand, x.CreatedOn })
            .IsDescending();

        base.OnModelCreating(modelBuilder);
    }

    // Uncomment when creating migration.See readme.md for more details.
    //protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
    //{
    //    //Для запуска миграций из EF CLI
    //    optionsBuilder.UseNpgsql("Host=127.0.0.1:55432;Password=sa;Persist Security Info=True;Username=admin;Database=heneng");
    //}
}
