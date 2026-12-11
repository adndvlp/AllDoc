# Publicación con Native AOT

Usa el SDK .NET 10.0.405, un compilador nativo y los paquetes de publicación de la plataforma. En Linux con Ubuntu se requieren `clang` y `zlib1g-dev`. En macOS se requieren las herramientas de línea de comandos de Xcode. En Windows, instala las herramientas de escritorio de Visual Studio con C++.

Desde la carpeta del proyecto, publica para la arquitectura de tu propio equipo.

```sh
dotnet publish NativeAot.csproj -c Release -o publicado
```

En macOS o Linux, ejecuta `./publicado/NativeAot`. En PowerShell de Windows, ejecuta `./publicado/NativeAot.exe`.

```text
Suma: 5
Código dinámico: False
```

La propiedad `PublishAot` activa la compilación anticipada y el recorte de código durante la publicación. El ejecutable resultante está destinado al sistema operativo y arquitectura usados para publicarlo. Prueba el artefacto en la plataforma de destino y atiende las advertencias de compatibilidad con trimming y AOT.
