using System.Diagnostics.CodeAnalysis;
using System.Runtime.InteropServices;
using Excel = Microsoft.Office.Interop.Excel;

namespace Heneng.Import.Yandex;

public class ExcelReader
{
    const int SkuCell = 4;
    const int NameCell = 5;
    const int ImageCell = 6;
    const int DescriptionCell = 7;
    const int BrandCell = 9;
    const int PriceCell = 20;

    [SuppressMessage("Interoperability", "CA1416:Validate platform compatibility", Justification = "<Pending>")]
    public IEnumerable<ExcelRow> GetRows(string path)
    {
        var excel = new Excel.Application();
        var workbook = excel.Workbooks.Open(path);
        var worksheet = (Excel.Worksheet)workbook.Sheets["Список товаров"];

        var range = worksheet.UsedRange;
        int rowCount = range.Rows.Count;
        int colCount = range.Columns.Count;

        for (int i = 4; i <= rowCount; i++)
        {
            yield return new ExcelRow
            {
                Sku = GetText(range, i, SkuCell),
                Title = GetText(range, i, NameCell),
                Image = GetText(range, i, ImageCell),
                Description = GetText(range, i, DescriptionCell),
                Brand = GetText(range, i, BrandCell),
                Price = GetDecimal(range, i, PriceCell),
            };
        }

        // cleanup
        GC.Collect();
        GC.WaitForPendingFinalizers();

        Marshal.ReleaseComObject(range);
        Marshal.ReleaseComObject(worksheet);
        workbook.Close();
        Marshal.ReleaseComObject(workbook);
        excel.Quit();
        Marshal.ReleaseComObject(excel);
    }

    private string? GetText(Excel.Range range, int row, int col)
    {
        dynamic  value = range.Cells[row, col].Value2;
        return value as string;
    }

    private decimal? GetDecimal(Excel.Range range, int row, int col)
    {
        dynamic value = range.Cells[row, col].Value2;
        return (decimal)value;
    }
}
