using Aplicacion.Query.Reportes.Dtos;
using MediatR;

namespace Aplicacion.Query.Reportes
{
    public class ObtenerReporteEntregasQuery : IRequest<ReporteEntregasDto>
    {
        public DateTime? FechaInicio { get; set; }
        public DateTime? FechaFin { get; set; }
        public Guid? IsleroGuid { get; set; }
        public int? CentroVentaId { get; set; }
        public Guid? PremioGuid { get; set; }
    }
}
