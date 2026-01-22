using Microsoft.AspNetCore.Mvc;
using Privflow.Api.Models;
using Privflow.Api.Repositories;

var builder = WebApplication.CreateBuilder(args);

// Add services to the container
builder.Services.AddEndpointsApiExplorer();
builder.Services.AddSwaggerGen(options =>
{
    options.SwaggerDoc("v1", new()
    {
        Title = "Privflow API",
        Version = "0.1.0-mvp",
        Description = "Zero-knowledge privacy-first API for encrypted data sync"
    });
});

// Register repository as singleton (in-memory storage)
builder.Services.AddSingleton<IEncryptedItemRepository, InMemoryEncryptedItemRepository>();

var app = builder.Build();

// Configure the HTTP request pipeline
if (app.Environment.IsDevelopment())
{
    app.UseSwagger();
    app.UseSwaggerUI();
}

app.UseHttpsRedirection();

// Health check endpoint
app.MapGet("/health", (IHostEnvironment env) =>
{
    return Results.Ok(new HealthResponse(
        Status: "ok",
        Service: "Privflow.Api",
        Version: "0.1.0-mvp",
        Environment: env.EnvironmentName
    ));
})
.WithName("GetHealth")
.WithTags("Health")
.WithOpenApi(operation =>
{
    operation.Summary = "Health check endpoint";
    operation.Description = "Returns service status, version, and environment information";
    return operation;
});

// Create encrypted item
app.MapPost("/api/v1/encrypted-items", async (
    [FromBody] CreateEncryptedItemRequest request,
    IEncryptedItemRepository repository) =>
{
    // Validate required fields
    if (string.IsNullOrWhiteSpace(request.UserId) ||
        string.IsNullOrWhiteSpace(request.Ciphertext) ||
        string.IsNullOrWhiteSpace(request.Type))
    {
        return Results.BadRequest(new { error = "UserId, Ciphertext, and Type are required" });
    }

    var item = await repository.AddAsync(request);
    return Results.Created($"/api/v1/encrypted-items/{item.Id}", item);
})
.WithName("CreateEncryptedItem")
.WithTags("Encrypted Items")
.WithOpenApi(operation =>
{
    operation.Summary = "Store encrypted item";
    operation.Description = "Accepts opaque encrypted payload. Server never decrypts or inspects the ciphertext.";
    return operation;
});

// Get encrypted items
app.MapGet("/api/v1/encrypted-items", async (
    [FromQuery] string userId,
    [FromQuery] string? type,
    IEncryptedItemRepository repository) =>
{
    if (string.IsNullOrWhiteSpace(userId))
    {
        return Results.BadRequest(new { error = "userId query parameter is required" });
    }

    var items = await repository.GetByUserIdAsync(userId, type);
    return Results.Ok(items);
})
.WithName("GetEncryptedItems")
.WithTags("Encrypted Items")
.WithOpenApi(operation =>
{
    operation.Summary = "Retrieve encrypted items";
    operation.Description = "Returns encrypted items filtered by userId and optionally by type. All ciphertext remains opaque.";
    return operation;
});

app.Run();
