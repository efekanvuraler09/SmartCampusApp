namespace SmartCampusApp.Domain;

public abstract class User : IObserver
{
    protected User(string id, string name, string contactInfo)
    {
        Id = id;
        Name = name;
        ContactInfo = contactInfo;
    }

    public string Id { get; }
    public string Name { get; }
    public string ContactInfo { get; }
    public abstract string UserType { get; }

    private INotification? _notificationChannel;

    public void SetNotificationChannel(INotification channel) =>
        _notificationChannel = channel;

    public void Update(IAnnouncement announcement)
    {
        var message =
            $"Yeni duyuru alındı → {announcement.Title}: {announcement.Content}";

        Console.WriteLine($"[Observer] {UserType} {Name} duyurudan haberdar edildi.");

        _notificationChannel?.Send(ContactInfo, message);
    }
}
