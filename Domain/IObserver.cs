namespace SmartCampusApp.Domain;

public interface IObserver
{
    void Update(IAnnouncement announcement);
}
