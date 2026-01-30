using Heneng.Core.Handlers.ProductHandlers.Models;
using MediatR;

namespace Heneng.Core.Handlers.ProductHandlers;

public class GetProductsCommand : IRequest<IReadOnlyCollection<ProductShort>>
{
    public required int From { get; set; }
    public required int Limit { get; set; }
    public string? Sku { get; set; }
    public required IReadOnlyCollection<string> Brands { get; set; }
    public required IReadOnlyCollection<string> Categories { get; set; }
}
