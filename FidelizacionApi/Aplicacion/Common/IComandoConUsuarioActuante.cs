namespace Aplicacion.Common
{
    public interface IComandoConUsuarioActuante
    {
        Guid UsuarioActuante { get; set; }
    }
}
