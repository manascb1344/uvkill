# UVKill configuration

UVKill reads a JSON config file from the current directory, then the home
directory. It checks `.uvkillrc` before the legacy `.npkillrc` name. Pass
`--config /path/to/file.json` to select a specific file.

```json
{
  "rootDir": "/home/user/projects",
  "defaultProfiles": ["python"],
  "exclude": ["important-project"],
  "dryRun": false,
  "profiles": {
    "python-projects": {
      "description": "Python environments and caches",
      "targets": [
        { "target": ".venv", "contains": ["pyvenv.cfg"] },
        { "target": "venv", "contains": ["pyvenv.cfg"] },
        "__pycache__"
      ]
    }
  }
}
```

The built-in `python` profile is the default and detects environments created
with `uv` or `pip` using their shared `pyvenv.cfg` marker. Custom profiles can
use a directory name or a rule. A rule's `nextTo` entries must be siblings of
the target; `contains` entries must be inside it. When both are provided, both
conditions must match.

Use the custom profile with `uvkill --profiles python-projects`. Invalid
configuration is reported at startup. See the [profiles guide](./profiles.md)
for the built-in profile list.
