using ClinucSun.Model;
using ClinucSun.Services;
using Microsoft.AspNetCore.Http;
using Microsoft.AspNetCore.Mvc;

namespace ClinucSun.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class AppointmentController : ControllerBase
    {
        private readonly IAppointmentService appointmentService;

        public AppointmentController(IAppointmentService _appointmentService)
        {
            appointmentService = _appointmentService;
        }
        [HttpPost]
        public void Add(AppointmentDTO appointmentDTO)
        {
            appointmentService.Insert(appointmentDTO);
        }











    }
}
