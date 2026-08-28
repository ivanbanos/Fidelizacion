using MediatR;

namespace Aplicacion.Command.Contrasena
{
    public class ActualizarContrasenaCommand : IRequest<bool>
    {
        public Guid Usuario { get; }
        public string ContrasenaActual { get; }
        public string Contrasena { get; }

        public ActualizarContrasenaCommand(Guid usuario, string contrasenaActual, string contrasena)
        {
            Usuario = usuario;
            ContrasenaActual = contrasenaActual;
            Contrasena = contrasena;
        }
    }
}
