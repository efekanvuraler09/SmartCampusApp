namespace SmartCampusApp.Infrastructure;

using SmartCampusApp.Domain;

public class EmailNotification : INotification
{
    public void Send(string recipient, string message)
    {
        Console.WriteLine($"[E-POSTA] Alıcı: {recipient} | Mesaj: {message}");
    }
}
