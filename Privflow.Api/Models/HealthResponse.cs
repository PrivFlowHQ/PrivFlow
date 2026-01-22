namespace Privflow.Api.Models;

/// <summary>
/// Health check response indicating service status.
/// </summary>
public record HealthResponse(
    string Status,
    string Service,
    string Version,
    string Environment
);
