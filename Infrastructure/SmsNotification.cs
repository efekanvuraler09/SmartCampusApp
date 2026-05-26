namespace SmartCampusApp.Infrastructure;

using SmartCampusApp.Domain;

public class SmsNotification : INotification
{
    public void Send(string recipient, string message)
    {
        Console.WriteLine($"[SMS] Alıcı: {recipient} | Mesaj: {message}");
    }
}
