IF OBJECT_ID(N'dbo.AllDocTodoUsers', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.AllDocTodoUsers (
        Id int NOT NULL PRIMARY KEY,
        Name nvarchar(80) NOT NULL
    );
END;

IF OBJECT_ID(N'dbo.AllDocTodoItems', N'U') IS NULL
BEGIN
    CREATE TABLE dbo.AllDocTodoItems (
        Id int IDENTITY(1,1) NOT NULL PRIMARY KEY,
        UserId int NOT NULL REFERENCES dbo.AllDocTodoUsers(Id),
        Title nvarchar(120) NOT NULL,
        IsDone bit NOT NULL
    );
    CREATE INDEX IX_AllDocTodoItems_UserId ON dbo.AllDocTodoItems(UserId);
END;
