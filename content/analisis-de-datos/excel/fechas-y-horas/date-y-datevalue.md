---
titulo: DATE y DATEVALUE
orden: 40
busqueda:
  - FECHA
  - FECHANUMERO
plantilla: curso
---

## Explicación

DATE crea una fecha a partir de componentes; DATEVALUE interpreta una fecha escrita como texto.

## Ejemplo [1] · Construir fecha

```excel probar
=DATE(2026,2,1)
```

DATE es menos ambiguo entre regiones.

### Resultado

1 de febrero de 2026.

## Ejemplo [2] · Convertir fecha de texto

```excel probar
=DATEVALUE("2026-02-01")
```

DATE es menos ambiguo entre regiones.

### Resultado

1 de febrero de 2026 con formato Fecha, si la configuración reconoce ISO.

## Para recordar

DATE es menos ambiguo entre regiones.

## Nota

Si DATEVALUE no reconoce el texto, usa el formato local o DATE con componentes separados.
