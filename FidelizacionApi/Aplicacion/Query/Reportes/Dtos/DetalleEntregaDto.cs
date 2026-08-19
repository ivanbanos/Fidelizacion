namespace Aplicacion.Query.Reportes.Dtos
{
    public class DetalleEntregaDto
    {
        public string FechaHora { get; set; }
        public string Islero { get; set; }
        public string Fidelizado { get; set; }
        public string DocumentoFidelizado { get; set; }
        public string Premio { get; set; }
        public float PuntosRedimidos { get; set; }

        public DetalleEntregaDto(string fechaHora, string islero, string fidelizado, string documentoFidelizado, string premio, float puntosRedimidos)
        {
            FechaHora = fechaHora;
            Islero = islero;
            Fidelizado = fidelizado;
            DocumentoFidelizado = documentoFidelizado;
            Premio = premio;
            PuntosRedimidos = puntosRedimidos;
        }
    }
}
