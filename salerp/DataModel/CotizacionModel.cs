using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace salerp.DataModel
{
    public class CotizacionModel
    {
        public int? id_factura { get; set; }
        [Required(ErrorMessage = "El id del cliente es obligatorio.")]
        public string? id_cliente { get; set; }
        public string? fecha { get; set; }
        public double? total { get; set; }
        public string? observacion { get; set; }
    }
}
