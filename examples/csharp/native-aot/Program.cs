using System;
using System.Runtime.CompilerServices;

Console.WriteLine("Suma: " + Sumar(2, 3));
Console.WriteLine($"Código dinámico: {RuntimeFeature.IsDynamicCodeSupported}");

static int Sumar(int izquierda, int derecha) => izquierda + derecha;
