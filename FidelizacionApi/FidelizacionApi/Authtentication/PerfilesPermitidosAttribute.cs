namespace Authtentication;

[AttributeUsage(AttributeTargets.Class | AttributeTargets.Method)]
public class PerfilesPermitidosAttribute : Attribute
{
    public const int Todos = 0;

    public int[] Perfiles { get; }

    public PerfilesPermitidosAttribute(params int[] perfiles)
    {
        Perfiles = perfiles;
    }
}
