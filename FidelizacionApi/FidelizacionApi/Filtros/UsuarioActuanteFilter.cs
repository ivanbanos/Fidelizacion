using Aplicacion.Common;
using Microsoft.AspNetCore.Mvc.Filters;

namespace FidelizacionApi.Filtros
{
    public class UsuarioActuanteFilter : IActionFilter
    {
        public void OnActionExecuting(ActionExecutingContext context)
        {
            if (context.HttpContext.Items["User"] is not Guid usuarioAutenticado)
                return;

            foreach (var argumento in context.ActionArguments.Values.OfType<IComandoConUsuarioActuante>())
                argumento.UsuarioActuante = usuarioAutenticado;
        }

        public void OnActionExecuted(ActionExecutedContext context)
        {
        }
    }
}
