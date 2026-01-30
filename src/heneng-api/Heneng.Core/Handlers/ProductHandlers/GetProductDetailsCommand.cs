using Heneng.Core.Handlers.ProductHandlers.Models;
using MediatR;

namespace Heneng.Core.Handlers.ProductHandlers;

public class GetProductDetailsCommand : IRequest<ProductDetails?>
{
    public required Guid ProductId { get; set; }
}
