using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace salerp.DataModel
{
    public class ProductoModel
    {
        public int id_producto { get; set; }
        [Required(ErrorMessage = "El nombre es obligatorio.")]
        [StringLength(100)]
        public string? nombre { get; set; }
        public string? descripcion { get; set; }
        [Required(ErrorMessage = "El precio es obligatorio.")]
        public double? precio { get; set; }
        public int? stock { get; set; }
        public string? fecha_registro { get; set; }
    }
}
