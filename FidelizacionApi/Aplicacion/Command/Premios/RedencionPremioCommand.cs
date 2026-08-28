using Aplicacion.Command.Premios.Dtos;
using Aplicacion.Common;
using MediatR;

namespace Aplicacion.Command.Premios
{
    public class RedencionPremioCommand : IRequest<RespuestaRedencionPremioDTO>, IComandoConUsuarioActuante
    {
        public Guid PremioId { get; set; }
        public int Cantidad { get; set; }
        public string DocumentoFidelizado { get; set; }
        public int CentroDeVentaId { get; set; }
        public Guid UsuarioActuante { get; set; }
    }
}
