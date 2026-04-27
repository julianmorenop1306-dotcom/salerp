using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace salerp.DataModel
{
    public class ProveedorModel
    {
        public int? id_proveedor { get; set; }
        [Required(ErrorMessage = "El nombre es obligatorio.")]
        [StringLength(50)]
        public string? nombre { get; set; }
        [Required(ErrorMessage = "El telefono es obligatorio.")]
        [StringLength(20)]
        public string? telefono { get; set; }
        public string? direccion { get; set; }
        [Required(ErrorMessage = "El correo es obligatorio.")]
        [StringLength(100)]
        public string? correo { get; set; }
    }
}
