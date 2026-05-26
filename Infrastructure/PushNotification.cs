namespace SmartCampusApp.Infrastructure;

using SmartCampusApp.Domain;

public class PushNotification : INotification
{
    public void Send(string recipient, string message)
    {
        Console.WriteLine($"[PUSH] Alıcı: {recipient} | Mesaj: {message}");
    }
}
