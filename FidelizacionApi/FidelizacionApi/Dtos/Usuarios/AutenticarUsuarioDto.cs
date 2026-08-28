namespace FidelizacionApi.Dtos.Usuarios
{
    public class AutenticarUsuarioDto
    {
        public string NombreUsuario { get; set; }
        public string Contrasena { get; set; }
        public int? CentroVentaId { get; set; }
    }
}
