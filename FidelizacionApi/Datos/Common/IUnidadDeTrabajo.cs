namespace Datos.Common
{
    public interface IUnidadDeTrabajo
    {
        Task<int> GuardarCambiosAsync(CancellationToken cancellationToken = default);
    }
}
