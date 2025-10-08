using AutoMapper;
using ClinucSun.Data;
using ClinucSun.Model;
using Microsoft.AspNetCore.Mvc;

namespace ClinucSun.Services
{
    public class AppointmentService : IAppointmentService
    {
        private readonly ClinicContext context;
        private readonly IMapper mapper;

        public AppointmentService(ClinicContext _context, IMapper _mapper)
        {
            context = _context;
            mapper = _mapper;
        }

        public void Insert(AppointmentDTO appointmentDTO)
        {
            Appointment appointment = mapper.Map<Appointment>(appointmentDTO);
            context.Appointments.Add(appointment);
            context.SaveChanges();

        }

    }
}
