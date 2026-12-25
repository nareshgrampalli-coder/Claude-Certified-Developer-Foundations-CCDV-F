import sys
from pathlib import Path

import anyio
from mcp import Client
from mcp.client.stdio import StdioServerParameters


async def main() -> None:
    server_path = Path(__file__).with_name("server.py")
    server = StdioServerParameters(command=sys.executable, args=[str(server_path)])

    async with Client(server) as client:
        listed = await client.list_tools()
        tool = next((item for item in listed.tools if item.name == "lookup_status"), None)
        if tool is None:
            raise RuntimeError("The server did not expose lookup_status.")
        if tool.input_schema.get("required") != ["service_name"]:
            raise RuntimeError("lookup_status did not expose the expected required input.")

        valid = await client.call_tool("lookup_status", {"service_name": "catalog"})
        if valid.is_error or valid.structured_content != {"result": "catalog: available"}:
            raise RuntimeError(f"Unexpected valid-call result: {valid}")

        invalid = await client.call_tool("lookup_status", {"service_name": "private"})
        if not invalid.is_error:
            raise RuntimeError("The server accepted a service outside its allowlist.")

        print("Valid lookup: catalog: available")
        print("Invalid lookup: rejected with an MCP tool error")


if __name__ == "__main__":
    anyio.run(main)
