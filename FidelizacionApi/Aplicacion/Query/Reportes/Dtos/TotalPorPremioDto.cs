namespace Aplicacion.Query.Reportes.Dtos
{
    public class TotalPorPremioDto
    {
        public string Premio { get; set; }
        public int CantidadEntregas { get; set; }
        public float PuntosRedimidos { get; set; }

        public TotalPorPremioDto(string premio, int cantidadEntregas, float puntosRedimidos)
        {
            Premio = premio;
            CantidadEntregas = cantidadEntregas;
            PuntosRedimidos = puntosRedimidos;
        }
    }
}
