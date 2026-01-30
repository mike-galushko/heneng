namespace Heneng.Core.Handlers.ProductHandlers.Models;

/// <summary>
/// Описание продукта при отображении на странице со списком продуктов
/// </summary>
public class ProductDetails
{
    public required Guid Id { get; set; }
    public required string Brand { get; set; }
    public required string Sku { get; set; }
    public required string Description { get; set; }
    public required string ImageUrl { get; set; }
    public required decimal Price { get; set; }
}
