using Dominio.Autenticacion;
using MediatR;

namespace Aplicacion.Query.ValidacionUsuario
{
    public class ValidacionUsuarioContrasenaQuery : IRequest<AuthenticationInfo>
    {
        public ValidacionUsuarioContrasenaQuery(string nombreUsuario, string contrasena, int? centroVentaId = null, bool contratoLegado = false)
        {
            NombreUsuario = nombreUsuario;
            Contrasena = contrasena;
            CentroVentaId = centroVentaId;
            ContratoLegado = contratoLegado;
        }

        public string NombreUsuario { get; }
        public string Contrasena { get; }
        public int? CentroVentaId { get; }
        public bool ContratoLegado { get; }
    }
}
