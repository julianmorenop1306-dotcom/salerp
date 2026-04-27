using System.ComponentModel.DataAnnotations;
using System.Diagnostics.Contracts;

namespace salerp.DataModel
{
    public class LoginModel
    {
        public int? id_acceso { get; set; }
        public string? nombre { get; set; }
        public string? apellido { get; set; }
        public string? correo { get; set; }
        public string? password { get; set; }
        public bool estado { get; set; }
        public string fecha_creacion { get; set; }
        public string rol { get; set; }
    }
}