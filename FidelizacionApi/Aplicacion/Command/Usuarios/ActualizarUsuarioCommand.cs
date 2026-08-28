using MediatR;

namespace Aplicacion.Command.Usuarios
{
    public class ActualizarUsuarioCommand : IRequest<bool>
    {
        public Guid Guid { get; set; }
        public string NombreUsuario { get; set; }
        public int PerfilId { get; set; }
        public int? CentroVentaId { get; set; }
    }
}
