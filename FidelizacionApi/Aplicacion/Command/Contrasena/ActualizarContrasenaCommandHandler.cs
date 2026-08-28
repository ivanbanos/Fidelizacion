using Aplicacion.Exepciones;
using Aplicacion.Extension;
using Datos.Common;
using Dominio.Entidades;
using MediatR;
using Microsoft.Extensions.Logging;
using System.Net;

namespace Aplicacion.Command.Contrasena
{
    public class ActualizarContrasenaCommandHandler : IRequestHandler<ActualizarContrasenaCommand, bool>
    {
        private readonly ILogger<ActualizarContrasenaCommandHandler> _logger;
        private readonly IRepositorioGenerico<Usuario> _repositorioGenerico;

        public ActualizarContrasenaCommandHandler(ILogger<ActualizarContrasenaCommandHandler> logger, IRepositorioGenerico<Usuario> repositorioGenerico)
        {
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
            _repositorioGenerico = repositorioGenerico ?? throw new ArgumentNullException(nameof(repositorioGenerico));
        }

        public async Task<bool> Handle(ActualizarContrasenaCommand request, CancellationToken cancellationToken)
        {
            if (string.IsNullOrEmpty(request.ContrasenaActual) || string.IsNullOrEmpty(request.Contrasena))
                throw new ApiException() { ExceptionMessage = "Debe enviar la contraseña actual y la nueva", StatusCode = HttpStatusCode.BadRequest };

            var usuarios = await _repositorioGenerico.GetAsync(u => u.Guid.Equals(request.Usuario));
            if (!usuarios.Any())
                throw new ApiException() { ExceptionMessage = "Usuario no existe", StatusCode = HttpStatusCode.BadRequest };

            var usuario = usuarios.First();

            if (!request.ContrasenaActual.VerifyHash(usuario.Contrasena))
                throw new ApiException() { ExceptionMessage = "La contraseña actual no es correcta", StatusCode = HttpStatusCode.Forbidden };

            usuario.Contrasena = request.Contrasena.Hash();
            await _repositorioGenerico.UpdateAsync(usuario);

            return true;
        }
    }
}
