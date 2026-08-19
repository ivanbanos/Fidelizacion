namespace Aplicacion.Query.Reportes.Dtos
{
    public class ReporteEntregasDto
    {
        public IEnumerable<DetalleEntregaDto> Detalle { get; set; }
        public IEnumerable<TotalPorIsleroDto> TotalesPorIslero { get; set; }
        public IEnumerable<TotalPorPremioDto> TotalesPorPremio { get; set; }

        public ReporteEntregasDto(IEnumerable<DetalleEntregaDto> detalle, IEnumerable<TotalPorIsleroDto> totalesPorIslero, IEnumerable<TotalPorPremioDto> totalesPorPremio)
        {
            Detalle = detalle;
            TotalesPorIslero = totalesPorIslero;
            TotalesPorPremio = totalesPorPremio;
        }
    }
}
