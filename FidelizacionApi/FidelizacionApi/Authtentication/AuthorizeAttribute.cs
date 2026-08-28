namespace Authtentication;
using Dominio.Common.Enum;
using Microsoft.AspNetCore.Mvc;
using Microsoft.AspNetCore.Mvc.Filters;

[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public class AuthorizeAttribute : Attribute, IAuthorizationFilter
{
    private static readonly int[] PerfilesRestringidosPorDefecto = { (int)PerfilEnum.Islero };

    public void OnAuthorization(AuthorizationFilterContext context)
    {
        var user = context.HttpContext.Items["User"];
        if (user == null)
        {
            // not logged in
            context.Result = new JsonResult(new { message = "Unauthorized" }) { StatusCode = StatusCodes.Status401Unauthorized };
            return;
        }

        if (context.HttpContext.Items["Role"] is not int roleId)
        {
            context.Result = new JsonResult(new { message = "Tu perfil no tiene acceso a esta operación" }) { StatusCode = StatusCodes.Status403Forbidden };
            return;
        }

        var perfilesPermitidos = context.ActionDescriptor.EndpointMetadata
            .OfType<PerfilesPermitidosAttribute>()
            .LastOrDefault();

        var tieneAcceso = perfilesPermitidos != null
            ? perfilesPermitidos.Perfiles.Contains(PerfilesPermitidosAttribute.Todos) || perfilesPermitidos.Perfiles.Contains(roleId)
            : !PerfilesRestringidosPorDefecto.Contains(roleId);

        if (!tieneAcceso)
        {
            context.Result = new JsonResult(new { message = "Tu perfil no tiene acceso a esta operación" }) { StatusCode = StatusCodes.Status403Forbidden };
        }
    }
}
