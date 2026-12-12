INSERT dbo.AllDocTodoUsers (Id, Name)
SELECT seed.Id, seed.Name
FROM (VALUES (1, N'Ana'), (2, N'Luis'), (3, N'Eva')) AS seed(Id, Name)
WHERE NOT EXISTS (SELECT 1 FROM dbo.AllDocTodoUsers AS currentUsers WHERE currentUsers.Id = seed.Id);

SET IDENTITY_INSERT dbo.AllDocTodoItems ON;
INSERT dbo.AllDocTodoItems (Id, UserId, Title, IsDone)
SELECT seed.Id, seed.UserId, seed.Title, seed.IsDone
FROM (VALUES
    (1, 1, N'Leer', 0),
    (2, 1, N'Probar', 1),
    (3, 1, N'Revisar', 0),
    (4, 2, N'Leer', 0),
    (5, 2, N'Publicar', 1),
    (6, 2, N'Diseñar', 0)
) AS seed(Id, UserId, Title, IsDone)
WHERE NOT EXISTS (SELECT 1 FROM dbo.AllDocTodoItems AS currentItems WHERE currentItems.Id = seed.Id);
SET IDENTITY_INSERT dbo.AllDocTodoItems OFF;
