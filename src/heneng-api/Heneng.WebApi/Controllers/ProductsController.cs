using Heneng.Core.Handlers.ProductHandlers;
using Heneng.Core.Handlers.ProductHandlers.Models;
using MediatR;
using Microsoft.AspNetCore.Mvc;

namespace Heneng.WebApi.Controllers;

[ApiController]
[Route("[controller]")]
public class ProductsController : ControllerBase
{
    private readonly IMediator _mediator;

    public ProductsController(IMediator mediator)
    {
        _mediator = mediator;
    }

    [HttpGet()]
    public async Task<IReadOnlyCollection<ProductShort>> GetProducts(
        [FromQuery(Name = "from")] int? from,
        [FromQuery(Name = "limit")] int? limit,
        [FromQuery(Name = "brands")] IReadOnlyCollection<string> brands,
        [FromQuery(Name = "categories")] IReadOnlyCollection<string> categories,
        [FromQuery(Name = "sku")] string? sku)
    {
        var result = await _mediator.Send(new GetProductsCommand
        {
            From = from ?? 0,
            Limit = limit ?? 20,
            Sku = sku,
            Brands = brands,
            Categories = categories,
        });

        return result;
    }

    [HttpGet("{productId}")]
    public async Task<ProductDetails?> GetProductDetails(Guid productId)
    {
        var result = await _mediator.Send(new GetProductDetailsCommand
        {
            ProductId = productId,
        });
        return result;
    }
}
