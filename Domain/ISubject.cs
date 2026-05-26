namespace SmartCampusApp.Domain;

public interface ISubject
{
    void Attach(IObserver observer);
    void Detach(IObserver observer);
    void Notify(IAnnouncement announcement);
}
