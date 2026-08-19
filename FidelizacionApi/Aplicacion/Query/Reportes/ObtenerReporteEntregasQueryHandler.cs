using Aplicacion.Query.Reportes.Dtos;
using Datos.Common;
using Dominio.Common.Enum;
using Dominio.Entidades;
using MediatR;
using Microsoft.Extensions.Logging;

namespace Aplicacion.Query.Reportes
{
    public class ObtenerReporteEntregasQueryHandler : IRequestHandler<ObtenerReporteEntregasQuery, ReporteEntregasDto>
    {
        private readonly ILogger<ObtenerReporteEntregasQueryHandler> _logger;
        private readonly IRepositorioGenerico<Redencion> _repositorioRedencion;

        public ObtenerReporteEntregasQueryHandler(ILogger<ObtenerReporteEntregasQueryHandler> logger, IRepositorioGenerico<Redencion> repositorioRedencion)
        {
            _logger = logger;
            _repositorioRedencion = repositorioRedencion;
        }

        public async Task<ReporteEntregasDto> Handle(ObtenerReporteEntregasQuery request, CancellationToken cancellationToken)
        {
            DateTime? fechaFinExclusiva = request.FechaFin?.Date.AddDays(1);

            var redenciones = await _repositorioRedencion.GetAsync(
                r => r.Usuario != null && r.Usuario.PerfilId == (int)PerfilEnum.Islero
                    && (!request.FechaInicio.HasValue || r.FechaRedencion >= request.FechaInicio.Value)
                    && (!fechaFinExclusiva.HasValue || r.FechaRedencion < fechaFinExclusiva.Value)
                    && (!request.IsleroGuid.HasValue || r.Usuario.Guid == request.IsleroGuid.Value)
                    && (!request.CentroVentaId.HasValue || r.CentroVentaId == request.CentroVentaId.Value)
                    && (!request.PremioGuid.HasValue || r.Premio.Guid == request.PremioGuid.Value),
                orderBy: q => q.OrderByDescending(r => r.FechaRedencion),
                includeProperties: "Premio,Fidelizado,Usuario");

            var detalle = redenciones.Select(r => new DetalleEntregaDto(
                r.FechaRedencion.ToString("dd/MM/yyyy, HH:mm:ss"),
                r.Usuario!.NombreUsuario,
                r.Fidelizado.Nombre,
                r.Fidelizado.Documento,
                r.Premio.Nombre,
                r.PuntosConsumidos));

            var totalesPorIslero = redenciones
                .GroupBy(r => r.Usuario!.NombreUsuario)
                .Select(g => new TotalPorIsleroDto(g.Key, g.Count(), g.Sum(r => r.PuntosConsumidos)));

            var totalesPorPremio = redenciones
                .GroupBy(r => r.Premio.Nombre)
                .Select(g => new TotalPorPremioDto(g.Key, g.Count(), g.Sum(r => r.PuntosConsumidos)));

            return new ReporteEntregasDto(detalle, totalesPorIslero, totalesPorPremio);
        }
    }
}
