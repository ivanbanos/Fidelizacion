using Aplicacion.Command.Contrasena;
using Aplicacion.Exepciones;
using Aplicacion.Query.Configuraciones;
using Dominio.Entidades;
using FidelizacionApi.Dtos.Contrasena;
using FidelizacionApi.Filtros;
using Dominio.Common.Enum;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using System.Net;

namespace FidelizacionApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class ConfiguracionController : Controller
    {
        private readonly ILogger<ConfiguracionController> _logger;
        private readonly IMediator _mediator;

        public ConfiguracionController(ILogger<ConfiguracionController> logger, IMediator mediator)
        {
            _logger = logger;
            _mediator = mediator;
        }

        [HttpPut("Contrasena")]
        [Authtentication.PerfilesPermitidos(Authtentication.PerfilesPermitidosAttribute.Todos)]
        [Authtentication.Authorize]
        [CentroNoVerificable]
        [ProducesResponseType(typeof(bool), (int)HttpStatusCode.OK)]
        public async Task<IActionResult> Update(ActualizarContrasenaDto contrasenaDto, CancellationToken cancellationToken)
        {
            if (HttpContext.Items["User"] is not Guid usuarioAutenticado)
                throw new ApiException("No se pudo identificar la sesión", HttpStatusCode.Unauthorized);

            try
            {
                return Ok(await _mediator.Send(new ActualizarContrasenaCommand(usuarioAutenticado, contrasenaDto.ContrasenaActual, contrasenaDto.Contrasena), cancellationToken));
            }
            catch (Exception ex) when (ex is not ApiException)
            {
                _logger.LogError($"Error mientras se actualizaba la contraseña.", ex);
                return StatusCode(500, "Ocurrió un error mientras se procesaba su petición.");
            }
        }

        [HttpGet]
        [Route("Ciudades")]
        [Authtentication.PerfilesPermitidos(Authtentication.PerfilesPermitidosAttribute.Todos)]
        [Authtentication.Authorize]
        [ProducesResponseType(typeof(IEnumerable<Ciudad>), (int)HttpStatusCode.OK)]
        public async Task<IActionResult> GetCiudades(CancellationToken cancellationToken)
        {
            try
            {
                return Ok(await _mediator.Send(new ObtenerCiudadesQuery(), cancellationToken));
            }
            catch (Exception ex) when (ex is not ApiException)
            {
                _logger.LogError($"Error mientras se obtenian los usuarios.", ex);
                return StatusCode(500, "Ocurrió un error mientras se procesaba su petición.");
            }
        }

        [HttpGet]
        [Route("Perfiles")]
        [Authtentication.Authorize]
        [ProducesResponseType(typeof(IEnumerable<Perfil>), (int)HttpStatusCode.OK)]
        [Authtentication.PerfilesPermitidos((int)PerfilEnum.SuperAdministrador, (int)PerfilEnum.Administrador, (int)PerfilEnum.Supervisor)]
        public async Task<IActionResult> GetPerfiles(CancellationToken cancellationToken)
        {
            try
            {
                return Ok(await _mediator.Send(new ObtenerPerfilesQuery(), cancellationToken));
            }
            catch (Exception ex) when (ex is not ApiException)
            {
                _logger.LogError($"Error mientras se obtenian los usuarios.", ex);
                return StatusCode(500, "Ocurrió un error mientras se procesaba su petición.");
            }
        }
    }
}
