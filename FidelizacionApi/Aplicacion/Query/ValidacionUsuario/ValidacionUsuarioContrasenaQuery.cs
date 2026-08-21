using Dominio.Autenticacion;
using MediatR;

namespace Aplicacion.Query.ValidacionUsuario
{
    public class ValidacionUsuarioContrasenaQuery : IRequest<AuthenticationInfo>
    {
        public ValidacionUsuarioContrasenaQuery(string nombreUsuario, string contrasena, int? centroVentaId)
        {
            NombreUsuario = nombreUsuario;
            Contrasena = contrasena;
            CentroVentaId = centroVentaId;
        }

        public string NombreUsuario { get; }
        public string Contrasena { get; }
        public int? CentroVentaId { get; }
    }
}
