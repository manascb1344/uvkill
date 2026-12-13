<p align="center">
  <h1>UVKill</h1>
</p>

### Find and remove old Python virtual environments created with **uv**, **pip**, and other Python tools.

UVKill scans for Python environments and common Python caches, shows their disk usage, and lets you review results before deleting them.

## Install and run

```bash
npx uvkill
# or install globally
npm install --global uvkill
```

UVKill requires Node.js 20.19 or later.

## Python environments: uv and pip

The default `python` profile recognizes project-local environments named `.venv`, `.virtualenv`, `venv`, `virtualenv`, `env`, or `.env` when they contain `pyvenv.cfg`. This is the standard marker used by both `uv` and Python's `venv` module, so environments created with `uv venv`, `uv sync`, or `python -m venv` (then managed with `pip`) are detected the same way. It also includes common Python caches and test-tool artifacts.

```bash
# Start in the current directory (default profile: python)
uvkill

# Scan a particular workspace
uvkill --directory ~/projects

# List available profiles or select more than one
uvkill --profiles
uvkill --profiles python,node

# Search a custom directory name (inspect results; name-only targets are not marker-checked)
uvkill --targets .venv,venv,my-env
```

UVKill identifies environments by their directory name and `pyvenv.cfg`, not by whether `uv` or `pip` installed packages. Custom or globally stored environment locations may need to be specified with `--targets` and an appropriate scan directory.

For a custom name that should still require `pyvenv.cfg`, define a profile rule
in `.uvkillrc` instead of using name-only `--targets`:

```json
{
  "profiles": {
    "custom-python": {
      "description": "Custom Python environments",
      "targets": [{ "target": "my-env", "contains": ["pyvenv.cfg"] }]
    }
  }
}
```

## Review and delete

Move through results with <kbd>↑</kbd>/<kbd>↓</kbd> or <kbd>j</kbd>/<kbd>k</kbd>. Press <kbd>Space</kbd> or <kbd>Del</kbd> to delete the selected directory; press <kbd>o</kbd> to open its parent.

```bash
# Preview without deleting
uvkill --dry-run

# Machine-readable output
uvkill --json
uvkill --json-stream

# Non-interactive deletion requires explicit targets and confirmation
uvkill --targets .venv,venv --delete-all -y
```

Deleting an environment removes its installed packages. Recreate a `uv` environment with `uv sync` or `uv venv`; recreate a `pip` environment with `python -m venv` and reinstall its requirements. Always review results before deleting.

## Configuration

UVKill reads `.uvkillrc` from the current directory or home directory. Existing `.npkillrc` configuration files remain supported. See the [configuration guide](./docs/uvkillrc.md).

## Development

```bash
git clone https://github.com/manascb1344/uvkill.git
cd uvkill
npm ci
npm test
npm run build
```

## API

The package also exposes its scan and cleanup API. See [API documentation](./API.md).

## Credits and license

UVKill is based on [NPKill](https://github.com/voidcosmos/npkill), adapted for Python virtual environments and caches. Licensed under MIT.
