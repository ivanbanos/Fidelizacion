namespace Dominio.Entidades
{
    public class Redencion
    {
        public int Id { get; set; }
        public int PremioId { get; set; }
        public Premio Premio { get; set; }
        public int FidelizadoId { get; set; }
        public Fidelizado Fidelizado { get; set; }
        public int CentroVentaId { get; set; }
        public DateTime FechaRedencion { get; set; }
        public int? UsuarioId { get; set; }
        public Usuario? Usuario { get; set; }
        public float PuntosConsumidos { get; set; }

        public Redencion(int premioId, int fidelizadoId, int centroVentaId, float puntosConsumidos, int? usuarioId = null)
        {
            PremioId = premioId;
            FidelizadoId = fidelizadoId;
            CentroVentaId = centroVentaId;
            FechaRedencion = DateTime.Now;
            UsuarioId = usuarioId;
            PuntosConsumidos = puntosConsumidos;
        }

    }
}
