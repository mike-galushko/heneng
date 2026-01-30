namespace Heneng.Core.Services;

public static class SkuNormalizer
{
    public static string NormalizeSku(this string sku)
    {
        if (string.IsNullOrEmpty(sku))
        {
            return sku;
        }
        
        var arr = sku
            .Where(c => char.IsLetterOrDigit(c))
            .ToArray();

        var result = new string(arr);
        return result.ToLower();
    }
}
