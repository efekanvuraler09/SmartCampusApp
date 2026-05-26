namespace SmartCampusApp.Infrastructure;

using SmartCampusApp.Domain;

public static class NotificationFactory
{
    public static INotification CreateNotification(NotificationChannelType channelType) =>
        channelType switch
        {
            NotificationChannelType.Sms => new SmsNotification(),
            NotificationChannelType.Email => new EmailNotification(),
            NotificationChannelType.Push => new PushNotification(),
            _ => throw new ArgumentOutOfRangeException(nameof(channelType), channelType, null)
        };

    public static ExamAnnouncement CreateExamAnnouncement(
        string courseName,
        DateTime examDate,
        string location) =>
        new(courseName, examDate, location);
}
