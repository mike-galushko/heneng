namespace Heneng.Core.Handlers.ProductHandlers.Models;

/// <summary>
/// Описание продукта при отображении на странице со списком продуктов
/// </summary>
public class ProductShort
{
    public required Guid Id { get; set; }
    public required string Brand { get; set; }
    public required string Title { get; set; }
    public required string ImageUrl { get; set; }
    public required decimal Price { get; set; }
}
