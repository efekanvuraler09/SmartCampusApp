namespace SmartCampusApp.Application;

public sealed class Logger
{
    private static Logger? _instance;
    private static readonly object Lock = new();

    private Logger()
    {
    }

    public static Logger Instance
    {
        get
        {
            lock (Lock)
            {
                _instance ??= new Logger();
                return _instance;
            }
        }
    }

    public void Log(string message)
    {
        Console.WriteLine($"[LOG {DateTime.Now:HH:mm:ss}] {message}");
    }
}
