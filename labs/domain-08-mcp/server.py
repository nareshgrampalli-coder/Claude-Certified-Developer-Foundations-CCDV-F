from mcp.server import MCPServer
from mcp.server.mcpserver.exceptions import ToolError


SERVICE_STATUSES = {
    "catalog": "available",
    "worker": "degraded",
}

mcp = MCPServer("ccdv-f-read-only-status")


@mcp.tool()
def lookup_status(service_name: str) -> str:
    """Read the status of one service from a fixed local catalog.

    Use this tool only for the allowlisted catalog or worker service. It does
    not call a network service or change state. Unknown names return an error.
    """
    if service_name not in SERVICE_STATUSES:
        raise ToolError("Unknown service; choose catalog or worker.")
    return f"{service_name}: {SERVICE_STATUSES[service_name]}"


if __name__ == "__main__":
    mcp.run(transport="stdio")
