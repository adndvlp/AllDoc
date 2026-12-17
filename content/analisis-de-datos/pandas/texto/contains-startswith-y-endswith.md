---
titulo: contains, startswith y endswith
orden: 50
busqueda:
  - contains
  - startswith y endswith
  - encontrar correos de ana
  - pandas texto
plantilla: curso
---

## Explicación

Prueban patrones o prefijos y sufijos; contains usa regex por defecto.

## Ejemplo [1] · Encontrar correos de Ana

```python probar
leads.loc[leads['email'].str.contains('ana@',regex=False,na=False), 'lead_id'].tolist()
```

regex=False busca texto literal; na=False excluye ausentes.

### Resultado · Ver resultado en pandas 2.2.3

```text
[1, 3]
```

## Para recordar

regex=False busca texto literal; na=False excluye ausentes.
