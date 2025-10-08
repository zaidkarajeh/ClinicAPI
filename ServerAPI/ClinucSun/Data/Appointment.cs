using System.ComponentModel.DataAnnotations.Schema;

namespace ClinucSun.Data
{
    public class Appointment
    {
        public int Id { get; set; }

        public string Name { get; set; }
        [Column(TypeName = "varchar(50)")]

        public string Email { get; set; }
        public string Phone { get; set; }
        [Column(TypeName ="date")]
        public DateTime DOB { get; set; }

        public string Department { get; set; }

        public string Message { get; set; }

    }
}
