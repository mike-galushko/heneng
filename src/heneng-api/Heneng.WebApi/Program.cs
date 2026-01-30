using Heneng.Core.Handlers.ProductHandlers.Models;
using Heneng.Repository;
using Microsoft.EntityFrameworkCore;

namespace Heneng.WebApi;

public static class Program
{
    public static void Main(string[] args)
    {
        var builder = WebApplication.CreateBuilder(args);
        builder.Services.AddRepositories(builder.Configuration);
        builder.Services.AddMediatR(cfg => cfg.RegisterServicesFromAssembly(typeof(ProductShort).Assembly));
        builder.Services.AddControllers();
        builder.Services.AddCors(options =>
            options.AddDefaultPolicy(policy =>
                policy
                    .WithOrigins("http://localhost:5173", "https://heneng.ru")
                    .AllowCredentials()
                    .AllowAnyHeader()
                    .AllowAnyMethod()));

        var app = builder.Build();
        app.EnsureDbSchema();
        app.UseStaticFiles();
        app.UseCors();
        app.MapControllers();
        app.Run();
    }

    private static void AddRepositories(this IServiceCollection services, ConfigurationManager configuration)
    {
        services.AddDbContextPool<HenengDbContext>(opt =>
            opt.UseNpgsql(configuration.GetConnectionString("heneng")));
    }

    private static void EnsureDbSchema(this WebApplication app)
    {
        using (var scope = app.Services.CreateScope())
        {
            var context = scope.ServiceProvider.GetRequiredService<HenengDbContext>();
            context.Database.Migrate();
        }
    }

    //private static void AddSwagger(this IServiceCollection services)
    //{
    //    services.AddEndpointsApiExplorer();
    //    services.AddSwaggerGen();
    //}

    //private static void UseSwagger(this WebApplication app)
    //{
    //    if (app.Environment.IsDevelopment())
    //    {
    //        app.UseSwagger();
    //        app.UseSwaggerUI();
    //    }
    //}
}
