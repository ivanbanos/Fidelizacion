namespace Aplicacion.Query.Reportes.Dtos
{
    public class TotalPorIsleroDto
    {
        public string Islero { get; set; }
        public int CantidadEntregas { get; set; }
        public float PuntosRedimidos { get; set; }

        public TotalPorIsleroDto(string islero, int cantidadEntregas, float puntosRedimidos)
        {
            Islero = islero;
            CantidadEntregas = cantidadEntregas;
            PuntosRedimidos = puntosRedimidos;
        }
    }
}
