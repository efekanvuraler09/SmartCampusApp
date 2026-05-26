namespace SmartCampusApp.Application;

using SmartCampusApp.Domain;

public class AnnouncementPublisher : ISubject
{
    private readonly List<IObserver> _observers = [];
    private readonly Logger _logger = Logger.Instance;

    public void Attach(IObserver observer)
    {
        if (!_observers.Contains(observer))
        {
            _observers.Add(observer);

            if (observer is User user)
            {
                _logger.Log($"{user.UserType} {user.Name} duyuru aboneliğine eklendi.");
            }
        }
    }

    public void Detach(IObserver observer)
    {
        if (_observers.Remove(observer) && observer is User user)
        {
            _logger.Log($"{user.UserType} {user.Name} duyuru aboneliğinden çıkarıldı.");
        }
    }

    public void Notify(IAnnouncement announcement)
    {
        _logger.Log($"Duyuru {_observers.Count} aboneye iletiliyor: \"{announcement.Title}\"");

        foreach (var observer in _observers)
        {
            observer.Update(announcement);
        }
    }

    public void Publish(IAnnouncement announcement)
    {
        _logger.Log($"Duyuru yayınlanıyor → {announcement.Title}");
        Notify(announcement);
    }
}
