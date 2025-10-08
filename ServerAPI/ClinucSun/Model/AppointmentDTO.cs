using AutoMapper;
using ClinucSun.Data;
using System.ComponentModel.DataAnnotations;
using System.ComponentModel.DataAnnotations.Schema;

namespace ClinucSun.Model
{
    [AutoMap(typeof(Appointment),ReverseMap =true)]
    public class AppointmentDTO
    {
        public int Id { get; set; }
        [Required]
        public string Name { get; set; }
        [Required]

        public string Email { get; set; }
        [Required]

        public string Phone { get; set; }
        [Required]

        public DateTime DOB { get; set; }
        [Required]


        public string Department { get; set; }


        public string Message { get; set; }
    }
}
