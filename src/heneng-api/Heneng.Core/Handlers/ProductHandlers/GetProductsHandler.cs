using Heneng.Core.Handlers.ProductHandlers.Models;
using Heneng.Core.Services;
using Heneng.Repository;
using MediatR;
using Microsoft.EntityFrameworkCore;
using System.Reflection.Metadata;

namespace Heneng.Core.Handlers.ProductHandlers;

internal class GetProductsHandler : IRequestHandler<GetProductsCommand, IReadOnlyCollection<ProductShort>>
{
    private readonly HenengDbContext _context;

    public GetProductsHandler(HenengDbContext context)
    {
        _context = context;
    }

    public async Task<IReadOnlyCollection<ProductShort>> Handle(GetProductsCommand request, CancellationToken cancellationToken)
    {
        var limit = Math.Min(request.Limit, 30);
        var from = Math.Max(request.From, 0);

        var query = _context.Products
            .OrderByDescending(x => x.CreatedOn)
            .AsQueryable();

        if (request.Sku != null)
        {
            var normalizedSku = request.Sku.NormalizeSku();
            query = query.Where(x => x.SkuNormalized.Contains(normalizedSku));
        }

        if (request.Brands.Any())
        {
            var brands = request.Brands
                .Select(x => x.ToLower())
                .ToList();
            query = query.Where(x => brands.Contains(x.Brand));
        }

        if (request.Categories.Any())
        {
            var categories = request.Categories
                .Select(x => x.ToLower())
                .ToList();
            query = query.Where(x => categories.Contains(x.Category));
        }

        var products = await query
            .Skip(from)
            .Take(limit)
            .AsNoTracking()
            .ToListAsync();

        var result = products
            .Select(x => new ProductShort
            {
                Id = x.Id,
                Brand = x.Brand,
                ImageUrl = x.Images.FirstOrDefault() ?? string.Empty,
                Price = x.SalePrice,
                Title = x.Sku,
            })
            .ToList();

        return result;
    }
}
