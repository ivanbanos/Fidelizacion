namespace Datos.Common
{
    public class UnidadDeTrabajo : IUnidadDeTrabajo
    {
        private readonly FidelizacionContext _context;

        public UnidadDeTrabajo(FidelizacionContext context)
        {
            _context = context;
        }

        public Task<int> GuardarCambiosAsync(CancellationToken cancellationToken = default)
            => _context.SaveChangesAsync(cancellationToken);
    }
}
