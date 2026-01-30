using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Heneng.Repository.Migrations
{
    /// <inheritdoc />
    public partial class AddTitle : Migration
    {
        /// <inheritdoc />
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Products_CreatedOn",
                table: "Products");

            migrationBuilder.DropIndex(
                name: "IX_Products_SkuNormalized",
                table: "Products");

            migrationBuilder.AddColumn<string>(
                name: "Title",
                table: "Products",
                type: "text",
                nullable: false,
                defaultValue: "");

            migrationBuilder.CreateIndex(
                name: "IX_Products_Brand_CreatedOn",
                table: "Products",
                columns: new[] { "Brand", "CreatedOn" },
                descending: new bool[0]);

            migrationBuilder.CreateIndex(
                name: "IX_Products_Category_CreatedOn",
                table: "Products",
                columns: new[] { "Category", "CreatedOn" },
                descending: new bool[0]);

            migrationBuilder.CreateIndex(
                name: "IX_Products_CreatedOn",
                table: "Products",
                column: "CreatedOn",
                descending: new bool[0]);

            migrationBuilder.CreateIndex(
                name: "IX_Products_SkuNormalized",
                table: "Products",
                column: "SkuNormalized");
        }

        /// <inheritdoc />
        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropIndex(
                name: "IX_Products_Brand_CreatedOn",
                table: "Products");

            migrationBuilder.DropIndex(
                name: "IX_Products_Category_CreatedOn",
                table: "Products");

            migrationBuilder.DropIndex(
                name: "IX_Products_CreatedOn",
                table: "Products");

            migrationBuilder.DropIndex(
                name: "IX_Products_SkuNormalized",
                table: "Products");

            migrationBuilder.DropColumn(
                name: "Title",
                table: "Products");

            migrationBuilder.CreateIndex(
                name: "IX_Products_CreatedOn",
                table: "Products",
                column: "CreatedOn");

            migrationBuilder.CreateIndex(
                name: "IX_Products_SkuNormalized",
                table: "Products",
                column: "SkuNormalized",
                descending: new bool[0]);
        }
    }
}
