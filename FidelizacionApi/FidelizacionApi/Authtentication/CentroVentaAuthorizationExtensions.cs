namespace Authtentication;

using Aplicacion.Exepciones;
using Dominio.Common.Enum;
using Microsoft.AspNetCore.Http;
using System.Net;

public static class CentroVentaAuthorizationExtensions
{
    public static int ObtenerCentroVentaEfectivo(this HttpContext context, int centroVentaSolicitado)
        => context.ObtenerCentroVentaEfectivo((int?)centroVentaSolicitado)!.Value;

    public static int? ObtenerCentroVentaEfectivo(this HttpContext context, int? centroVentaSolicitado)
    {
        if (context.Items["Role"] is not int roleId || roleId != (int)PerfilEnum.Islero)
            return centroVentaSolicitado;

        if (context.Items["CentroVentaId"] is not int centroVentaDelIslero)
            throw new ApiException("El perfil Islero no tiene un centro de venta asignado", HttpStatusCode.Forbidden);

        return centroVentaDelIslero;
    }
}
