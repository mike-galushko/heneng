using Heneng.Core.Services;
using Heneng.Repository;
using Heneng.Repository.Entities;
using Microsoft.Extensions.Logging;
using System.Reflection;
using System.Drawing;
using System.Drawing.Imaging;
using System.Drawing.Drawing2D;

namespace Heneng.Import.Yandex;

public class YandexImport
{
    private readonly ExcelReader _reader;
    private readonly HenengDbContext _context;
    private readonly ILogger<YandexImport> _logger;

    public YandexImport(ExcelReader reader, HenengDbContext context, ILogger<YandexImport> logger)
    {
        _reader = reader;
        _context = context;
        _logger = logger;
    }

    public void ImportExcel(string excelName, string imagesPath)
    {
        using var httpClient = new HttpClient();

        var createdOn = DateTimeOffset.UtcNow;
        var path = GetExcelPath(excelName);
        int count = 0;
        
        foreach (var row in _reader.GetRows(path))
        {
            if (!Validate(row))
                continue;

            var supplierPrice = GetSupplierPrice(row.Price);
            var salePrice = GetSalePrice(supplierPrice);
            var images = DownloadImages(httpClient, row.Image, imagesPath);
            var brand = GetBrand(row.Brand);

            var product = new Product()
            {
                Id = Guid.NewGuid(),
                Category = "other",
                Brand = brand,
                Title = row.Title ?? "",
                Sku = row.Sku ?? "",
                SkuNormalized = row.Sku?.NormalizeSku() ?? "",
                SupplierPrice = supplierPrice,
                SalePrice = salePrice,
                Images = images,
                Description = row.Description ?? "",
                CreatedOn = createdOn,

            };
            _context.Products.Add(product);
            _context.SaveChanges();

            count++;
        }

        _logger.LogInformation("Imported {count} products", count);
    }

    private string GetBrand(string? brand)
    {
        if (brand == null)
            return "";

        if (brand == "нет бренда")
            return "";

        return brand.ToUpper();
    }

    private IReadOnlyCollection<string> DownloadImages(HttpClient httpClient, string? rowImage, string imagesPath)
    {
        var images = GetImagesList(rowImage);
        if (!images.Any())
            return images;

        var downloadUrl = images.First();
        var imageName = Guid.NewGuid().ToString() + ".jpg";

        var currentPath = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)
            ?? throw new InvalidOperationException("Cannot find current location");
        var originalPath = Path.Combine(imagesPath, "Images\\original\\", imageName);
        var cardsPath = Path.Combine(imagesPath, "Images\\cards\\", imageName);

        var task = new Task(async () =>
        {
            var imageBytes = await httpClient.GetByteArrayAsync(downloadUrl);
            await File.WriteAllBytesAsync(originalPath, imageBytes);

            Save(originalPath, 300, 300, 100, cardsPath);
        });
        task.Start();
        Task.WaitAll(task);
        return new[] { imageName };
    }

    [System.Diagnostics.CodeAnalysis.SuppressMessage("Interoperability", "CA1416:Validate platform compatibility", Justification = "<Pending>")]
    public void Save(string originalPath, int maxWidth, int maxHeight, int quality, string filePath)
    {
        var image = Image.FromFile(originalPath);

        // Get the image's original width and height
        int originalWidth = image.Width;
        int originalHeight = image.Height;

        // To preserve the aspect ratio
        float ratioX = (float)maxWidth / (float)originalWidth;
        float ratioY = (float)maxHeight / (float)originalHeight;
        float ratio = Math.Min(ratioX, ratioY);

        // New width and height based on aspect ratio
        int newWidth = (int)(originalWidth * ratio);
        int newHeight = (int)(originalHeight * ratio);

        // Convert other formats (including CMYK) to RGB.
        var newImage = new Bitmap(newWidth, newHeight, PixelFormat.Format24bppRgb);

        // Draws the image in the specified size with quality mode set to HighQuality
        using (Graphics graphics = Graphics.FromImage(newImage))
        {
            graphics.CompositingQuality = CompositingQuality.HighQuality;
            graphics.InterpolationMode = InterpolationMode.HighQualityBicubic;
            graphics.SmoothingMode = SmoothingMode.HighQuality;
            graphics.DrawImage(image, 0, 0, newWidth, newHeight);
        }

        // Get an ImageCodecInfo object that represents the JPEG codec.
        var imageCodecInfo = ImageCodecInfo
            .GetImageDecoders()
            .Single(c => c.FormatID == ImageFormat.Jpeg.Guid);

        // Create an Encoder object for the Quality parameter.
        System.Drawing.Imaging.Encoder encoder = System.Drawing.Imaging.Encoder.Quality;

        // Create an EncoderParameters object. 
        EncoderParameters encoderParameters = new EncoderParameters(1);

        // Save the image as a JPEG file with quality level.
        EncoderParameter encoderParameter = new EncoderParameter(encoder, quality);
        encoderParameters.Param[0] = encoderParameter;
        newImage.Save(filePath, imageCodecInfo, encoderParameters);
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

    private decimal GetSupplierPrice(decimal? excelPrice)
    {
        if (excelPrice == null)
            throw new InvalidOperationException("Missing supplier price");

        return (((excelPrice.Value - 3500M) / 1.05M) * 0.64M) / 104M;
    }

    private IReadOnlyCollection<string> GetImagesList(string? image)
    {
        if (string.IsNullOrEmpty(image))
        {
            return Array.Empty<string>();
        }

        return image
            .Split(',')
            .Select(x => x.Trim())
            .ToList();
    }

    private bool Validate(ExcelRow row)
    {
        const string msg = "The product will not be imported.";

        if (string.IsNullOrEmpty(row.Sku))
        {
            _logger.LogWarning("Missing product sku. " + msg);
            return false;
        }

        if (string.IsNullOrEmpty(row.Title))
        {
            _logger.LogWarning("Missing product name for '{sku}'. ", row.Sku);
        }

        if (string.IsNullOrEmpty(row.Image))
        {
            _logger.LogWarning("Missing product image for '{sku}'. ", row.Sku);
        }

        if (row.Price == null)
        {
            _logger.LogWarning("Missing product price for '{sku}'. " + msg, row.Sku);
            return false;
        }

        return true;
    }

    private string GetExcelPath(string excelName)
    {
        var currentPath = Path.GetDirectoryName(Assembly.GetExecutingAssembly().Location)
            ?? throw new InvalidOperationException("Cannot find current location");

        return Path.Combine(currentPath, "Yandex\\Files", excelName);
    }

    private decimal RoundPrice(decimal price)
    {
        var temp = price / 100M;
        temp = Math.Round(temp, 0);
        temp = temp * 100M;
        return temp;
    }
}
