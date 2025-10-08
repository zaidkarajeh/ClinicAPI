using ClinucSun.Model;

namespace ClinucSun.Services
{
    public interface IAppointmentService
    {
        void Insert(AppointmentDTO appointmentDTO);
    }
}