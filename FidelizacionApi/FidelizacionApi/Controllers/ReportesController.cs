using Aplicacion.Exepciones;
using Aplicacion.Query.Reportes;
using Aplicacion.Query.Reportes.Dtos;
using Dominio.Common.Enum;
using MediatR;
using Microsoft.AspNetCore.Mvc;
using System.Net;

namespace FidelizacionApi.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    [Authtentication.Authorize]
    [Authtentication.PerfilesPermitidos((int)PerfilEnum.SuperAdministrador, (int)PerfilEnum.Administrador)]
    public class ReportesController : Controller
    {
        private readonly ILogger<ReportesController> _logger;
        private readonly IMediator _mediator;

        public ReportesController(ILogger<ReportesController> logger, IMediator mediator)
        {
            _logger = logger;
            _mediator = mediator;
        }

        [HttpGet("Entregas")]
        [ProducesResponseType(typeof(ReporteEntregasDto), (int)HttpStatusCode.OK)]
        public async Task<IActionResult> GetReporteEntregas(
            [FromQuery] DateTime? fechaInicio,
            [FromQuery] DateTime? fechaFin,
            [FromQuery] Guid? isleroGuid,
            [FromQuery] int? centroVentaId,
            [FromQuery] Guid? premioGuid,
            CancellationToken cancellationToken)
        {
            try
            {
                var query = new ObtenerReporteEntregasQuery
                {
                    FechaInicio = fechaInicio,
                    FechaFin = fechaFin,
                    IsleroGuid = isleroGuid,
                    CentroVentaId = centroVentaId,
                    PremioGuid = premioGuid,
                };
                return Ok(await _mediator.Send(query, cancellationToken));
            }
            catch (Exception ex) when (ex is not ApiException)
            {
                _logger.LogError($"Error mientras se obtenia el reporte de entregas.", ex);
                return StatusCode(500, "Ocurrió un error mientras se procesaba su petición.");
            }
        }
    }
}
