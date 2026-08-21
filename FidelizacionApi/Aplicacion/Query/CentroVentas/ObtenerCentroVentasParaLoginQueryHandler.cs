using Aplicacion.Query.CentroVentas.Dtos;
using AutoMapper;
using Datos.Common;
using Dominio.Common.Enum;
using Dominio.Entidades;
using MediatR;

namespace Aplicacion.Query.CentroVentas
{
    public class ObtenerCentroVentasParaLoginQueryHandler : IRequestHandler<ObtenerCentroVentasParaLoginQuery, IEnumerable<CentroVentaLoginDto>>
    {
        private readonly IRepositorioGenerico<CentroVenta> _repositorioGenerico;
        private readonly IMapper _mapper;

        public ObtenerCentroVentasParaLoginQueryHandler(IRepositorioGenerico<CentroVenta> repositorioGenerico, IMapper mapper)
        {
            _repositorioGenerico = repositorioGenerico;
            _mapper = mapper;
        }

        public async Task<IEnumerable<CentroVentaLoginDto>> Handle(ObtenerCentroVentasParaLoginQuery request, CancellationToken cancellationToken)
        {
            var centroVentas = await _repositorioGenerico.GetAsync(cv => cv.EstadoId == (int)EstadoEnum.Activo);
            return _mapper.Map<IEnumerable<CentroVentaLoginDto>>(centroVentas);
        }
    }
}
