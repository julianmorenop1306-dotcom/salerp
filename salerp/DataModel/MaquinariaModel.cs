using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace salerp.DataModel
{
    public class MaquinariaModel
    {
        public int id_maquinaria { get; set; }
        [Required(ErrorMessage = "El nombre es obligatorio.")]
        [StringLength(100)]
        public string? nombre { get; set; }
        public string? descripcion { get; set; }
        public string? observacion { get; set; }
        public string? fecha_registro { get; set; }
    }
}
