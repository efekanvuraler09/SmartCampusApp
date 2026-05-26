namespace SmartCampusApp.Domain;

public class Student : User
{
    public Student(string id, string name, string contactInfo)
        : base(id, name, contactInfo)
    {
    }

    public override string UserType => "Öğrenci";
}
