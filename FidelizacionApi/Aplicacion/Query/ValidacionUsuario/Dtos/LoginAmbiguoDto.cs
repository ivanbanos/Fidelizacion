namespace Aplicacion.Query.ValidacionUsuario.Dtos
{
    public class LoginAmbiguoDto
    {
        public bool RequiereCentroVenta { get; set; } = true;
        public string Mensaje { get; set; }
        public IEnumerable<CentroVentaCandidatoDto> CentrosVenta { get; set; }
    }
}
