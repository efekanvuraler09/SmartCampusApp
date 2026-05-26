namespace SmartCampusApp.Presentation;

using SmartCampusApp.Application;
using SmartCampusApp.Domain;
using SmartCampusApp.Infrastructure;

public static class SmartCampusDemo
{
    public static void Run()
    {
        var logger = Logger.Instance;

        Console.WriteLine("=== SmartCampus - Katmanlı Mimari Demo ===\n");
        logger.Log("Uygulama başlatıldı.");

        var publisher = new AnnouncementPublisher();

        var users = new List<User>
        {
            new Student("S001", "Ayşe Yılmaz", "ayse.yilmaz@okul.edu"),
            new Student("S002", "Mehmet Kaya", "555-100-2001"),
            new Teacher("T001", "Dr. Zeynep Demir", "zeynep.demir@okul.edu")
        };

        logger.Log($"{users.Count} kullanıcı oluşturuldu.");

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

        logger.Log("Kullanıcılara bildirim kanalları atandı ve Publisher'a abone edildi.");

        var examAnnouncement = NotificationFactory.CreateExamAnnouncement(
            "Veri Yapıları",
            new DateTime(2026, 6, 15, 10, 0, 0),
            "Amfi-3");

        logger.Log(
            $"Factory ile sınav duyurusu üretildi: {examAnnouncement.Title}");

        Console.WriteLine();
        publisher.Publish(examAnnouncement);

        Console.WriteLine();
        logger.Log("Demo senaryosu başarıyla tamamlandı.");
        Console.WriteLine("\n=== Demo Sonu ===");
    }
}
