FROM mcr.microsoft.com/dotnet/sdk:10.0.405 AS build
WORKDIR /src
COPY todo-web/ ./
RUN dotnet restore Todo.Web/Todo.Web.csproj --locked-mode
RUN dotnet publish Todo.Web/Todo.Web.csproj -c Release --no-restore -o /out

FROM mcr.microsoft.com/dotnet/aspnet:10.0.16
WORKDIR /app
COPY --from=build /out/ ./
RUN mkdir -p /data/.keys \
    && chown -R "$APP_UID" /data \
    && chmod 700 /data /data/.keys \
    && ln -s /data/.keys /app/.keys
ENV ASPNETCORE_URLS=http://0.0.0.0:8080 \
    ConnectionStrings__Todo="Data Source=/data/todo.db;Foreign Keys=True"
EXPOSE 8080
USER $APP_UID
ENTRYPOINT ["dotnet", "Todo.Web.dll"]
