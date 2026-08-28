using Dominio.Common.Enum;
using Microsoft.AspNetCore.Authorization;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;
using System.Collections;
using System.Reflection;
using System.Text.RegularExpressions;

namespace FidelizacionApi.Filtros
{
    public class CentroVentaIsleroFilter : IActionFilter
    {
        private static readonly Regex NombreDeCentroVenta = new("centro.{0,3}venta", RegexOptions.IgnoreCase | RegexOptions.Compiled);
        private static readonly string[] VerbosDeEscritura = { "POST", "PUT", "PATCH", "DELETE" };

        public void OnActionExecuting(ActionExecutingContext context)
        {
            if (context.ActionDescriptor.EndpointMetadata.OfType<IAllowAnonymous>().Any())
                return;

            if (context.ActionDescriptor.EndpointMetadata.OfType<CentroNoVerificableAttribute>().Any())
                return;

            if (context.HttpContext.Items["Role"] is not int perfilId || perfilId != (int)PerfilEnum.Islero)
                return;

            if (context.HttpContext.Items["CentroVentaId"] is not int centroDelToken)
            {
                context.Result = Prohibido("El perfil Islero no tiene un centro de venta asignado");
                return;
            }

            var centrosDeLaPeticion = RecolectarCentros(context.ActionArguments).ToList();

            if (centrosDeLaPeticion.Any(centro => centro != centroDelToken))
            {
                context.Result = Prohibido("Solo puede operar sobre su propio centro de venta");
                return;
            }

            if (!centrosDeLaPeticion.Any() && VerbosDeEscritura.Contains(context.HttpContext.Request.Method))
                context.Result = Prohibido("La operación no declara un centro de venta, no se puede verificar su alcance");
        }

        public void OnActionExecuted(ActionExecutedContext context)
        {
        }

        private static IEnumerable<int> RecolectarCentros(IDictionary<string, object?> argumentos)
        {
            foreach (var argumento in argumentos)
            {
                if (argumento.Value is null)
                    continue;

                if (NombreDeCentroVenta.IsMatch(argumento.Key) && ComoEntero(argumento.Value) is int valorDirecto)
                {
                    yield return valorDirecto;
                    continue;
                }

                foreach (var valorAnidado in RecolectarCentrosDe(argumento.Value))
                    yield return valorAnidado;
            }
        }

        private static IEnumerable<int> RecolectarCentrosDe(object objeto)
        {
            var tipo = objeto.GetType();

            if (tipo.IsPrimitive || objeto is string || objeto is decimal || objeto is DateTime || objeto is Guid || objeto is IEnumerable)
                yield break;

            foreach (var propiedad in tipo.GetProperties(BindingFlags.Public | BindingFlags.Instance))
            {
                if (!NombreDeCentroVenta.IsMatch(propiedad.Name) || propiedad.GetIndexParameters().Length > 0)
                    continue;

                if (ComoEntero(propiedad.GetValue(objeto)) is int valor)
                    yield return valor;
            }
        }

        private static int? ComoEntero(object? valor) => valor switch
        {
            int entero => entero,
            _ => null
        };

        private static JsonResult Prohibido(string mensaje) =>
            new JsonResult(new { message = mensaje }) { StatusCode = StatusCodes.Status403Forbidden };
    }
}
