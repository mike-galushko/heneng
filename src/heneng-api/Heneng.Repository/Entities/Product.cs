namespace Heneng.Repository.Entities;

public class Product
{
    public required Guid Id { get; set; }

    /// <summary>
    /// Бренд
    /// </summary>
    public required string Brand { get; set; }

    /// <summary>
    /// Категория к которой относится продукт
    /// </summary>
    public required string Category { get; set; }

    /// <summary>
    /// Код продукта
    /// </summary>
    public required string Sku { get; set; }

    /// <summary>
    /// Код продукта для поиска
    /// - в верхнем регистре
    /// - убраны не буквы и не цифры (пробелы, -, +, .)
    /// </summary>
    public required string SkuNormalized { get; set; }

    /// <summary>
    /// Короткое описание товара
    /// </summary>
    public required string Title { get; set; }

    /// <summary>
    /// Подробное описание товара
    /// </summary>
    public required string Description { get; set; }

    /// <summary>
    /// Закупочная цена у поставщика в USD
    /// </summary>
    public required decimal SupplierPrice { get; set; }

    /// <summary>
    /// Цена на сайте в RUR
    /// </summary>
    public required decimal SalePrice { get; set; }

    /// <summary>
    /// Изображения продукта
    /// </summary>
    public required IReadOnlyCollection<string> Images { get; set; }

    /// <summary>
    /// Когда продукт был добавлен в базу
    /// </summary>
    public required DateTimeOffset CreatedOn { get; set; }
}
