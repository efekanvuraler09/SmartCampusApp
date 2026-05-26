using Microsoft.AspNetCore.Mvc;
using SmartCampusApp.Application;
using SmartCampusApp.Infrastructure;

namespace SmartCampusApp.Controllers;

[ApiController]
[Route("api/[controller]")]
public class AnnouncementController : ControllerBase
{
    private readonly AnnouncementPublisher _publisher;
    private readonly Logger _logger;

    public AnnouncementController(AnnouncementPublisher publisher, Logger logger)
    {
        _publisher = publisher;
        _logger = logger;
    }

    public sealed record CreateExamAnnouncementRequest(
        string CourseName,
        DateTime ExamDate,
        string Location);

    [HttpPost("exam")]
    public IActionResult CreateExamAnnouncement([FromBody] CreateExamAnnouncementRequest request)
    {
        _logger.Log($"HTTP POST /api/announcement/exam alındı → {request.CourseName}");

        var announcement = NotificationFactory.CreateExamAnnouncement(
            request.CourseName,
            request.ExamDate,
            request.Location);

        _logger.Log($"Factory ile duyuru üretildi: {announcement.Title}");

        _publisher.Publish(announcement);

        return Ok(new
        {
            message = "Duyuru yayınlandı ve abonelere iletildi.",
            announcement.Title,
            announcement.Content,
            announcement.PublishedAt
        });
    }
}

