using Heneng.Core.Handlers.ProductHandlers.Models;
using Heneng.Core.Services;
using Heneng.Repository;
using MediatR;
using Microsoft.EntityFrameworkCore;

namespace Heneng.Core.Handlers.ProductHandlers;

internal class GetProductDetailsHandler : IRequestHandler<GetProductDetailsCommand, ProductDetails?>
{
    private readonly HenengDbContext _context;

    public GetProductDetailsHandler(HenengDbContext context)
    {
        _context = context;
    }

    public async Task<ProductDetails?> Handle(GetProductDetailsCommand request, CancellationToken cancellationToken)
    {
        var product = await _context.Products
            .Where(x => x.Id == request.ProductId)
            .FirstOrDefaultAsync(cancellationToken);

        if (product == null)
            return null;

        return new ProductDetails
        {
            Id = product.Id,
            Brand = product.Brand,
            Price = product.SalePrice,
            Description = product.Description
                .Replace("<br/>", "")
                .Replace("Цена включает НДС 20%", ""),
            Sku = product.Sku,
            ImageUrl = product.Images.FirstOrDefault() ?? string.Empty,
        };
    }
}
