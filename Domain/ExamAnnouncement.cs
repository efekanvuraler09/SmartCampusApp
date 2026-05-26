namespace SmartCampusApp.Domain;

public class ExamAnnouncement : IAnnouncement
{
    public ExamAnnouncement(string courseName, DateTime examDate, string location)
    {
        CourseName = courseName;
        ExamDate = examDate;
        Location = location;
        PublishedAt = DateTime.Now;
        Title = $"Sınav Duyurusu: {courseName}";
        Content =
            $"{courseName} dersi sınavı {examDate:dd.MM.yyyy HH:mm} tarihinde {location} konumunda yapılacaktır.";
    }

    public string CourseName { get; }
    public DateTime ExamDate { get; }
    public string Location { get; }
    public string Title { get; }
    public string Content { get; }
    public DateTime PublishedAt { get; }
}
