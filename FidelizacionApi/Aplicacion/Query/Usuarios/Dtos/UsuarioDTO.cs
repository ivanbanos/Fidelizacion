namespace Aplicacion.Query.Usuarios.Dtos
{
    public class UsuarioDTO
    {
        public Guid Guid { get; set; }
        public string NombreUsuario { get; set; }
        public int PerfilId { get; set; }
        public string Perfil { get; set; }
        public int? CentroVentaId { get; set; }
        public string NombreCentroVenta { get; set; }
    }
}
