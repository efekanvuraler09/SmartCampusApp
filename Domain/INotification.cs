namespace SmartCampusApp.Domain;

public interface INotification
{
    void Send(string recipient, string message);
}
