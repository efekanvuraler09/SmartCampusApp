namespace SmartCampusApp.Domain;

public class Teacher : User
{
    public Teacher(string id, string name, string contactInfo)
        : base(id, name, contactInfo)
    {
    }

    public override string UserType => "Öğretmen";
}
