using Heneng.Import.Updates;
using Heneng.Import.Yandex;
using Heneng.Repository;
using Microsoft.EntityFrameworkCore;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace Heneng.Import;

public static class Program
{
    private const string _connectionString = "Host=31.207.74.236:5432;Password=sa;Persist Security Info=True;Username=admin;Database=heneng";
    //private const string _connectionString = "Host=127.0.0.1:55432;Password=sa;Persist Security Info=True;Username=admin;Database=heneng";
    private const string _yandexExcelPath = "файл с товарами_187569595_12-02-2025.xlsx";

    static void Main(string[] args)
    {
        var provider = new ServiceCollection()
            .AddServices()
            .BuildServiceProvider();

        using (var scope = provider.CreateScope())
        {
            // Import products
            var yandex = provider.GetRequiredService<YandexImport>();
            yandex.ImportExcel(_yandexExcelPath, "D:\\bitbucket\\heneng-intenral\\src\\heneng-api\\Heneng.Import\\Yandex\\Files");

            // Update prices
            //var prices = provider.GetRequiredService<UpdatePrices>();
            //prices.Update();
        }
    }

    private static ServiceCollection AddServices(this ServiceCollection services)
    {
        services.AddLogging(x => x.AddConsole());
        services.AddScoped<YandexImport>();
        services.AddScoped<ExcelReader>();
        services.AddScoped<UpdatePrices>();
        services.AddDbContext<HenengDbContext>(opt => opt.UseNpgsql(_connectionString));
        return services;
    }
}
