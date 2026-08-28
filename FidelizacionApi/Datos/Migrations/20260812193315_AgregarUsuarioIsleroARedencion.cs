using System;
using Microsoft.EntityFrameworkCore.Migrations;

#nullable disable

namespace Datos.Migrations
{
    public partial class AgregarUsuarioIsleroARedencion : Migration
    {
        protected override void Up(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.AddColumn<int>(
                name: "UsuarioId",
                table: "Redencion",
                type: "int",
                nullable: true);

            migrationBuilder.UpdateData(
                table: "Usuario",
                keyColumn: "Id",
                keyValue: 1,
                column: "Guid",
                value: new Guid("570d0ad0-a26d-44e9-9b83-4c47c5fb37b6"));

            migrationBuilder.CreateIndex(
                name: "IX_Redencion_UsuarioId",
                table: "Redencion",
                column: "UsuarioId");

            migrationBuilder.AddForeignKey(
                name: "FK_Redencion_Usuario_UsuarioId",
                table: "Redencion",
                column: "UsuarioId",
                principalTable: "Usuario",
                principalColumn: "Id");
        }

        protected override void Down(MigrationBuilder migrationBuilder)
        {
            migrationBuilder.DropForeignKey(
                name: "FK_Redencion_Usuario_UsuarioId",
                table: "Redencion");

            migrationBuilder.DropIndex(
                name: "IX_Redencion_UsuarioId",
                table: "Redencion");

            migrationBuilder.DropColumn(
                name: "UsuarioId",
                table: "Redencion");

            migrationBuilder.UpdateData(
                table: "Usuario",
                keyColumn: "Id",
                keyValue: 1,
                column: "Guid",
                value: new Guid("9c0c8189-1c83-407c-b2c5-08f203ddfd7f"));
        }
    }
}
