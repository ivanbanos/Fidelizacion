using Aplicacion.Query.CentroVentas.Dtos;
using MediatR;

namespace Aplicacion.Query.CentroVentas
{
    public class ObtenerCentroVentasParaLoginQuery : IRequest<IEnumerable<CentroVentaLoginDto>>
    {
    }
}
