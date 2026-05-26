using SmartCampusApp.Application;
using SmartCampusApp.Domain;
using SmartCampusApp.Infrastructure;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddControllers();
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen();

builder.Services.AddCors(options =>
{
    options.AddPolicy(
        name: "AllowAll",
        policy =>
        {
            policy
                .AllowAnyOrigin()
                .AllowAnyHeader()
                .AllowAnyMethod();
        });
});

builder.Services.AddSingleton(Logger.Instance);
builder.Services.AddSingleton<AnnouncementPublisher>();

var app = builder.Build();

app.UseCors("AllowAll");

if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.MapControllers();

// Demo aboneler: Observer akışını API üzerinden tetikleyebilmek için.
SeedDemoSubscribers(app.Services);

app.Run();

static void SeedDemoSubscribers(IServiceProvider services)
{
    using var scope = services.CreateScope();
    var publisher = scope.ServiceProvider.GetRequiredService<AnnouncementPublisher>();
    var logger = scope.ServiceProvider.GetRequiredService<Logger>();

    var users = new List<User>
    {
        new Student("S001", "Ayşe Yılmaz", "ayse.yilmaz@okul.edu"),
        new Student("S002", "Mehmet Kaya", "555-100-2001"),
        new Teacher("T001", "Dr. Zeynep Demir", "zeynep.demir@okul.edu")
    };

    var channels = new[]
    {
        (users[0], NotificationFactory.CreateNotification(NotificationChannelType.Email)),
        (users[1], NotificationFactory.CreateNotification(NotificationChannelType.Sms)),
        (users[2], NotificationFactory.CreateNotification(NotificationChannelType.Push))
    };

    foreach (var (user, channel) in channels)
    {
        user.SetNotificationChannel(channel);
        publisher.Attach(user);
    }

    logger.Log($"{users.Count} demo kullanıcı seed edildi ve Publisher'a abone edildi.");
}
