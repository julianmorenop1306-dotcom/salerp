using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace salerp.DataModel
{
    public class GastoModel
    {
        public int id_gasto { get; set; }
        [Required(ErrorMessage = "la descripcion es obligatorio.")]
        public string? descripcion { get; set; }
        [Required(ErrorMessage = "El tipo de gasto es obligatorio.")]
        [RegularExpression("^(Servicio|Materia Prima|Nomina)$", ErrorMessage = "Tipo de gasto inválido.")]
        public string? tipo { get; set; }
        [Required(ErrorMessage = "El precio es obligatorio.")]
        public double? monto { get; set; }
        public string? fecha { get; set; }
    }
}
