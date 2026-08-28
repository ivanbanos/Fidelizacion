using Aplicacion.Authtentication;
using Aplicacion.Exepciones;
using Aplicacion.Extension;
using Aplicacion.Query.ValidacionUsuario.Dtos;
using Datos.Common;
using Dominio.Autenticacion;
using Dominio.Common.Enum;
using Dominio.Entidades;
using MediatR;
using Microsoft.Extensions.Logging;
using System.Net;

namespace Aplicacion.Query.ValidacionUsuario
{
    public class ValidacionUsuarioContrasenaQueryHandler : IRequestHandler<ValidacionUsuarioContrasenaQuery, AuthenticationInfo>
    {
        private const int MaximoCandidatosAVerificar = 10;

        private readonly ILogger<ValidacionUsuarioContrasenaQueryHandler> _logger;
        private readonly IRepositorioGenerico<Usuario> _repositorioGenerico;
        private readonly IAuthentication _authentication;

        public ValidacionUsuarioContrasenaQueryHandler(ILogger<ValidacionUsuarioContrasenaQueryHandler> logger, IRepositorioGenerico<Usuario> repositorioGenerico, IAuthentication authentication)
        {
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
            _repositorioGenerico = repositorioGenerico ?? throw new ArgumentNullException(nameof(repositorioGenerico));
            _authentication = authentication ?? throw new ArgumentNullException(nameof(authentication));
        }

        public async Task<AuthenticationInfo> Handle(ValidacionUsuarioContrasenaQuery request, CancellationToken cancellationToken)
        {
            var codigoCredencialInvalida = request.ContratoLegado ? HttpStatusCode.Forbidden : HttpStatusCode.Unauthorized;

            if (string.IsNullOrEmpty(request.NombreUsuario) || string.IsNullOrEmpty(request.Contrasena))
            {
                throw new ApiException() { ExceptionMessage = "Debe enviar información de inicio de sesión", StatusCode = HttpStatusCode.BadRequest };
            }

            var candidatos = (await _repositorioGenerico.GetAsync(
                    u => u.NombreUsuario.Equals(request.NombreUsuario) && u.EstadoId == (int)EstadoEnum.Activo,
                    includeProperties: "CentroVenta"))
                .Where(u => !request.CentroVentaId.HasValue || u.CentroVentaId == request.CentroVentaId)
                .ToList();

            if (!candidatos.Any())
            {
                throw new ApiException() { ExceptionMessage = "El usuario no existe", StatusCode = codigoCredencialInvalida };
            }

            if (candidatos.Count > MaximoCandidatosAVerificar)
            {
                throw ConstruirAmbiguedad(candidatos, request.CentroVentaId);
            }

            var coincidencias = candidatos.Where(u => request.Contrasena.VerifyHash(u.Contrasena)).ToList();

            if (!coincidencias.Any())
            {
                throw new ApiException() { ExceptionMessage = "Contraseña incorrecta", StatusCode = codigoCredencialInvalida };
            }

            if (coincidencias.Count > 1)
            {
                _logger.LogWarning("Login ambiguo para el nombre de usuario {NombreUsuario}: {Cantidad} cuentas activas coinciden.", request.NombreUsuario, coincidencias.Count);
                throw ConstruirAmbiguedad(coincidencias, request.CentroVentaId);
            }

            var usuario = coincidencias.Single();

            return new AuthenticationInfo()
            {
                Token = _authentication.GenerateToken(usuario),
                Perfil = usuario.PerfilId,
                IdUsuario = usuario.Guid.Value,
                IdCentroVenta = usuario.CentroVentaId ?? 0,
                IdCompania = usuario.CentroVentaId.HasValue ? usuario.CentroVenta.CompaniaId : 0
            };
        }

        private static ApiException ConstruirAmbiguedad(IEnumerable<Usuario> candidatos, int? centroVentaSolicitado)
        {
            var centros = candidatos
                .Where(u => u.CentroVentaId.HasValue)
                .Select(u => new CentroVentaCandidatoDto { Id = u.CentroVentaId.Value, Nombre = u.CentroVenta?.Nombre })
                .OrderBy(c => c.Nombre)
                .ToList();

            if (centroVentaSolicitado.HasValue || !centros.Any())
            {
                return new ApiException() { ExceptionMessage = "No se pudo identificar la cuenta. Contáctese con el administrador.", StatusCode = HttpStatusCode.Conflict };
            }

            return new ApiException()
            {
                ExceptionMessage = "Seleccione su centro de venta para continuar",
                StatusCode = HttpStatusCode.Conflict,
                Cuerpo = new LoginAmbiguoDto
                {
                    Mensaje = "Seleccione su centro de venta para continuar",
                    CentrosVenta = centros
                }
            };
        }
    }
}
