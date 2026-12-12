# Windows Forms

Ejemplo de escritorio para Windows. Usa el SDK fijado en `global.json` y el runtime de escritorio .NET 10.

```powershell
dotnet run --project WinForms/WinForms.csproj
```

Escribe `Revisar`, elige `Personal`, selecciona `Urgente`, marca `Completada` y pulsa **Mostrar tarea**. La etiqueta muestra `Tarea: Revisar · Personal · Urgente · Completada`. Cambia los controles y vuelve a pulsar el botón para actualizar la etiqueta. Con un título vacío aparece `Escribe un título.`.

En Visual Studio con la carga de desarrollo de escritorio .NET puedes abrir `WinForms/WinForms.csproj` y ver `MainForm.cs` en el diseñador. La inicialización está en `MainForm.Designer.cs` y el controlador del clic en `MainForm.cs`.

La comprobación automatizada abre un formulario real en un hilo STA y activa el botón con `PerformClick`.

```powershell
dotnet run --project WinForms.Checks/WinForms.Checks.csproj
```
