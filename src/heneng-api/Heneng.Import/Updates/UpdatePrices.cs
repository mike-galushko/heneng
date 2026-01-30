using Heneng.Repository;
using Microsoft.Extensions.Logging;

namespace Heneng.Import.Updates;

public class UpdatePrices
{
    private readonly HenengDbContext _context;
    private readonly ILogger<UpdatePrices> _logger;

    public UpdatePrices(HenengDbContext context, ILogger<UpdatePrices> logger)
    {
        _context = context;
        _logger = logger;
    }

    public void Update()
    {
        var products = _context.Products.ToList();
        foreach (var product in products)
        {
            //product.SalePrice = GetSalePrice(product.SupplierPrice);
            if (product.Brand == "нет бренда")
            {
                product.Brand = "";
                _context.SaveChanges();
            }
        }
        _logger.LogInformation("Updated {count} products", products.Count);
    }

    private decimal GetSalePrice(decimal? supplierPrice)
    {
        if (supplierPrice == null)
            throw new InvalidOperationException("Missing sale price");

        const decimal usdRate = 93;

        decimal usdPrice = supplierPrice.Value;
        decimal rurPrice = usdPrice * usdRate;
        decimal taxPrice = rurPrice / 0.7M; // VAT:20% Profit:10%
        decimal shipPrice = rurPrice + 3500; // Shipping price
        decimal roundPrice = RoundPrice(shipPrice);

        return roundPrice;
    }

    private decimal RoundPrice(decimal price)
    {
        var temp = price / 100M;
        temp = Math.Round(temp, 0);
        temp = temp * 100M;
        return temp;
    }
}
