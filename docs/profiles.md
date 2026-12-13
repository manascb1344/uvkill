# Profiles

A profile groups directories UVKill searches for. The default profile is
`python`, which finds environments created with `uv`, `pip`, `venv`, and related
tools, plus common Python caches.

```bash
uvkill --profiles
uvkill --profiles python
uvkill --profiles python,node
```

The Python profile checks `.venv`, `.virtualenv`, `venv`, `virtualenv`, `env`,
and `.env` for `pyvenv.cfg`. This marker is shared by environments created
with `uv venv`, `uv sync`, and Python's `venv` module (including environments
whose packages are managed with `pip`). A matching name without the marker is
not considered a virtual environment.

Other profiles from NPKill remain available, including Node.js and other
development-tool profiles. `all` combines every built-in profile. Review results
before deleting them and close any tool that may still be using an environment.

See [`.uvkillrc`](./uvkillrc.md#profiles) for custom profiles.
