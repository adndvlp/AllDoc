using System;
using System.Runtime.InteropServices;

Console.WriteLine($"2 + 3 = {Operaciones.Sumar(2, 3)}");

internal static class Operaciones
{
    [DllImport("alldoc_sum", EntryPoint = "alldoc_sum", CallingConvention = CallingConvention.Cdecl)]
    internal static extern int Sumar(int izquierda, int derecha);
}
