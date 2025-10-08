using Microsoft.EntityFrameworkCore;

namespace ClinucSun.Data
{
    public class ClinicContext : DbContext
    {
        IConfiguration configuration;
        public ClinicContext(IConfiguration _configuration)
        {
            configuration = _configuration;

        }


        public DbSet<Appointment> Appointments { get; set; }


        protected override void OnConfiguring(DbContextOptionsBuilder optionsBuilder)
        {
            optionsBuilder.UseSqlServer(configuration.GetConnectionString("ClinicConn"));
            base.OnConfiguring(optionsBuilder);
        }

    }
}
