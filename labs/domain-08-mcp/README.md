# Domain 8 MCP lab

This is a minimal local, read-only MCP server/client exercise using the official Python SDK v2. The server exposes one tool backed by a fixed in-memory allowlist; it performs no network access and has no state-changing operation.

## Requirements

- Python 3.11 or later
- A virtual environment

## Run on Windows

```powershell
py -3.11 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python client.py
```

## Run on macOS or Linux

```shell
python3.11 -m venv .venv
source .venv/bin/activate
python -m pip install -r requirements.txt
python client.py
```

The client launches `server.py` as a stdio subprocess. It checks the generated schema, reads the known `catalog` status, and verifies that an unknown service is rejected with a tool error. The SDK handles MCP framing; stdout is reserved for protocol messages and the application prints its test summary only after the client exits.

The two lines below are the client's stdout. The SDK also logs the intentionally rejected lookup to stderr.

Expected stdout:

```text
Valid lookup: catalog: available
Invalid lookup: rejected with an MCP tool error
```

To try the server interactively, install the SDK CLI extra with `python -m pip install "mcp[cli]>=2,<3"` and run `mcp dev server.py`. The Inspector requires Node.js and `npx`.
