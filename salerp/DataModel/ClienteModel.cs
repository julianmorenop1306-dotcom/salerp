using System.ComponentModel.DataAnnotations;
using System.Text.Json.Serialization;

namespace salerp.DataModel
{
    public class ClienteModel
    {
        public int id_cliente { get; set; }

        [JsonPropertyName("nombre")]
        [Required(ErrorMessage = "Campo obligatorio")] 
        public string nombre { get; set; } = string.Empty; //nombre

        [JsonPropertyName("apellido")]
        [Required(ErrorMessage = "Campo obligatorio")] 
        public string apellido { get; set; } = string.Empty;

        [JsonPropertyName("tipo_documento")]
        [Required(ErrorMessage = "Seleccione")] 
        public string tipo_documento { get; set; } = string.Empty;

        [JsonPropertyName("documento")]
        [Required(ErrorMessage = "Campo obligatorio")] 
        public string documento { get; set; } = string.Empty;

        [JsonPropertyName("telefono")]
        [Required(ErrorMessage = "Campo obligatorio")] 
        public string telefono { get; set; } = string.Empty;

        [JsonPropertyName("direccion")]
        public string direccion { get; set; } = string.Empty;

        [JsonPropertyName("correo")]
        [Required(ErrorMessage = "Campo obligatorio")] 
        [EmailAddress(ErrorMessage = "Formato inválido")]
        public string correo { get; set; } = string.Empty;
    }
}