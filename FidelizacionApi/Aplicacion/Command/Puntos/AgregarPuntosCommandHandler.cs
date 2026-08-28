using Aplicacion.Exepciones;
using Datos.Common;
using Dominio.Entidades;
using MediatR;
using Microsoft.Extensions.Logging;
using System.Net;

namespace Aplicacion.Command.Puntos
{
    public class AgregarPuntosCommandHandler : IRequestHandler<AgregarPuntosCommand, bool>
    {
        private readonly ILogger<AgregarPuntosCommandHandler> _logger;
        private readonly IRepositorioGenerico<Punto> _repositorioGenerico;
        private readonly IRepositorioGenerico<Fidelizado> _repositorioFidelizado;
        private readonly IRepositorioGenerico<CentroVenta> _repositorioCentroVenta;
        private readonly IUnidadDeTrabajo _unidadDeTrabajo;
        public AgregarPuntosCommandHandler(ILogger<AgregarPuntosCommandHandler> logger, IRepositorioGenerico<Punto> repositorioGenerico, IRepositorioGenerico<Fidelizado> repositorioFidelizado, IRepositorioGenerico<CentroVenta> repositorioCentroVenta, IUnidadDeTrabajo unidadDeTrabajo)
        {
            _logger = logger ?? throw new ArgumentNullException(nameof(logger));
            _repositorioGenerico = repositorioGenerico ?? throw new ArgumentNullException(nameof(repositorioGenerico));
            _repositorioFidelizado = repositorioFidelizado ?? throw new ArgumentNullException(nameof(repositorioFidelizado));
            _repositorioCentroVenta = repositorioCentroVenta ?? throw new ArgumentNullException(nameof(repositorioCentroVenta));
            _unidadDeTrabajo = unidadDeTrabajo ?? throw new ArgumentNullException(nameof(unidadDeTrabajo));
        }

        public async Task<bool> Handle(AgregarPuntosCommand request, CancellationToken cancellationToken)
        {
            var centroVentas = await _repositorioCentroVenta.GetAsync(f => f.Nit.Equals(request.NitCentroVenta));

            if (!centroVentas.Any())
                return false;

            var centroVenta = centroVentas.FirstOrDefault();

            var fidelizados = await _repositorioFidelizado
                                       .GetAsync(f => f.Documento.Equals(request.DocumentoFidelizado)
                                                        && f.CentroVentaId == centroVenta.Id);
            if(!fidelizados.Any())
                return false;

            var fidelizado = fidelizados.FirstOrDefault(x=>x.CentroVentaId == centroVenta.Id);

            var facturas = await _repositorioGenerico.GetAsync(fc => fc.Factura == request.Factura && fc.CentroVentaId == centroVenta.Id);
            if(facturas.Any())
                return false;

            if (centroVenta.ValorPorPunto <= 0)
                throw new ApiException() { ExceptionMessage = $"El centro de venta {centroVenta.Nombre} tiene un valor por punto inválido, no se pueden calcular puntos", StatusCode = HttpStatusCode.BadRequest };

            fidelizado.Puntos = (fidelizado.Puntos ?? 0) + (request.ValorVenta / centroVenta.ValorPorPunto);

            _repositorioGenerico.PrepararAgregado(new Punto(request.ValorVenta, request.Factura, fidelizado.Id, centroVenta.Id));
            _repositorioFidelizado.PrepararActualizacion(fidelizado);
            await _unidadDeTrabajo.GuardarCambiosAsync(cancellationToken);
            return true;

        }
    }
}
