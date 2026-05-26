namespace SmartCampusApp.Domain;

public interface IAnnouncement
{
    string Title { get; }
    string Content { get; }
    DateTime PublishedAt { get; }
}
